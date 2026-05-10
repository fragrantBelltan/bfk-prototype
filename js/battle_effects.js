const BFK_EFFECTS = {
  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  async applyEffects(effects, ctx) {
    const results = {};

    if (!Array.isArray(effects)) return results;

    for (const effect of effects) {
      const result = await this.applyEffect(effect, ctx, results);

      if (effect.resultKey) {
        results[effect.resultKey] = result;
      }
    }

    return results;
  },

  async applyEffect(effect, ctx, results = {}) {
    if (!effect || !effect.type) return null;

    if (effect.condition && !this.checkCondition(effect.condition, ctx, results)) {
      return null;
    }

    switch (effect.type) {
      case "damage":
        return this.effectDamage(effect, ctx);

      case "multi_hit_damage":
        return await this.effectMultiHitDamage(effect, ctx);

      case "buff":
        return this.effectBuff(effect, ctx);

      case "heal":
        return this.effectHeal(effect, ctx);

      case "self_damage":
        return this.effectSelfDamage(effect, ctx);

      case "gauge_up":
        return this.effectGaugeUp(effect, ctx);

      case "gauge_down":
        return this.effectGaugeDown(effect, ctx);

      case "cleanse":
        return this.effectCleanse(effect, ctx);

      case "form_change":
        return this.effectFormChange(effect, ctx);

      case "extra_turn":
        return this.effectExtraTurn(effect, ctx);

      case "set_hp":
        return this.effectSetHp(effect, ctx);

      default:
        console.warn("未対応のeffect type:", effect.type, effect);
        return null;
    }
  },

  checkCondition(condition, ctx, results = {}) {
    if (!condition) return true;

    switch (condition.type) {
      case "on_skill_success":
        return ctx.result === "win";

      case "on_attack_fail":
        return ctx.result === "lose";

      case "on_draw":
        return ctx.result === "draw";

      case "on_guard_success":
        return ctx.eventType === "guard_success";

      case "guard_count_at_least":
        return (ctx.actor.guardCount || 0) >= condition.count;

      case "kill_on_hit_before": {
        const source = results[condition.sourceResult || "multiHit"];
        if (!source || !source.killedHit) return false;
        return source.killedHit < condition.beforeHit;
      }

      case "on_kill": {
        const source = results[condition.sourceResult || "damage"];
        return !!(source && source.killed);
      }

      case "hp_below_percent": {
        const target = this.resolveTargets(condition.target || "self", ctx)[0];
        if (!target) return false;
        return target.hp <= Math.floor(target.maxHp * condition.value / 100);
      }

      default:
        console.warn("未対応のcondition type:", condition.type, condition);
        return false;
    }
  },

  resolveTargets(targetRule, ctx) {
    const actor = ctx.actor;

    switch (targetRule) {
      case "self":
        return [actor];

      case "enemy_target":
        return ctx.defaultTarget ? [ctx.defaultTarget] : [];

      case "enemy_all":
        return ctx.getOpponents(actor);

      case "ally_all":
        return ctx.getAllies(actor);

      case "lowest_hp_enemy": {
        const enemies = ctx.getOpponents(actor);
        const target = enemies.slice().sort((a, b) => a.hp - b.hp)[0];
        return target ? [target] : [];
      }

      case "all":
        return ctx.getAllUnits();

      default:
        return ctx.defaultTarget ? [ctx.defaultTarget] : [];
    }
  },

  effectDamage(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "enemy_target", ctx);
    const resultList = [];

    targets.forEach(target => {
      const result = ctx.dealDamage({
        attacker: ctx.actor,
        defender: target,
        multiplier: effect.multiplier || 1,
        rpsRate: effect.rpsRate ?? ctx.rpsRate ?? 1,
        result: ctx.result || "win",
        leaveOneHp: !!effect.leaveOneHp,
        leaveHp: effect.leaveHp || 1,
        isBB: !!ctx.isBB
      });

      resultList.push(result);
    });

    return {
      type: "damage",
      targets,
      results: resultList,
      killed: resultList.some(r => r && r.killed)
    };
  },

  async effectMultiHitDamage(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "enemy_target", ctx);
    const target = targets[0];

    let killedHit = null;
    let totalHits = 0;

    if (!target) {
      return { type: "multi_hit_damage", killedHit, totalHits };
    }

    for (let i = 1; i <= (effect.hits || 1); i++) {
      if (!target.alive || target.hp <= 0) break;

      if (ctx.animateUnitAttack) {
        ctx.animateUnitAttack(ctx.actor);
      }

      await this.wait(effect.beforeDamageWait || 220);

      const damageResult = ctx.dealDamage({
        attacker: ctx.actor,
        defender: target,
        multiplier: effect.multiplier || 1,
        rpsRate: effect.rpsRate ?? ctx.rpsRate ?? 1,
        result: ctx.result || "win",
        leaveOneHp: !!effect.leaveOneHp,
        leaveHp: effect.leaveHp || 1,
        isBB: !!ctx.isBB
      });

      totalHits = i;

      await this.wait(effect.afterDamageWait || 430);

      if (damageResult && damageResult.killed) {
        killedHit = i;

        if (effect.stopOnKill !== false) {
          break;
        }
      }

      await this.wait(effect.betweenHitsWait || 180);
    }

    return {
      type: "multi_hit_damage",
      target,
      killedHit,
      totalHits
    };
  },

  effectBuff(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      const existing = target.buffs.find(b => b.type === effect.buffType);

      if (existing) {
        existing.duration = Math.max(existing.duration, effect.duration || 1);
      } else {
        target.buffs.push({
          type: effect.buffType,
          stat: effect.stat,
          duration: effect.duration || 1,
          value: effect.value
        });
      }
    });

    return {
      type: "buff",
      targets
    };
  },

  effectHeal(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      let amount = effect.value || 0;

      if (effect.valueType === "max_hp_percent") {
        amount = Math.floor(target.maxHp * effect.value / 100);
      }

      ctx.healUnit(target, amount);
    });

    return {
      type: "heal",
      targets
    };
  },

  effectSelfDamage(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      let damage = effect.value || 0;

      if (effect.valueType === "max_hp_percent") {
        damage = Math.floor(target.maxHp * effect.value / 100);
      }

      if (effect.valueType === "current_hp_percent") {
        damage = Math.floor(target.hp * effect.value / 100);
      }

      ctx.applyFixedDamage(target, damage, false);
    });

    return {
      type: "self_damage",
      targets
    };
  },

  effectGaugeUp(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      target.gauge = Math.min(100, target.gauge + (effect.value || 0));
    });

    return {
      type: "gauge_up",
      targets
    };
  },

  effectGaugeDown(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "enemy_target", ctx);

    targets.forEach(target => {
      target.gauge = Math.max(0, target.gauge - (effect.value || 0));
    });

    return {
      type: "gauge_down",
      targets
    };
  },

  effectCleanse(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      if (effect.cleanseType === "debuff_all") {
        target.buffs = target.buffs.filter(buff => !buff.type.includes("_down"));
      }

      if (effect.cleanseType === "buff_all") {
        target.buffs = target.buffs.filter(buff => buff.type.includes("_down"));
      }

      if (effect.cleanseType === "all") {
        target.buffs = [];
      }
    });

    return {
      type: "cleanse",
      targets
    };
  },

  effectFormChange(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "self", ctx);

    targets.forEach(target => {
      if (ctx.changeForm) {
        ctx.changeForm(target, effect.to);
      }
    });

    return {
      type: "form_change",
      targets
    };
  },

  effectExtraTurn(effect, ctx) {
    if (ctx.giveExtraTurn) {
      ctx.giveExtraTurn(ctx.actor);
    }

    return {
      type: "extra_turn",
      actor: ctx.actor
    };
  },

  effectSetHp(effect, ctx) {
    const targets = this.resolveTargets(effect.target || "all", ctx);

    targets.forEach(target => {
      if (!target.alive) return;

      const before = target.hp;
      target.hp = Math.max(0, effect.value);

      if (target.hp <= 0) {
        target.hp = 0;
        target.alive = false;
        target.gauge = 0;
      }

      if (ctx.showDamage && before > target.hp) {
        ctx.showDamage(target, before - target.hp, !!ctx.isBB);
      }

      if (ctx.animateHp) {
        ctx.animateHp(target, before, target.hp);
      }
    });

    return {
      type: "set_hp",
      targets
    };
  }
};
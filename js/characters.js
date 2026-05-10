const CHARACTERS = {

  vargas: {
    no: 1,
    id: "vargas",
    uniqueGroup: "vargas",
    name: "ヴァルガス",
    attribute: "fire",
    attributeName: "火属性",
    role: "攻撃成功時に攻撃力アップを得て押し切る、火の英雄。",
    image: "assets/character_icon/icon_vargas.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 300, atk: 90, def: 50, spd: 18 },

    passive: {
      id: "vargas_passive_fire_hero",
      name: "火の英雄",
      type: "self_buff_on_attack_success",
      trigger: "attack_success",
      buff: { target: "self", type: "atk_up", stat: "atk", duration: 1 },
      description: "攻撃成功時、自身に1ターンの間、攻撃力アップを付与する。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "炎剣", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: { hand: "scissors", label: "チョキ", name: "空昇斬", type: "damage", targetRule: "selected_target", multiplier: 0.7, description: "ATK70%のダメージを与える。" },
      paper: {
        hand: "paper", label: "パー", name: "サイドロール", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.3,
        debuff: { target: "enemy_all", type: "def_down", stat: "def", duration: 2 },
        description: "敵全体にATK30%のダメージを与える。攻撃成功時、対象に2ターンの間、防御力ダウンを付与する。"
      }
    },

    braveBurst: { id: "vargas_bb_flare_ride", name: "フレアライド", type: "damage", targetRule: "selected_target", multiplier: 4.0, description: "ATK400%のダメージを与える。" }
  },

  serena: {
    no: 2,
    id: "serena",
    uniqueGroup: "serena",
    name: "セレナ",
    attribute: "water",
    attributeName: "水属性",
    role: "防御アップ状態から特殊ダメージを狙う、水の英雄。",
    image: "assets/character_icon/icon_serena.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 330, atk: 75, def: 60, spd: 20 },

    passive: {
      id: "serena_passive_water_hero",
      name: "水の英雄",
      type: "self_buff_on_attack_success",
      trigger: "attack_success",
      buff: { target: "self", type: "def_up", stat: "def", duration: 1 },
      description: "攻撃成功時、自身に1ターンの間、防御力アップを付与する。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "氷刀", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "アイシクルスラッシュ", type: "damage", targetRule: "selected_target", multiplier: 0.6,
        conditionalBonus: { type: "self_has_buff", buffType: "def_up", conditionTiming: "attack_start", multiplier: 0.3, damageType: "special" },
        description: "ATK60%のダメージを与える。攻撃前から自身に防御力アップが付与されている場合、追加でATK30%の特殊ダメージを与える。"
      },
      paper: { hand: "paper", label: "パー", name: "アイスシャワー", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.5, description: "敵全体にATK50%のダメージを与える。" }
    },

    braveBurst: {
      id: "serena_bb_estreal_blade", name: "エストレアルブレイド", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 1.0,
      conditionalBonus: { type: "self_has_buff", buffType: "def_up", conditionTiming: "attack_start", multiplier: 0.5, damageType: "special" },
      description: "敵全体にATK100%のダメージを与える。攻撃前から自身に防御力アップが付与されている場合、追加でATK50%の特殊ダメージを与える。"
    }
  },

  lancel: {
    no: 3,
    id: "lancel",
    uniqueGroup: "lancel",
    name: "ランセル",
    attribute: "tree",
    attributeName: "樹属性",
    role: "回復でHP条件を維持しながら戦う、樹の英雄。",
    image: "assets/character_icon/icon_lancel.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 500, atk: 50, def: 80, spd: 10 },

    passive: {
      id: "lancel_passive_tree_hero",
      name: "樹の英雄",
      type: "self_heal_on_attack_success",
      trigger: "attack_success",
      heal: { target: "self", valueType: "max_hp_percent", value: 5 },
      description: "攻撃成功時、自身のHPを最大HPの5%回復する。"
    },

    skills: {
      rock: {
        hand: "rock", label: "グー", name: "樹槍", type: "damage", targetRule: "selected_target", multiplier: 0.85,
        conditionalMultiplier: { type: "self_hp_at_least", percent: 70, multiplier: 1.2 },
        description: "ATK85%のダメージを与える。自身のHPが70%以上の場合、この攻撃はATK120%のダメージになる。"
      },
      scissors: {
        hand: "scissors", label: "チョキ", name: "大樹の息吹", type: "damage", targetRule: "selected_target", multiplier: 0.7,
        heal: { target: "self", valueType: "max_hp_percent", value: 8, timing: "after_attack" },
        description: "ATK70%のダメージを与える。その後、自身のHPを最大HPの8%回復する。"
      },
      paper: {
        hand: "paper", label: "パー", name: "森の加護", type: "damage", targetRule: "selected_target", multiplier: 0.6,
        heal: { target: "self", valueType: "max_hp_percent", value: 10, timing: "before_attack" },
        conditionalBuff: { type: "self_hp_at_least", percent: 70, buff: { target: "self", type: "def_up", stat: "def", duration: 1 } },
        description: "攻撃前に自身のHPを最大HPの10%回復する。その後、ATK60%のダメージを与える。自身のHPが70%以上の場合、自身に1ターンの間、防御力アップを付与する。"
      }
    },

    braveBurst: {
      id: "lancel_bb_flash_gale", name: "フラッシュゲイル", type: "damage", targetRule: "selected_target", multiplier: 1.8,
      heal: { target: "self", valueType: "max_hp_percent", value: 30, timing: "before_attack" },
      conditionalMultiplier: { type: "self_hp_at_least", percent: 70, multiplier: 2.5 },
      description: "攻撃前に自身のHPを最大HPの30%回復する。その後、ターゲットにATK180%のダメージを与える。自身のHPが70%以上の場合、この攻撃はATK250%のダメージになる。"
    }
  },

  ezel: {
    no: 4,
    id: "ezel",
    uniqueGroup: "ezel",
    name: "エゼル",
    attribute: "thunder",
    attributeName: "雷属性",
    role: "素早さで手数を取り、自傷リスクを背負って攻める雷の英雄。",
    image: "assets/character_icon/icon_ezel.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 220, atk: 100, def: 30, spd: 30 },

    passive: {
      id: "ezel_passive_thunder_hero",
      name: "雷の英雄",
      type: "self_buff_on_attack_success",
      trigger: "attack_success",
      buff: { target: "self", type: "spd_up", stat: "spd", value: 5, duration: 1 },
      description: "攻撃成功時、自身に1ターンの間、素早さアップを付与する。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "雷の大剣", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "神速の賞金稼ぎ", type: "damage", targetRule: "selected_target", multiplier: 0.7,
        selfDamage: { target: "self", valueType: "max_hp_percent", value: 5, timing: "after_attack" },
        description: "ATK70%のダメージを与える。その後、自身は最大HPの5%の特殊ダメージを受ける。"
      },
      paper: {
        hand: "paper", label: "パー", name: "雷神", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.5,
        selfDamage: { target: "self", valueType: "max_hp_percent", value: 5, timing: "after_attack" },
        description: "敵全体にATK50%のダメージを与える。その後、自身は最大HPの5%の特殊ダメージを受ける。"
      }
    },

    braveBurst: {
      id: "ezel_bb_raijin_retsuzan", name: "雷迅烈斬", type: "damage_extra_turn_on_kill", targetRule: "selected_target", multiplier: 2.5,
      description: "ATK250%のダメージを与える。この攻撃で敵を倒した場合、追加ターンを獲得する。"
    }
  },

  atro: {
    no: 5,
    id: "atro",
    uniqueGroup: "atro",
    name: "アトロ",
    attribute: "light",
    attributeName: "光属性",
    role: "複数のバフを維持するほど攻撃ダメージが伸びる、光の英雄。",
    image: "assets/character_icon/icon_atro.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 330, atk: 80, def: 60, spd: 22 },

    passive: {
      id: "atro_passive_light_hero",
      name: "光の英雄",
      type: "damage_up_by_buff_count",
      value: 10,
      description: "このキャラに付与されているバフ1種類につき、攻撃ダメージが10%上昇する。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "ライトソード", type: "damage_self_buff", targetRule: "selected_target", multiplier: 0.7, buff: { target: "self", type: "atk_up", stat: "atk", duration: 2 }, description: "ATK70%のダメージを与える。自身に2ターンの間、攻撃力アップを付与する。" },
      scissors: { hand: "scissors", label: "チョキ", name: "ヴェーダ剣術", type: "damage_self_buff", targetRule: "selected_target", multiplier: 0.7, buff: { target: "self", type: "def_up", stat: "def", duration: 2 }, description: "ATK70%のダメージを与える。自身に2ターンの間、防御力アップを付与する。" },
      paper: { hand: "paper", label: "パー", name: "ジャッジメント", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.3, buff: { target: "self", type: "spd_up", stat: "spd", value: 5, duration: 2 }, description: "敵全体にATK30%のダメージを与える。自身に2ターンの間、素早さアップを付与する。" }
    },

    braveBurst: {
      id: "atro_bb_divine_sword", name: "ディバインソード", type: "damage", targetRule: "selected_target", multiplier: 2.2,
      buffs: [
        { target: "self", type: "atk_up", stat: "atk", duration: 3 },
        { target: "self", type: "def_up", stat: "def", duration: 3 },
        { target: "self", type: "spd_up", stat: "spd", value: 5, duration: 3 }
      ],
      description: "ATK220%のダメージを与える。自身に3ターンの間、攻撃力アップ、防御力アップ、素早さアップを付与する。"
    }
  },

  magress: {
    no: 6,
    id: "magress",
    uniqueGroup: "magress",
    name: "マグルス",
    attribute: "dark",
    attributeName: "闇属性",
    role: "素早さダウンで狙われやすくなり、反射と吸収で粘る闇の英雄。",
    image: "assets/character_icon/icon_magress.png",

    unlock: { type: "initial", status: "unlocked", description: "初期キャラ" },

    stats: { hp: 440, atk: 50, def: 75, spd: 12 },

    passive: {
      id: "magress_passive_dark_hero",
      name: "闇の英雄",
      type: "reflect_damage_taken",
      rate: 20,
      description: "このキャラが攻撃によるダメージを受けた時、受けたダメージの20%を特殊ダメージとして攻撃者に与える。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "闇の武装", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "反撃の構え", type: "damage_self_buff", targetRule: "selected_target", multiplier: 0.7,
        buff: { target: "self", type: "def_up", stat: "def", duration: 2 },
        debuff: { target: "self", type: "spd_down", stat: "spd", value: -5, duration: 2 },
        description: "ATK70%のダメージを与える。自身に2ターンの間、防御力アップと素早さダウンを付与する。"
      },
      paper: {
        hand: "paper", label: "パー", name: "ブラッドアッシュ", type: "damage", targetRule: "selected_target", multiplier: 0.7,
        lifesteal: { rate: 30 },
        description: "ATK70%のダメージを与える。攻撃成功時、与えたダメージの30%回復する。"
      }
    },

    braveBurst: { id: "magress_bb_guilty_ash", name: "ギルティーアッシュ", type: "damage", targetRule: "selected_target", multiplier: 3.0, lifesteal: { rate: 50 }, description: "ATK300%のダメージを与える。与えたダメージの50%回復する。" }
  },


  kurt: {
    no: 8,
    id: "kurt",
    uniqueGroup: "kurt",
    name: "クルト",
    attribute: "water",
    attributeName: "水属性",
    role: "ガードされても削り、鉄壁で守りを固める水の剣士。",
    image: "assets/character_icon/icon_kurt.png",

    unlock: { type: "nft", status: "unlocked", description: "該当NFT連携で解放" },

    stats: { hp: 300, atk: 80, def: 55, spd: 18 },

    passive: {
      id: "kurt_passive_guard_pierce",
      name: "閃撃の冥加",
      type: "guarded_damage_bonus",
      guardedDamageRate: 0.2,
      description: "このキャラの攻撃がガードされた場合でも、与えるダメージはスキル想定ダメージの20%になる。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "氷の剣技", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: { hand: "scissors", label: "チョキ", name: "アイスピアス", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      paper: { hand: "paper", label: "パー", name: "フロストスラスト", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" }
    },

    braveBurst: {
      id: "kurt_bb_glass_argent",
      name: "グラス・アルジェント",
      type: "damage",
      targetRule: "selected_target",
      multiplier: 3.0,
      buff: { target: "self", type: "iron_wall", duration: 3 },
      description: "ATK300%のダメージを与える。自身に3ターンの間、鉄壁を付与する。"
    }
  },

  avers: {
    no: 9,
    id: "avers",
    uniqueGroup: "avers",
    name: "アヴェルス",
    attribute: "water",
    attributeName: "水属性",
    role: "全体攻撃への守りと全体デバフで盤面を支える水の守護者。",
    image: "assets/character_icon/icon_avers.png",

    unlock: { type: "nft", status: "unlocked", description: "該当NFT連携で解放" },

    stats: { hp: 370, atk: 55, def: 80, spd: 23 },

    passive: {
      id: "avers_passive_foam_sanctuary",
      name: "泡沫妃の聖域",
      type: "ally_all_damage_reduce",
      targetDamage: "all_enemy_attack",
      value: 10,
      description: "味方が受ける全体攻撃ダメージを10%軽減する。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "コーラルソング", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "アクアウェーブ", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.25,
        buff: { target: "ally_all", type: "def_up", stat: "def", duration: 2 },
        description: "敵全体にATK25%のダメージを与える。味方全体に2ターンの間、防御力アップを付与する。"
      },
      paper: {
        hand: "paper", label: "パー", name: "ディープ・アビス", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.2,
        debuff: { target: "enemy_all", type: "spd_down", stat: "spd", value: -5, duration: 2 },
        description: "敵全体にATK20%のダメージを与える。攻撃成功時、対象に2ターンの間、素早さダウンを付与する。"
      }
    },

    braveBurst: {
      id: "avers_bb_pain_coral",
      name: "ペインコーラル",
      type: "all_enemy_damage",
      targetRule: "enemy_all",
      multiplier: 0.9,
      targetConditionalMultiplier: { type: "target_has_debuff", bonusRate: 0.25 },
      description: "敵全体にATK90%のダメージを与える。デバフが付与されている敵に対しては、この攻撃はATK112%のダメージになる。"
    }
  },

  kaja: {
    no: 14,
    id: "kaja",
    uniqueGroup: "kaja",
    name: "カジャ",
    attribute: "dark",
    attributeName: "闇属性",
    role: "自傷しながら高火力を狙う闇の魔神。",
    image: "assets/character_icon/icon_kaja.png",

    unlock: { type: "nft", status: "unlocked", description: "該当NFT連携で解放" },

    stats: { hp: 440, atk: 80, def: 44, spd: 24 },

    passive: {
      id: "kaja_passive_demon_power",
      name: "魔神の力",
      type: "self_buff_on_turn_start",
      buff: { target: "self", type: "atk_up", stat: "atk", duration: 1 },
      selfDamageAfterAction: { target: "self", valueType: "max_hp_percent", value: 4, damageType: "special" },
      description: "自身のターン開始時、自身に1ターンの間、攻撃力アップを付与する。ターン終了時、自身は最大HPの4%の特殊ダメージを受ける。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "闇の腕", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "悪神の尾", type: "damage", targetRule: "selected_target", multiplier: 0.65,
        debuff: { target: "enemy_all", type: "def_down", stat: "def", duration: 1 },
        description: "ATK65%のダメージを与える。攻撃成功時、敵全体に1ターンの間、防御力ダウンを付与する。"
      },
      paper: {
        hand: "paper", label: "パー", name: "断罪の波動", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.55,
        selfDamage: { target: "self", valueType: "dealt_damage_percent", value: 5, damageType: "special", timing: "after_attack" },
        description: "敵全体にATK55%のダメージを与える。その後、自身は与えたダメージの5%の特殊ダメージを受ける。"
      }
    },

    braveBurst: {
      id: "kaja_bb_demula",
      name: "デミュラ",
      type: "damage",
      targetRule: "selected_target",
      multiplier: 2.8,
      hpBasedMultiplierBonus: { type: "missing_hp", maxBonusMultiplier: 1.0 },
      description: "ATK280%のダメージを与える。自身の残りHPが少ないほど威力が上がり、最大でATK380%のダメージになる。"
    }
  },

  guys: {
    no: 15,
    id: "guys",
    uniqueGroup: "guys",
    name: "ガイツ",
    attribute: "thunder",
    attributeName: "雷属性",
    role: "ガード成功から行動ゲージを伸ばし、反撃の機会を作る雷の拳士。",
    image: "assets/character_icon/icon_guys.png",

    unlock: { type: "nft", status: "unlocked", description: "該当NFT連携で解放" },

    stats: { hp: 280, atk: 87, def: 55, spd: 23 },

    passive: {
      id: "guys_passive_guard_gauge_up",
      name: "閃撃の覇刃",
      type: "guard_gauge_up",
      value: 10,
      description: "このキャラがガードに成功した場合、自身の行動ゲージを10%上昇させる。"
    },

    skills: {
      rock: { hand: "rock", label: "グー", name: "雷の拳", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
      scissors: {
        hand: "scissors", label: "チョキ", name: "老勇の豪拳", type: "damage", targetRule: "selected_target", multiplier: 0.63,
        conditionalMultiplier: { type: "last_attack_guarded", multiplier: 0.9 },
        description: "ATK63%のダメージを与える。このキャラの前回の攻撃がガードされていた場合、この攻撃はATK90%のダメージになる。"
      },
      paper: { hand: "paper", label: "パー", name: "勇士のマント", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.5, description: "敵全体にATK50%のダメージを与える。" }
    },

    braveBurst: {
      id: "guys_bb_raikaishou",
      name: "雷塊掌",
      type: "damage",
      targetRule: "selected_target",
      multiplier: 3.0,
      gaugeUp: 50,
      description: "ATK300%のダメージを与える。その後、自身の行動ゲージを50%上昇させる。"
    }
  },

  onyx: {
    id: "onyx",
    uniqueGroup: "onyx",
    name: "オニキス",
    attribute: "dark",
    attributeName: "闇属性",
    role: "ガード成功で加速する、手数型の黒猫アサシン。",
    image: "assets/character_icon/icon_onyx.png",

    unlock: {
      type: "nft",
      status: "unlocked",
      collectionName: "宝石大陸物語アートNFT",
      nftName: "オニキス",
      description: "宝石大陸物語アートNFTのオニキスを読み込むことで解放"
    },

    stats: {
      hp: 200,
      atk: 100,
      def: 30,
      spd: 30
    },

    passive: {
      id: "onyx_passive_guard_spd_up",
      name: "災いの黒猫",
      type: "guard_spd_up",
      trigger: "guard_success",
      valueType: "percent",
      value: 10,
      maxValue: 50,
      description:
        "このキャラがガードを成功させるたび、SPDが10%上昇する。\n最大+50%。"
    },

    skills: {
      rock: {
        hand: "rock",
        label: "グー",
        name: "黒爪の一撃",
        type: "damage",
        targetRule: "selected_target",
        multiplier: 1.0,
        description: "ATK100%のダメージを与える。"
      },

      scissors: {
        hand: "scissors",
        label: "チョキ",
        name: "影走り",
        type: "damage_gauge_up",
        targetRule: "selected_target",
        multiplier: 0.7,
        gaugeUp: 20,
        description:
          "ATK70%のダメージを与え、自分の行動ゲージを20%上昇させる。"
      },

      paper: {
        hand: "paper",
        label: "パー",
        name: "弱者狩り",
        type: "lowest_hp_damage",
        targetRule: "lowest_hp_enemy",
        multiplier: 0.7,
        description:
          "ATK70%のダメージを与える。\nこの攻撃はターゲットを無視して、相手パーティのHPが一番低いキャラを狙う。"
      }
    },

    braveBurst: {
      id: "onyx_bb_quick_dagger_dance",
      name: "素早い短剣の舞踏",
      type: "triple_attack_bonus_turn",
      targetRule: "selected_target",
      multiplier: 1.0,
      hits: 3,
      bonusTurnOnKillBeforeHit: 3,
      description:
        "ATK100%のダメージを3回与える。\n1〜2回目の攻撃で対象が倒れた場合、残り攻撃を中断し、このキャラは追加ターンを獲得する。\n3回目の攻撃で倒した場合、追加ターンは獲得しない。"
    }
  },

  dia: {
    id: "dia",
    uniqueGroup: "dia",
    name: "ダイヤモンド",
    attribute: "light",
    attributeName: "光属性",
    role: "味方を守りながら盤面を支える、低速タンク型の未来の女王。",
    image: "assets/character_icon/icon_dia.png",

    unlock: {
      type: "nft",
      status: "unlocked",
      collectionName: "宝石大陸物語アートNFT",
      nftName: "ダイヤモンド",
      description: "宝石大陸物語アートNFTのダイヤモンドを読み込むことで解放"
    },

    stats: {
      hp: 450,
      atk: 70,
      def: 80,
      spd: 13
    },

    passive: {
      id: "dia_passive_future_queen",
      name: "未来の女王",
      type: "guard_zero_damage_and_guarded_damage_bonus",
      trigger: "guard_success_or_attack_guarded",
      guardedDamageRate: 0.2,
      description:
        "このキャラがガードに成功した場合、受けるダメージは0になる。\nこのキャラの攻撃が敵にガードされた場合、与えるダメージはスキル想定ダメージの20%になる。"
    },

    skills: {
      rock: {
        hand: "rock",
        label: "グー",
        name: "煌めきスラッシュ",
        type: "damage_self_buff",
        targetRule: "selected_target",
        multiplier: 0.5,
        buff: {
          target: "self",
          stat: "atk",
          type: "atk_up",
          value: 50,
          duration: 2
        },
        description:
          "ATK50%のダメージを与え、自身に2ターンの間、攻撃力アップを付与する。"
      },

      scissors: {
        hand: "scissors",
        label: "チョキ",
        name: "煌めきスライス",
        type: "damage_party_buff",
        targetRule: "selected_target",
        multiplier: 0.5,
        buff: {
          target: "ally_all",
          stat: "def",
          type: "def_up",
          value: 50,
          duration: 2
        },
        description:
          "ATK50%のダメージを与え、味方全体に2ターンの間、防御力アップを付与する。"
      },

      paper: {
        hand: "paper",
        label: "パー",
        name: "煌めきフラッシュ",
        type: "all_enemy_damage",
        targetRule: "enemy_all",
        multiplier: 0.5,
        description: "敵全体にATK50%のダメージを与える。"
      }
    },

    braveBurst: {
      id: "dia_bb_diamond_protection",
      name: "ダイヤモンドの加護",
      type: "all_enemy_damage_party_buff",
      targetRule: "enemy_all",
      multiplier: 1.0,
      buff: {
        target: "ally_all",
        type: "iron_wall",
        duration: 1
      },
      description:
        "敵全体にATK100%のダメージを与え、味方全体に1ターンの間、鉄壁を付与する。"
    }
  },

  emerald: {
    id: "emerald",
    uniqueGroup: "emerald",
    name: "エメラルド",
    attribute: "tree",
    attributeName: "樹属性",
    role: "BBクリスタルを維持しながら戦う、研究熱心な万能型。",
    image: "assets/character_icon/icon_emerald.png",

    unlock: {
      type: "nft",
      status: "unlocked",
      collectionName: "宝石大陸物語アートNFT",
      nftName: "エメラルド",
      description: "宝石大陸物語アートNFTのエメラルドを読み込むことで解放"
    },

    stats: {
      hp: 320,
      atk: 80,
      def: 60,
      spd: 22
    },

    passive: {
      id: "emerald_passive_researcher",
      name: "研究熱心",
      type: "keep_bb_crystals_on_attack_fail",
      trigger: "attack_fail",
      description:
        "このキャラの攻撃が失敗しても、BBクリスタルを失わない。"
    },

    skills: {
      rock: {
        hand: "rock",
        label: "グー",
        name: "炎のエレメント",
        type: "damage",
        targetRule: "selected_target",
        multiplier: 1.0,
        description: "ATK100%のダメージを与える。"
      },

      scissors: {
        hand: "scissors",
        label: "チョキ",
        name: "風のエレメント",
        type: "all_enemy_damage_gauge_down",
        targetRule: "enemy_all",
        multiplier: 0.5,
        gaugeDown: 10,
        description:
          "敵全体にATK50%のダメージを与え、対象の行動ゲージを10%下げる。"
      },

      paper: {
        hand: "paper",
        label: "パー",
        name: "水のエレメント",
        type: "all_enemy_damage_self_heal",
        targetRule: "enemy_all",
        multiplier: 0.5,
        heal: {
          target: "self",
          valueType: "max_hp_percent",
          value: 5
        },
        description:
          "敵全体にATK50%のダメージを与え、自分のHPを5%回復する。"
      }
    },

    braveBurst: {
      id: "emerald_bb_research_result",
      name: "研究成果",
      type: "damage_cleanse_self_multi_buff",
      targetRule: "selected_target",
      multiplier: 1.0,
      cleanse: {
        target: "self",
        type: "debuff_all"
      },
      buffs: [
        {
          target: "self",
          type: "atk_up",
          stat: "atk",
          value: 50,
          duration: 3
        },
        {
          target: "self",
          type: "def_up",
          stat: "def",
          value: 50,
          duration: 3
        },
        {
          target: "self",
          type: "spd_up",
          stat: "spd",
          value: 5,
          duration: 3
        }
      ],
      description:
        "ATK100%のダメージを与え、自身にかかっているデバフをすべて解除する。\nその後3ターンの間、自身に攻撃力アップ、防御力アップ、素早さアップを付与する。"
    }
  },

  amethyst: {
    id: "amethyst",
    uniqueGroup: "amethyst",
    name: "アメジスト",
    attribute: "dark",
    attributeName: "闇属性",
    role: "HPが半分以下になると宝石獣化する、高リスク高火力の変身型。",
    image: "assets/character_icon/icon_amethyst.png",

    unlock: {
      type: "clear_difficulty",
      status: "locked",
      difficulty: "hard",
      title: "上級クリア",
      description: "上級をクリアすると解放"
    },

    hasForms: true,
    defaultForm: "normal",

    forms: {
      normal: {
        formId: "normal",
        formName: "通常",
        image: "assets/character_icon/icon_amethyst.png",

        stats: {
          hp: 500,
          atk: 10,
          def: 50,
          spd: 5
        },

        passive: {
          id: "amethyst_passive_beast_trigger",
          name: "悦楽の宝石獣",
          type: "form_change_on_hp_threshold",
          trigger: "hp_threshold",
          thresholdPercent: 50,
          changeTo: "beast",
          description:
            "自身のHPが最大HPの50%以下になった時、宝石獣化する。"
        },

        skills: {
          rock: {
            hand: "rock",
            label: "グー",
            name: "手抜きのかぎづめ",
            type: "damage",
            targetRule: "selected_target",
            multiplier: 1.0,
            description: "ATK100%のダメージを与える。"
          },

          scissors: {
            hand: "scissors",
            label: "チョキ",
            name: "血涙の愉悦",
            type: "self_hp_cost_self_buff",
            hpCost: {
              target: "self",
              valueType: "max_hp_percent",
              value: 10
            },
            buff: {
              target: "self",
              type: "atk_up",
              stat: "atk",
              value: 50,
              duration: 3
            },
            description:
              "自身は最大HP10%の特殊ダメージを受ける。\nその後、3ターンの間、攻撃力アップを付与する。"
          },

          paper: {
            hand: "paper",
            label: "パー",
            name: "手抜きの雨",
            type: "all_enemy_damage",
            targetRule: "enemy_all",
            multiplier: 1.0,
            description: "敵全体にATK100%のダメージを与える。"
          }
        },

        braveBurst: {
          id: "amethyst_bb_forced_beast",
          name: "強制獣化",
          type: "change_form",
          changeTo: "beast",
          description: "発動後に宝石獣になる。"
        }
      },

      beast: {
        formId: "beast",
        formName: "宝石獣",
        image: "assets/character_icon/icon_amethyst_beast.png",

        stats: {
          hp: 500,
          atk: 300,
          def: 50,
          spd: 50
        },

        passive: {
          id: "amethyst_beast_passive_dominating_pleasure",
          name: "支配する悦楽",
          type: "self_damage_after_action",
          trigger: "after_action",
          valueType: "max_hp_percent",
          value: 7,
          description:
            "このキャラは行動後に、最大HP7%の特殊ダメージを受ける。"
        },

        skills: {
          rock: {
            hand: "rock",
            label: "グー",
            name: "高貴なるかぎづめ",
            type: "damage",
            targetRule: "selected_target",
            multiplier: 1.0,
            description: "ATK100%のダメージを与える。"
          },

          scissors: {
            hand: "scissors",
            label: "チョキ",
            name: "誠実なる契約",
            type: "double_damage_ally_all_hp_cost",
            targetRule: "selected_target",
            multiplier: 1.0,
            hits: 2,
            allyHpCost: {
              target: "ally_all",
              valueType: "max_hp_percent",
              value: 10
            },
            description:
              "ATK100%のダメージを2回与える。\nその後、味方全体にそれぞれ最大HP10%の特殊ダメージを与える。"
          },

          paper: {
            hand: "paper",
            label: "パー",
            name: "真実の平和",
            type: "all_enemy_damage_leave_1_hp",
            targetRule: "enemy_all",
            multiplier: 1.5,
            leaveHp: 1,
            description:
              "敵全体にATK150%のダメージを与える。\nこのダメージでは倒れることはなく、HPは1残る。"
          }
        },

        braveBurst: {
          id: "amethyst_beast_bb_end_of_rain",
          name: "エンドオブレイン",
          type: "set_all_hp_1",
          targetRule: "all",
          setAllHpTo: 1,
          description:
            "敵味方全体のHPを1にする。"
        }
      }
    }
  }
,

  dia_2: {
    no: 999,
    id: "dia_2",
    uniqueGroup: "dia_2",
    name: "ダイヤモンド",
    attribute: "light",
    attributeName: "光属性",
    role: "上級2に登場する敵限定の宝石獣ダイヤモンド。",
    image: "assets/character_icon/icon_dia_2.png",
    enemyOnly: true,
    hiddenFromList: true,

    unlock: { type: "enemy_only", status: "locked", description: "敵専用キャラ" },

    hasForms: true,
    defaultForm: "normal",

    forms: {
      normal: {
        id: "normal",
        name: "通常",
        image: "assets/character_icon/icon_dia_2.png",
        stats: { hp: 450, atk: 70, def: 80, spd: 13 },
        passive: {
          id: "dia_2_passive_holy_mother_of_despair",
          name: "絶望の聖母",
          type: "battle_start_form_change",
          trigger: "battle_start",
          changeTo: "beast",
          description: "戦闘開始時に宝石獣化する。"
        },
        skills: {
          rock: { hand: "rock", label: "グー", name: "重い一撃", type: "damage", targetRule: "selected_target", multiplier: 1.0, description: "ATK100%のダメージを与える。" },
          scissors: { hand: "scissors", label: "チョキ", name: "守護の構え", type: "damage_self_buff", targetRule: "selected_target", multiplier: 0.7, buff: { target: "self", type: "def_up", stat: "def", duration: 2 }, description: "ATK70%のダメージを与える。自身に2ターンの間、防御力アップを付与する。" },
          paper: { hand: "paper", label: "パー", name: "光盾", type: "all_enemy_damage", targetRule: "enemy_all", multiplier: 0.3, description: "敵全体にATK30%のダメージを与える。" }
        },
        braveBurst: { id: "dia_2_bb_dummy", name: "宝石獣化", type: "change_form", changeTo: "beast", description: "宝石獣化する。" }
      },

      beast: {
        id: "beast",
        name: "宝石獣",
        image: "assets/character_icon/icon_dia_2_beast.png",
        stats: { hp: 450, atk: 70, def: 80, spd: 13 },
        passive: {
          id: "dia_2_beast_passive_holy_mother_of_despair",
          name: "絶望の聖母",
          type: "none",
          description: "戦闘開始時に宝石獣化した姿。"
        },
        skills: {
          rock: {
            hand: "rock",
            label: "グー",
            name: "毒親",
            type: "all_enemy_current_hp_half",
            targetRule: "enemy_all",
            damageType: "special",
            description: "攻撃成功時、敵全体の現在HPを半分にする特殊ダメージを与える。"
          },
          scissors: {
            hand: "scissors",
            label: "チョキ",
            name: "プレッシャー",
            type: "all_enemy_damage",
            targetRule: "enemy_all",
            multiplier: 0.5,
            gaugeDown: 50,
            description: "敵全体にATK50%のダメージを与え、攻撃成功時、対象の行動ゲージを50%減少させる。"
          },
          paper: {
            hand: "paper",
            label: "パー",
            name: "魂の分断",
            type: "self_hp_cost_fixed_damage",
            targetRule: "selected_target",
            selfDamage: { target: "self", valueType: "max_hp_percent", value: 10, timing: "before_attack", damageType: "special", drawback: true },
            damageRate: 300,
            damageType: "special",
            description: "自身に最大HP10%分の特殊ダメージを与える。攻撃成功時、対象にその数値の300%の特殊ダメージを与える。"
          }
        },
        braveBurst: {
          id: "dia_2_beast_bb_oyasuminasai",
          name: "おやすみなさい",
          type: "ally_all_heal_by_atk",
          targetRule: "ally_all",
          healMultiplier: 3.0,
          description: "味方全体のHPを自身のATK300%分回復する。"
        }
      }
    }
  }

};

const HANDS = {
  rock: {
    id: "rock",
    label: "グー",
    image: "assets/ui/btn_rock.png"
  },
  scissors: {
    id: "scissors",
    label: "チョキ",
    image: "assets/ui/btn_scissors.png"
  },
  paper: {
    id: "paper",
    label: "パー",
    image: "assets/ui/btn_paper.png"
  }
};

const ATTRIBUTE_DATA = {
  fire: { id: "fire", name: "火属性", strongAgainst: ["tree"] },
  tree: { id: "tree", name: "樹属性", strongAgainst: ["thunder"] },
  thunder: { id: "thunder", name: "雷属性", strongAgainst: ["water"] },
  water: { id: "water", name: "水属性", strongAgainst: ["fire"] },
  light: { id: "light", name: "光属性", strongAgainst: ["dark"] },
  dark: { id: "dark", name: "闇属性", strongAgainst: ["light"] }
};

const BATTLE_BALANCE = {
  gaugeBase: 8,
  gaugeLimit: 100,

  rpsRate: {
    win: 1.0,
    draw: 0.5,
    lose: 0.1
  },

  attributeAdvantageRate: 1.5,

  buffValues: {
    atkUp: 50,
    defUp: 50,
    spdUp: 5,
    atkDown: 50,
    defDown: 50,
    spdDown: 5
  },

  damageFormula: {
    type: "atk_multiplier_def_rate",
    description:
      "damage = ATK × skill倍率 × 100 / (100 + DEF) × 属性補正 × じゃんけん補正"
  }
};

function getCharacter(characterId) {
  return CHARACTERS[characterId];
}

function getAllCharacters() {
  return Object.values(CHARACTERS).slice().sort((a, b) => {
    const an = Number.isFinite(a.no) ? a.no : 9999;
    const bn = Number.isFinite(b.no) ? b.no : 9999;
    if (an !== bn) return an - bn;
    return String(a.id).localeCompare(String(b.id));
  });
}

function getCharacterDisplayName(characterId) {
  const character = getCharacter(characterId);
  return character ? character.name : "";
}

function getCharacterBaseStats(character, formId) {
  if (!character) return null;

  if (character.hasForms) {
    const activeFormId = formId || character.defaultForm;
    return character.forms[activeFormId].stats;
  }

  return character.stats;
}

function getCharacterPassive(character, formId) {
  if (!character) return null;

  if (character.hasForms) {
    const activeFormId = formId || character.defaultForm;
    return character.forms[activeFormId].passive;
  }

  return character.passive;
}

function getCharacterSkills(character, formId) {
  if (!character) return null;

  if (character.hasForms) {
    const activeFormId = formId || character.defaultForm;
    return character.forms[activeFormId].skills;
  }

  return character.skills;
}

function getCharacterBraveBurst(character, formId) {
  if (!character) return null;

  if (character.hasForms) {
    const activeFormId = formId || character.defaultForm;
    return character.forms[activeFormId].braveBurst;
  }

  return character.braveBurst;
}

const BFK_PROGRESS_STORAGE_KEY = "bfk_progress_v1";

function loadBfkProgress() {
  try {
    const raw = localStorage.getItem(BFK_PROGRESS_STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : {};
    if (!data || typeof data !== "object") return { clearedDifficulties: {} };
    if (!data.clearedDifficulties || typeof data.clearedDifficulties !== "object") {
      data.clearedDifficulties = {};
    }
    return data;
  } catch (e) {
    return { clearedDifficulties: {} };
  }
}

function saveBfkProgress(progress) {
  try {
    localStorage.setItem(BFK_PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {}
}

function markDifficultyCleared(difficulty) {
  const progress = loadBfkProgress();
  progress.clearedDifficulties[difficulty] = true;
  saveBfkProgress(progress);
}

function isDifficultyCleared(difficulty) {
  const progress = loadBfkProgress();
  return !!(progress.clearedDifficulties && progress.clearedDifficulties[difficulty]);
}

function resolveCharacterUnlock(unlock) {
  if (!unlock) return null;

  const resolved = Object.assign({}, unlock);

  if (unlock.type === "clear_difficulty") {
    const cleared = isDifficultyCleared(unlock.difficulty);
    resolved.status = cleared ? "unlocked" : "locked";
  }

  return resolved;
}

function getCharacterUnlock(character) {
  if (!character) return null;
  return resolveCharacterUnlock(character.unlock || null);
}

function getCharacterImage(character, formId) {
  if (!character) return "";

  if (character.hasForms) {
    const activeFormId = formId || character.defaultForm;
    const formData = character.forms[activeFormId];

    if (formData && formData.image) {
      return formData.image;
    }
  }

  return character.image || "";
}

function isCharacterUnlocked(characterOrId) {
  const character = typeof characterOrId === "string" ? getCharacter(characterOrId) : characterOrId;
  const unlock = getCharacterUnlock(character);
  if (!character || !unlock) return false;
  return unlock.status === "unlocked";
}

function canAddToParty(partyCharacterIds, newCharacterId) {
  const newCharacter = getCharacter(newCharacterId);
  if (!newCharacter) return false;

  return !partyCharacterIds.some(characterId => {
    const member = getCharacter(characterId);
    return member && member.uniqueGroup === newCharacter.uniqueGroup;
  });
}

function getAttributeAdvantageRate(attackerAttribute, defenderAttribute) {
  const attribute = ATTRIBUTE_DATA[attackerAttribute];
  if (!attribute) return 1.0;
  if (attribute.strongAgainst.includes(defenderAttribute)) return BATTLE_BALANCE.attributeAdvantageRate;
  return 1.0;
}

function getGaugeIncreaseFromSpd(spd) {
  return BATTLE_BALANCE.gaugeBase + spd;
}

function calculateBaseDamage(attackerAtk, defenderDef, multiplier) {
  const defRate = 100 / (100 + defenderDef);
  return attackerAtk * multiplier * defRate;
}
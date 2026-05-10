const PARTY_STORAGE_KEY = "bfk_party_v1";

function createEmptyParty() {
  return ["", "", ""];
}

function loadParty() {
  try {
    const raw = localStorage.getItem(PARTY_STORAGE_KEY);
    if (!raw) {
      const party = createEmptyParty();
      saveParty(party);
      return party;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length !== 3) {
      const party = createEmptyParty();
      saveParty(party);
      return party;
    }

    const party = parsed.map(id => typeof id === "string" ? id : "");
    return sanitizeParty(party);
  } catch (e) {
    const party = createEmptyParty();
    saveParty(party);
    return party;
  }
}

function saveParty(party) {
  localStorage.setItem(PARTY_STORAGE_KEY, JSON.stringify(party));
}

function sanitizeParty(party) {
  if (typeof getCharacter !== "function" || typeof isCharacterUnlocked !== "function") {
    return party;
  }

  let changed = false;
  const sanitized = party.map(id => {
    if (!id) return "";
    const character = getCharacter(id);
    if (!character || !isCharacterUnlocked(character)) {
      changed = true;
      return "";
    }
    return id;
  });

  if (changed) saveParty(sanitized);
  return sanitized;
}

function setPartyMember(slotIndex, characterId) {
  const party = loadParty();
  if (slotIndex < 0 || slotIndex > 2) return party;
  party[slotIndex] = characterId || "";
  saveParty(party);
  return party;
}

function removePartyMember(slotIndex) {
  const party = loadParty();
  if (slotIndex < 0 || slotIndex > 2) return party;
  party[slotIndex] = "";
  saveParty(party);
  return party;
}

function getSelectableCharactersForSlot(slotIndex) {
  const party = loadParty();
  const currentId = party[slotIndex] || "";
  const otherMembers = party.filter((_, index) => index !== slotIndex).filter(Boolean);

  return getAllCharacters().filter(character => {
    if (character.enemyOnly || character.hiddenFromList) return false;
    if (!isCharacterUnlocked(character)) return false;
    if (character.id === currentId) return true;
    return canAddToParty(otherMembers, character.id);
  });
}
/* Each live game and each named checkpoint has its own storage key. The old
   autosave stays readable for a session that is still open in an older tab. */
(() => {
  'use strict';
  const prefix = 'mutalesye.library.v1.', legacy = 'mutalesye.table.v1';
  const makeId = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  function dateText(time = Date.now()) {
    const loc = window.MutalesyeI18n?.locale || 'ru-RU';
    try {
      return new Intl.DateTimeFormat(loc, { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).format(new Date(time));
    } catch {
      return new Date(time).toLocaleString();
    }
  }
  function defaultName() {
    const title = window.MutalesyeI18n?.t('title') || 'Муталесье';
    return title + ' · ' + dateText();
  }
  function read(id) {
    if (!id) return null;
    let record;
    try {
      if (id === 'legacy') {
        const state = JSON.parse(localStorage.getItem(legacy) || 'null');
        const label = window.MutalesyeI18n?.t('recLegacy') || 'Партия до обновления';
        record = { id, kind: 'legacy', label, time: 0, state, hero: 0 };
      } else {
        record = JSON.parse(localStorage.getItem(prefix + id) || 'null');
        if (!record || record.id !== id || !['live', 'point'].includes(record.kind) || !Number.isFinite(record.time) || typeof record.label !== 'string') return null;
      }
      return ForestGame.isValid(record.state, MUTALESYE_DATA.tiles) ? record : null;
    } catch { return null; }
  }
  function list() {
    const rows = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key || !key.startsWith(prefix)) continue;
        const entry = read(key.slice(prefix.length)); if (entry) rows.push(entry);
      }
    } catch {}
    const old = read('legacy'); if (old) rows.push(old);
    return rows.sort((a, b) => b.time - a.time);
  }
  function write(kind, label, state, hero, previous = null) {
    const id = previous?.id || makeId();
    const existing = previous ? read(id) : null;
    const nextId = previous && (!existing || existing.revision !== previous.revision) ? makeId() : id;
    const record = { id: nextId, kind, label: label.trim().slice(0, 80) || defaultName(), time: Date.now(), revision: makeId(), hero, state };
    localStorage.setItem(prefix + nextId, JSON.stringify(record));
    return record;
  }
  function remove(id) { if (id === 'legacy') localStorage.removeItem(legacy); else localStorage.removeItem(prefix + id); }
  window.ForestSaves = { read, list, write, remove, defaultName, dateText };
})();

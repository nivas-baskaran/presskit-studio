/* Shared Brand Kit & SVG Font Embedding Helper for Presskit Studio */
(() => {
  'use strict';

  const BRAND_KIT_KEY = 'sss_brand_kit_v1';

  const SVG_FONT_STYLE = `<style>@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&amp;family=Cormorant+Garamond:wght@500;600;700&amp;family=DM+Sans:wght@400;500;600;700&amp;family=Great+Vibes&amp;family=Lora:wght@500;600&amp;family=Playfair+Display:wght@600;700&amp;family=Poppins:wght@400;500;600;700;800&amp;display=swap');</style>`;

  function load() {
    try {
      const raw = localStorage.getItem(BRAND_KIT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function save(partial) {
    const prev = load() || {};
    const next = { ...prev, ...partial, updatedAt: Date.now() };
    try {
      localStorage.setItem(BRAND_KIT_KEY, JSON.stringify(next));
    } catch (_) {
      /* ignore quota errors */
    }
    return next;
  }

  const IDB_NAME = 'presskit_studio_db';
  const IDB_STORE = 'kv';
  let idbPromise = null;

  function openIdb() {
    if (idbPromise) return idbPromise;
    idbPromise = new Promise((resolve) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      try {
        const req = indexedDB.open(IDB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
    return idbPromise;
  }

  async function idbGet(key) {
    const db = await openIdb();
    if (!db) return undefined;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(undefined);
      } catch (_) {
        resolve(undefined);
      }
    });
  }

  async function idbSet(key, value) {
    const db = await openIdb();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(IDB_STORE, 'readwrite');
        tx.objectStore(IDB_STORE).put(value, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  async function loadAndMigrate(key, fallback = []) {
    const existingIdb = await idbGet(key);
    let lsVal = null;
    try {
      const raw = localStorage.getItem(key);
      if (raw) lsVal = JSON.parse(raw);
    } catch (_) { /* ignore */ }

    if (existingIdb !== undefined) {
      if (lsVal !== null) {
        try { localStorage.removeItem(key); } catch (_) { /* ignore */ }
      }
      return existingIdb;
    }

    if (lsVal !== null) {
      const ok = await idbSet(key, lsVal);
      if (ok) {
        try { localStorage.removeItem(key); } catch (_) { /* ignore */ }
      }
      return lsVal;
    }
    return fallback;
  }

  window.SSSBrandKit = { load, save, SVG_FONT_STYLE };
  window.SSSStorage = { get: idbGet, set: idbSet, loadAndMigrate };
})();

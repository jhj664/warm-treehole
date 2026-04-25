import { useState, useEffect } from 'react';

const STORAGE_KEY = 'warm-treehole-data';

function loadData(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage save failed:', e);
  }
}

export function useLocalStorage(defaultValue) {
  const [data, setData] = useState(() => {
    const stored = loadData(STORAGE_KEY);
    return stored || defaultValue;
  });

  useEffect(() => {
    saveData(STORAGE_KEY, data);
  }, [data]);

  return [data, setData];
}

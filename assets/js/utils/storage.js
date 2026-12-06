const saveToStorage = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const loadFromStorage = (key) => JSON.parse(localStorage.getItem(key));

const seedStorage = (key, value) => {
  if (localStorage.getItem(key) === null) saveToStorage(key, value);
};

const removeFromStorage = (key) => localStorage.removeItem(key);

const USERS_KEY = 'users';
const SESSION_KEY = 'session';

const isRegistered = (email) => (loadFromStorage(USERS_KEY) || []).some((user) => user.email === email.toLowerCase());

const registerUser = (user) => {
  const others = (loadFromStorage(USERS_KEY) || []).filter((saved) => saved.email !== user.email);
  saveToStorage(USERS_KEY, [...others, user]);
};

const startSession = (session) => saveToStorage(SESSION_KEY, session);

const endSession = () => removeFromStorage(SESSION_KEY);

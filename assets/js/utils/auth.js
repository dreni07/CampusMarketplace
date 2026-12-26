const ACCOUNTS_KEY = 'accounts';
const SESSION_KEY = 'session';

const getAccounts = () => loadFromStorage(ACCOUNTS_KEY) || [];

const findAccount = (email) => getAccounts().find((account) => account.email === email.toLowerCase());

const findAccountById = (id) => getAccounts().find((account) => account.id === id);

const isRegistered = (email) => findAccount(email) !== undefined;

const saveAccount = (account) => {
  const others = getAccounts().filter((saved) => saved.email !== account.email);
  saveToStorage(ACCOUNTS_KEY, [...others, account]);
};

const updateAccount = (changed) => {
  saveToStorage(ACCOUNTS_KEY, getAccounts().map((account) => (account.id === changed.id ? changed : account)));
};

const startSession = (account, remember) => saveToStorage(SESSION_KEY, { userId: account.id, remember, loggedInAt: Date.now() });

const endSession = () => removeFromStorage(SESSION_KEY);

const getSession = () => loadFromStorage(SESSION_KEY);

const getCurrentUser = () => {
  const session = getSession();
  return session ? findAccountById(session.userId) : undefined;
};

// every account keeps its own lists, saved under its id: myListings-1, saved-1, ...
const userKey = (name, userId = getSession().userId) => `${name}-${userId}`;

const loadUserData = (name, empty = []) => loadFromStorage(userKey(name)) || empty;

const saveUserData = (name, value) => saveToStorage(userKey(name), value);

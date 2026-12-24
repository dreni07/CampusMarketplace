const UNI_DOMAIN = '@student.uni-pr.edu';

const isUniversityEmail = (email) => {
  const at = email.indexOf('@');
  return at > 0 && at === email.lastIndexOf('@') && !email.includes(' ') && email.toLowerCase().endsWith(UNI_DOMAIN);
};

// a letter changes when its case changes, which also covers ë and ç
const isLetter = (char) => char.toLowerCase() !== char.toUpperCase();
const isNameChar = (char) => isLetter(char) || char === ' ' || char === '-' || char === "'";

const nameError = (name) => {
  if (!name) return 'Full name is required';
  if (![...name].every(isNameChar)) return 'Use only letters in your name';

  const words = name.trim().split(' ').filter((word) => word !== '');
  return words.length >= 2 ? '' : 'Please enter your full name';
};

const emailError = (email) => {
  if (!email) return 'Email is required';
  return isUniversityEmail(email) ? '' : `Use your university email ending in ${UNI_DOMAIN}`;
};

const passwordError = (password, minLength = 0) => {
  if (!password.trim()) return 'Password is required';
  return password.length < minLength ? `Use at least ${minLength} characters` : '';
};

const confirmError = (password, confirm) => {
  if (!confirm) return 'Please confirm your password';
  return confirm === password ? '' : 'Passwords don’t match';
};

const isUpper = (char) => char >= 'A' && char <= 'Z';
const isLower = (char) => char >= 'a' && char <= 'z';
const isDigit = (char) => char >= '0' && char <= '9';

const passwordStrength = (password) => {
  if (!password) return 0;

  const chars = [...password];
  const checks = [
    password.length >= 8,
    chars.some(isUpper) && chars.some(isLower),
    chars.some(isDigit),
    chars.some((char) => !isUpper(char) && !isLower(char) && !isDigit(char)) || password.length >= 12,
  ];

  return Math.max(checks.filter(Boolean).length, 1);
};

const listingTitleError = (title) => (title ? '' : 'Add a short title so students can find it');

const priceError = (price) => (price !== '' && Number(price) >= 0 ? '' : 'Set a price (0 for free)');

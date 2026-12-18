const SESSION_KEY = 'campusswap_session';
const UNIVERSITY_DOMAIN = '@student.uni-pr.edu';

const loginCard = document.getElementById('login-card');
const loginSuccess = document.getElementById('login-success');
const form = document.getElementById('login-form');

const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const emailValidIcon = document.getElementById('email-valid-icon');

const passwordInput = document.getElementById('password');
const passwordError = document.getElementById('password-error');
const togglePasswordBtn = document.getElementById('toggle-password');

const rememberCheckbox = document.getElementById('remember-me');
const submitBtn = document.getElementById('login-submit');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoading = submitBtn.querySelector('.btn-loading');

const googleBtn = document.getElementById('google-login-btn');
const switchAccountBtn = document.getElementById('switch-account-btn');

let isSubmitting = false;

function saveSession({ email, provider = 'email', remember = false }) {
  const session = {
    email,
    provider,
    remember,
    loggedInAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function setFieldError(input, errorEl, message) {
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.setAttribute('aria-invalid', 'false');
    input.classList.remove('is-invalid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }
}

function validateEmail() {
  const value = emailInput.value.trim();

  if (!value) {
    emailValidIcon.hidden = true;
    setFieldError(emailInput, emailError, 'University email is required.');
    return false;
  }

  if (!value.toLowerCase().endsWith(UNIVERSITY_DOMAIN) || value.length <= UNIVERSITY_DOMAIN.length) {
    emailValidIcon.hidden = true;
    setFieldError(emailInput, emailError, `Email must end in ${UNIVERSITY_DOMAIN}.`);
    return false;
  }

  setFieldError(emailInput, emailError, '');
  emailInput.classList.add('is-valid');
  emailValidIcon.hidden = false;
  return true;
}

function validatePassword() {
  const value = passwordInput.value.trim();

  if (!value) {
    setFieldError(passwordInput, passwordError, 'Password is required.');
    return false;
  }

  setFieldError(passwordInput, passwordError, '');
  return true;
}

function setLoadingState(loading) {
  isSubmitting = loading;
  submitBtn.disabled = loading;
  googleBtn.disabled = loading;
  btnText.hidden = loading;
  btnLoading.hidden = !loading;
}

function showSuccessState() {
  loginCard.hidden = true;
  loginSuccess.hidden = false;
  loginSuccess.querySelector('a')?.focus();
}

function resetToForm() {
  clearSession();
  form.reset();
  setFieldError(emailInput, emailError, '');
  setFieldError(passwordInput, passwordError, '');
  emailInput.classList.remove('is-valid');
  emailValidIcon.hidden = true;
  passwordInput.type = 'password';
  togglePasswordBtn.setAttribute('aria-pressed', 'false');
  togglePasswordBtn.setAttribute('aria-label', 'Show password');
  setLoadingState(false);

  loginSuccess.hidden = true;
  loginCard.hidden = false;
  emailInput.focus();
}

emailInput.addEventListener('blur', validateEmail);
emailInput.addEventListener('input', () => {
  const value = emailInput.value.trim();
  const isValid = value.toLowerCase().endsWith(UNIVERSITY_DOMAIN) && value.length > UNIVERSITY_DOMAIN.length;
  emailValidIcon.hidden = !isValid;
  if (emailInput.getAttribute('aria-invalid') === 'true') {
    validateEmail();
  }
});

passwordInput.addEventListener('blur', validatePassword);
passwordInput.addEventListener('input', () => {
  if (passwordInput.getAttribute('aria-invalid') === 'true') {
    validatePassword();
  }
});

togglePasswordBtn.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';
  passwordInput.type = isHidden ? 'text' : 'password';
  togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
  togglePasswordBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (isSubmitting) return;

  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();

  if (!isEmailValid) {
    emailInput.focus();
    return;
  }
  if (!isPasswordValid) {
    passwordInput.focus();
    return;
  }

  setLoadingState(true);

  setTimeout(() => {
    saveSession({
      email: emailInput.value.trim(),
      provider: 'email',
      remember: rememberCheckbox.checked,
    });
    setLoadingState(false);
    showSuccessState();
  }, 800);
});

googleBtn.addEventListener('click', () => {
  saveSession({
    email: 'google.student@student.uni-pr.edu',
    provider: 'google',
    remember: true,
  });
  showSuccessState();
});

switchAccountBtn.addEventListener('click', resetToForm);
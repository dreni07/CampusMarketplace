const form = document.querySelector('#register-form');
const inputs = {
  name: form.elements.name,
  email: form.elements.email,
  password: form.elements.password,
  confirm: form.elements.confirm,
};
const submitButton = document.querySelector('#register-submit');
const submitLabel = document.querySelector('#submit-label');
const spinner = submitButton.querySelector('.spinner');
const strength = document.querySelector('#strength');
const strengthLabel = document.querySelector('#strength-label');
const registerView = document.querySelector('#register-view');
const doneView = document.querySelector('#register-done');
const doneTitle = document.querySelector('#done-title');

const STRENGTH_LABELS = ['Weak', 'Fair', 'Good', 'Strong'];

let touched = {};
let submitted = false;

const readValues = () => ({
  name: inputs.name.value,
  email: inputs.email.value.trim(),
  password: inputs.password.value,
  confirm: inputs.confirm.value,
});

const findErrors = (values) => ({
  name: nameError(values.name),
  email: emailError(values.email) || (isRegistered(values.email) ? 'An account with this email already exists' : ''),
  password: passwordError(values.password, 8),
  confirm: confirmError(values.password, values.confirm),
});

const showField = (key, error) => {
  const field = inputs[key].closest('.field');
  const showError = error !== '' && (touched[key] || submitted);
  // email and confirm turn valid while typing, the others only after leaving the field
  const valid = error === '' && (touched[key] || submitted || key === 'email' || key === 'confirm');

  field.classList.toggle('is-error', showError);
  field.classList.toggle('is-ok', valid);
  inputs[key].setAttribute('aria-invalid', showError);

  const message = field.querySelector('.msg-error');
  message.hidden = !showError;
  message.querySelector('span').textContent = error;

  return { showError, valid };
};

const render = () => {
  const values = readValues();
  const errors = findErrors(values);
  const states = {};

  Object.keys(inputs).forEach((key) => {
    states[key] = showField(key, errors[key]);
  });

  document.querySelector('#email-ok').hidden = !states.email.valid;
  document.querySelector('#email-hint').hidden = states.email.showError || states.email.valid;
  document.querySelector('#confirm-ok').hidden = !states.confirm.valid;

  const score = passwordStrength(values.password);
  strength.hidden = values.password === '';
  strength.dataset.score = score;
  strengthLabel.textContent = STRENGTH_LABELS[score - 1] || '';

  return errors;
};

const showDone = () => {
  registerView.hidden = true;
  doneView.hidden = false;
  doneTitle.focus();
};

const setLoading = (loading) => {
  submitButton.disabled = loading;
  spinner.hidden = !loading;
  submitLabel.textContent = loading ? 'Creating your account…' : 'Register';
};

Object.values(inputs).forEach((input) => {
  input.addEventListener('input', render);
  input.addEventListener('blur', () => {
    touched[input.name] = true;
    render();
  });
});

document.querySelectorAll('.eye-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const input = button.previousElementSibling;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    button.querySelector('i').className = show ? 'icon-eye-off' : 'icon-eye';
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  submitted = true;
  const errors = render();
  const firstInvalid = Object.keys(errors).find((key) => errors[key] !== '');
  if (firstInvalid) {
    inputs[firstInvalid].focus();
    return;
  }

  const values = readValues();
  setLoading(true);

  setTimeout(() => {
    saveAccount({
      id: Date.now(),
      name: values.name.trim(),
      email: values.email.toLowerCase(),
      password: values.password,
      joinedAt: Date.now(),
    });
    spinner.hidden = true;
    submitLabel.textContent = 'Account created';
    document.querySelector('#register-success').hidden = false;

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
  }, 1200);
});

document.querySelector('#google-btn').addEventListener('click', () => {
  startSession(DEMO_USER, false);
  showDone();
});

document.querySelector('#done-reset').addEventListener('click', () => {
  endSession();
  form.reset();
  touched = {};
  submitted = false;
  setLoading(false);
  render();
  doneView.hidden = true;
  registerView.hidden = false;
});

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

render();

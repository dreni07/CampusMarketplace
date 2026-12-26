const $form = $('#login-form');
const $email = $('#login-email');
const $password = $('#login-password');
const $eyeButton = $('.eye-btn');
const $submitButton = $('#login-submit');
const $googleButton = $('#google-btn');
const $loginView = $('#login-view');
const $doneView = $('#login-done');

let touched = {};
let accountError = { email: '', password: '' };

const showError = ($input, error) => {
  const visible = error !== '' && touched[$input.attr('name')] === true;
  const $field = $input.closest('.field');
  const $message = $field.find('.msg-error');

  $field.toggleClass('is-error', visible);
  $input.attr('aria-invalid', String(visible));
  $message.find('span').text(error);
  $message.prop('hidden', !visible);
};

const render = () => {
  const errors = {
    email: emailError($email.val().trim()) || accountError.email,
    password: passwordError($password.val()) || accountError.password
  };

  showError($email, errors.email);
  showError($password, errors.password);

  $email.closest('.field').toggleClass('is-ok', errors.email === '');
  $('#email-ok').prop('hidden', errors.email !== '');

  return errors;
};

const showPassword = (show) => {
  $password.attr('type', show ? 'text' : 'password');
  $eyeButton.attr('aria-label', show ? 'Hide password' : 'Show password');
  $eyeButton.find('i').attr('class', show ? 'icon-eye-off' : 'icon-eye');
};

const setLoading = (loading) => {
  $submitButton.prop('disabled', loading);
  $googleButton.prop('disabled', loading);
  $submitButton.find('.spinner').prop('hidden', !loading);
  $('#submit-label').text(loading ? 'Logging in…' : 'Log in');
};

const logIn = (account) => {
  startSession(account, $('#login-remember').prop('checked'));
  $('.done-text').text(`Welcome back, ${account.name.split(' ')[0]}. Taking you to your dashboard…`);
  $loginView.prop('hidden', true);
  $doneView.prop('hidden', false);
  $('#done-title').trigger('focus');

  setTimeout(() => {
    window.location.href = 'dashboard/index.html';
  }, 1500);
};

$('.input').on('input', () => {
  accountError = { email: '', password: '' };
  render();
});

$('.input').on('blur', function () {
  touched[$(this).attr('name')] = true;
  render();
});

$eyeButton.on('click', () => showPassword($password.attr('type') === 'password'));

$form.on('submit', (event) => {
  event.preventDefault();
  if ($submitButton.prop('disabled')) return;

  touched = { email: true, password: true };
  const errors = render();

  if (errors.email) {
    $email.trigger('focus');
    return;
  }
  if (errors.password) {
    $password.trigger('focus');
    return;
  }

  setLoading(true);

  setTimeout(() => {
    setLoading(false);
    const account = findAccount($email.val().trim());

    if (!account) {
      accountError = { email: 'No account with this email. Register first.', password: '' };
    } else if (account.password !== $password.val()) {
      accountError = { email: '', password: 'Wrong password. Try again.' };
    } else {
      logIn(account);
      return;
    }

    render();
    (accountError.email ? $email : $password).trigger('focus');
  }, 1200);
});

$googleButton.on('click', () => logIn(findAccountById(DEMO_USER.id)));

$('#copyright-year').text(new Date().getFullYear());

render();

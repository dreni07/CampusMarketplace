const $form = $('#login-form');
const $email = $('#login-email');
const $password = $('#login-password');
const $eyeButton = $('.eye-btn');
const $submitButton = $('#login-submit');
const $googleButton = $('#google-btn');
const $loginView = $('#login-view');
const $doneView = $('#login-done');

let touched = {};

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
    email: emailError($email.val().trim()),
    password: passwordError($password.val())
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

const showDone = () => {
  $loginView.prop('hidden', true);
  $doneView.prop('hidden', false);
  $('#done-title').trigger('focus');
};

$('.input').on('input', render);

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

  const session = {
    email: $email.val().trim().toLowerCase(),
    remember: $('#login-remember').prop('checked'),
    loggedInAt: Date.now()
  };
  setLoading(true);

  setTimeout(() => {
    startSession(session);
    setLoading(false);
    showDone();
  }, 1200);
});

$googleButton.on('click', () => {
  startSession({ google: true, remember: $('#login-remember').prop('checked'), loggedInAt: Date.now() });
  showDone();
});

$('#done-reset').on('click', () => {
  endSession();
  $form.trigger('reset');
  touched = {};
  showPassword(false);
  render();
  $doneView.prop('hidden', true);
  $loginView.prop('hidden', false);
  $email.trigger('focus');
});

$('#copyright-year').text(new Date().getFullYear());

render();

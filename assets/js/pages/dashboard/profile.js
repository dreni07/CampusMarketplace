const NOTIFICATION_DEFAULTS = { swapOffers: true, priceDrops: true, weeklyDigest: false };

let notificationSettings = loadUserData('notificationSettings', NOTIFICATION_DEFAULTS);
let meetingSpots = loadUserData('meetingSpots');

const reviews = loadUserData('reviews');
const soldListings = loadUserData('myListings').filter((item) => item.status === 'Sold');
const doneSwaps = loadUserData('swapOffers').filter((offer) => offer.status === 'Accepted' || offer.status === 'Completed');
const rating = reviews.reduce((total, review) => total + review.stars, 0) / reviews.length;
const reviewCount = reviews.length === 1 ? '1 review' : `${reviews.length} reviews`;

const switchButtons = document.querySelectorAll('.switch-btn');
const spotChips = document.querySelectorAll('.spot-chip');
const reviewList = document.querySelector('.review-list');
const reviewTemplate = document.querySelector('#review-row');

const showProfileDetails = () => {
  document.querySelector('#profile-initials').textContent = initialsOf(currentUser.name);
  document.querySelector('#profile-name').textContent = currentUser.name;
  document.querySelector('#profile-faculty').textContent = currentUser.faculty || 'Faculty not set';
  document.querySelector('#profile-year').textContent = currentUser.year || 'Year of study not set';
  document.querySelector('#profile-email').textContent = currentUser.email;
};

showProfileDetails();

document.querySelector('#figure-rating').textContent = reviews.length > 0 ? rating.toFixed(1) : 'New';
document.querySelector('.figure-star').hidden = reviews.length === 0;
document.querySelector('#figure-reviews').textContent = reviewCount;
document.querySelector('#figure-sold').textContent = (currentUser.pastSales || []).length + soldListings.length;
document.querySelector('#figure-swaps').textContent = doneSwaps.length;
document.querySelector('#figure-member').textContent = new Date(currentUser.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

document.querySelector('#reviews-note').textContent = reviewCount;
document.querySelector('.review-empty').hidden = reviews.length > 0;

reviews.forEach((review) => {
  const row = reviewTemplate.content.cloneNode(true);
  const stars = row.querySelector('.review-stars');

  row.querySelector('.review-avatar').textContent = review.initials;
  row.querySelector('.review-name').textContent = review.name;
  row.querySelector('.review-time').textContent = review.when;
  row.querySelector('.review-text').textContent = review.text;

  stars.textContent = '★'.repeat(review.stars) + '☆'.repeat(5 - review.stars);
  stars.setAttribute('role', 'img');
  stars.setAttribute('aria-label', `${review.stars} out of 5 stars`);

  reviewList.append(row);
});

switchButtons.forEach((button) => {
  const setting = button.dataset.setting;
  button.setAttribute('aria-checked', String(notificationSettings[setting]));

  button.addEventListener('click', () => {
    const turnedOn = button.getAttribute('aria-checked') !== 'true';
    button.setAttribute('aria-checked', String(turnedOn));

    notificationSettings = { ...notificationSettings, [setting]: turnedOn };
    saveUserData('notificationSettings', notificationSettings);
  });
});

spotChips.forEach((chip) => {
  chip.setAttribute('aria-pressed', String(meetingSpots.includes(chip.value)));

  chip.addEventListener('click', () => {
    const chosen = chip.getAttribute('aria-pressed') !== 'true';
    chip.setAttribute('aria-pressed', String(chosen));

    meetingSpots = chosen
      ? [...meetingSpots, chip.value]
      : meetingSpots.filter((spot) => spot !== chip.value);
    saveUserData('meetingSpots', meetingSpots);
  });
});

const editButton = document.querySelector('.edit-profile');
const editModal = document.querySelector('.profile-modal');
const editForm = editModal.querySelector('.profile-form');
const editInitials = document.querySelector('#edit-initials');
const editInputs = {
  name: editForm.elements.name,
  email: editForm.elements.email,
  faculty: editForm.elements.faculty,
  year: editForm.elements.year,
};

const readEditValues = () => ({
  name: editInputs.name.value.trim(),
  email: editInputs.email.value.trim().toLowerCase(),
  faculty: editInputs.faculty.value,
  year: editInputs.year.value,
});

const findEditErrors = (values) => {
  const owner = findAccount(values.email);
  const takenEmail = owner !== undefined && owner.id !== currentUser.id;

  return {
    name: nameError(values.name),
    email: emailError(values.email) || (takenEmail ? 'Another account already uses this email' : ''),
    faculty: values.faculty ? '' : 'Choose your faculty',
    year: values.year ? '' : 'Choose your year',
  };
};

const showEditError = (input, message) => {
  const field = input.closest('.field');
  const error = field.querySelector('.msg-error');

  field.classList.toggle('is-error', message !== '');
  input.setAttribute('aria-invalid', String(message !== ''));
  error.querySelector('span').textContent = message;
  error.hidden = message === '';
};

const showEditInitials = () => {
  const name = editInputs.name.value.trim();
  editInitials.textContent = nameError(name) ? initialsOf(currentUser.name) : initialsOf(name);
};

const openEditor = () => {
  editInputs.name.value = currentUser.name;
  editInputs.email.value = currentUser.email;
  editInputs.faculty.value = currentUser.faculty || '';
  editInputs.year.value = currentUser.year || '';

  Object.values(editInputs).forEach((input) => showEditError(input, ''));
  showEditInitials();
  editModal.showModal();
  editInputs.name.focus();
};

editButton.addEventListener('click', openEditor);
editModal.querySelector('.edit-close').addEventListener('click', () => editModal.close());
editModal.querySelector('.edit-cancel').addEventListener('click', () => editModal.close());
editModal.addEventListener('close', () => editButton.focus());

editModal.addEventListener('click', (event) => {
  if (event.target === editModal) editModal.close();
});

editInputs.name.addEventListener('input', showEditInitials);

Object.values(editInputs).forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') showEditError(input, findEditErrors(readEditValues())[input.name]);
  });
});

editForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const values = readEditValues();
  const errors = findEditErrors(values);
  Object.keys(editInputs).forEach((key) => showEditError(editInputs[key], errors[key]));

  const firstInvalid = Object.keys(errors).find((key) => errors[key] !== '');
  if (firstInvalid) {
    editInputs[firstInvalid].focus();
    return;
  }

  Object.assign(currentUser, values);
  updateAccount(currentUser);
  showProfileDetails();
  showUserInShell();
  editModal.close();
  showToast('Your profile is updated');
});

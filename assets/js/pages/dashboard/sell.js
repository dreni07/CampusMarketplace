const CATEGORY_ICONS = {
  Books: 'book-open',
  Notes: 'notebook-text',
  Electronics: 'laptop',
  Furniture: 'armchair',
  'Dorm essentials': 'lamp-desk',
  Clothing: 'shirt',
  Sports: 'bike',
};

const form = document.querySelector('.sell-form');
const titleInput = document.querySelector('#sell-title');
const priceInput = document.querySelector('#sell-price');
const photoInput = document.querySelector('#sell-photos');
const photoSlots = document.querySelectorAll('.photo-slot img');
const choiceGroups = document.querySelectorAll('[data-choice]');
const swapSwitch = document.querySelector('.swap-row .switch-btn');
const preview = document.querySelector('.sell-preview');
const previewPhoto = preview.querySelector('.listing-photo');
const previewIcon = preview.querySelector('.listing-no-photo');
const startChoices = [...form.querySelectorAll('[aria-pressed="true"]')];

const chosen = (name) => form.querySelector(`[data-choice="${name}"] [aria-pressed="true"]`).value;
const isSwapOn = () => swapSwitch.getAttribute('aria-checked') === 'true';

const setPreviewText = (selector, text) => {
  preview.querySelector(selector).textContent = text;
};

const updatePreview = () => {
  const price = priceInput.value.trim();

  setPreviewText('.listing-cat', chosen('cat'));
  setPreviewText('.listing-title', titleInput.value.trim() || 'Your item title');
  setPreviewText('.badge-cond', chosen('cond'));
  setPreviewText('.listing-price', priceError(price) ? '€ —' : formatPrice(Number(price)));
  setPreviewText('.listing-where', chosen('where'));
  preview.querySelector('.badge-swap').hidden = !isSwapOn();
  previewIcon.className = `icon-${CATEGORY_ICONS[chosen('cat')]} listing-no-photo`;
};

const showError = (input, message) => {
  const field = input.closest('.field');
  const error = field.querySelector('.msg-error');

  field.classList.toggle('is-error', message !== '');
  input.setAttribute('aria-invalid', String(message !== ''));
  error.querySelector('span').textContent = message;
  error.hidden = message === '';
};

const errorFor = (input) => (input === titleInput ? listingTitleError : priceError)(input.value.trim());

const choose = (group, button) => {
  group.querySelectorAll('button').forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
};

const showPhotos = (urls) => {
  photoSlots.forEach((img, index) => {
    img.hidden = !urls[index];
    if (urls[index]) img.src = urls[index];
  });
  previewPhoto.hidden = urls.length === 0;
  previewIcon.hidden = urls.length > 0;
  if (urls.length) previewPhoto.src = urls[0];
};

const clearForm = () => {
  form.reset();
  choiceGroups.forEach((group) => choose(group, startChoices.find((option) => group.contains(option))));
  swapSwitch.setAttribute('aria-checked', 'true');
  showError(titleInput, '');
  showError(priceInput, '');
  showPhotos([]);
  updatePreview();
};

[titleInput, priceInput].forEach((input) => {
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') showError(input, errorFor(input));
    updatePreview();
  });
});

choiceGroups.forEach((group) => {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    choose(group, button);
    updatePreview();
  });
});

swapSwitch.addEventListener('click', () => {
  swapSwitch.setAttribute('aria-checked', String(!isSwapOn()));
  updatePreview();
});

// photos are only shown, never saved: big images would fill the browser's storage
photoInput.addEventListener('change', () => {
  showPhotos([...photoInput.files].slice(0, 3).map((file) => URL.createObjectURL(file)));
});

document.querySelector('.sell-clear').addEventListener('click', () => {
  clearForm();
  titleInput.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const title = titleInput.value.trim();
  const price = priceInput.value.trim();
  const titleMessage = listingTitleError(title);
  const priceMessage = priceError(price);

  showError(titleInput, titleMessage);
  showError(priceInput, priceMessage);
  if (titleMessage || priceMessage) {
    (titleMessage ? titleInput : priceInput).focus();
    return;
  }

  const myListings = loadFromStorage('myListings');
  myListings.unshift({
    id: Date.now(),
    title,
    price: Number(price),
    cond: chosen('cond'),
    cat: chosen('cat'),
    icon: CATEGORY_ICONS[chosen('cat')],
    status: 'Active',
    views: 0,
    saves: 0,
    posted: Date.now(),
  });
  saveToStorage('myListings', myListings);
  saveToStorage('toastAfterLoad', 'Your listing is live on CampusSwap');

  clearForm();
  window.location.href = 'my-listings.html';
});

updatePreview();

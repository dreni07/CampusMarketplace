const LISTINGS_KEY = 'campusswap_listings';
const FLASH_KEY = 'campusswap_flash';

const form = document.getElementById('sell-form');
const titleInput = document.getElementById('item-title');
const titleError = document.getElementById('title-error');
const priceInput = document.getElementById('item-price');
const priceError = document.getElementById('price-error');
const descriptionInput = document.getElementById('item-description');

const categoryGroup = document.getElementById('category-group');
const conditionGroup = document.getElementById('condition-group');
const spotGroup = document.getElementById('spot-group');
const swapSwitch = document.getElementById('swap-switch');
const clearBtn = document.getElementById('clear-btn');

const addPhotoBtn = document.getElementById('add-photo-btn');
const photoInput = document.getElementById('photo-input');
const photoSlots = Array.from(document.querySelectorAll('.photo-slot'));

const previewThumb = document.getElementById('preview-thumb');
const defaultThumbHTML = previewThumb.innerHTML;
const previewCategory = document.getElementById('preview-category');
const previewTitle = document.getElementById('preview-title');
const previewCondition = document.getElementById('preview-condition');
const previewSwap = document.getElementById('preview-swap');
const previewPrice = document.getElementById('preview-price');
const previewSpot = document.getElementById('preview-spot');
const toastEl = document.getElementById('sell-toast');

const state = {
  category: 'Books',
  condition: 'Good',
  meetingSpot: 'Main library',
  openToSwaps: true,
  photos: [],
};

function setFieldError(input, errorEl, message) {
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    input.classList.add('is-invalid');
    errorEl.textContent = message;
    errorEl.hidden = false;
  } else {
    input.setAttribute('aria-invalid', 'false');
    input.classList.remove('is-invalid');
    errorEl.textContent = '';
    errorEl.hidden = true;
  }
}

function selectOption(groupEl, selector, targetBtn) {
  const buttons = groupEl.querySelectorAll(selector);
  buttons.forEach((btn) => {
    const active = btn === targetBtn;
    btn.classList.toggle('is-selected', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderPhotos() {
  photoSlots.forEach((slot, index) => {
    slot.innerHTML = '';
    if (state.photos[index]) {
      const img = document.createElement('img');
      img.src = state.photos[index];
      img.alt = `Uploaded photo ${index + 1}`;
      slot.appendChild(img);
    }
  });

  if (state.photos.length > 0) {
    previewThumb.innerHTML = '';
    const img = document.createElement('img');
    img.src = state.photos[0];
    img.alt = 'Listing preview photo';
    previewThumb.appendChild(img);
  } else {
    previewThumb.innerHTML = defaultThumbHTML;
  }
}

function updatePreview() {
  const titleVal = titleInput.value.trim();
  const priceRaw = priceInput.value.trim();

  previewCategory.textContent = state.category;
  previewCondition.textContent = state.condition;
  previewSpot.textContent = state.meetingSpot;
  previewSwap.hidden = !state.openToSwaps;
  previewTitle.textContent = titleVal || 'Your item title';

  if (priceRaw !== '' && !Number.isNaN(Number(priceRaw)) && Number(priceRaw) >= 0) {
    const numericPrice = Number(priceRaw);
    previewPrice.textContent = numericPrice === 0 ? '€0 · Free' : `€${numericPrice}`;
  } else {
    previewPrice.textContent = '€ —';
  }
}

function validateForm() {
  let valid = true;
  const titleVal = titleInput.value.trim();
  const priceRaw = priceInput.value.trim();
  const priceNum = Number(priceRaw);

  if (!titleVal) {
    setFieldError(titleInput, titleError, 'Add a short title so students can find it');
    valid = false;
  } else {
    setFieldError(titleInput, titleError, '');
  }

  if (priceRaw === '' || Number.isNaN(priceNum) || priceNum < 0) {
    setFieldError(priceInput, priceError, 'Set a price (0 for free)');
    valid = false;
  } else {
    setFieldError(priceInput, priceError, '');
  }

  if (!valid) {
    if (!titleVal) {
      titleInput.focus();
    } else {
      priceInput.focus();
    }
  }

  return valid;
}

function getStoredListings() {
  try {
    const raw = localStorage.getItem(LISTINGS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function clearForm() {
  form.reset();
  setFieldError(titleInput, titleError, '');
  setFieldError(priceInput, priceError, '');

  state.category = 'Books';
  state.condition = 'Good';
  state.meetingSpot = 'Main library';
  state.openToSwaps = true;
  state.photos = [];

  selectOption(categoryGroup, '.chip', categoryGroup.querySelector('[data-value="Books"]'));
  selectOption(conditionGroup, '.segment-btn', conditionGroup.querySelector('[data-value="Good"]'));
  selectOption(spotGroup, '.chip', spotGroup.querySelector('[data-value="Main library"]'));
  swapSwitch.setAttribute('aria-checked', 'true');

  renderPhotos();
  updatePreview();
}

categoryGroup.addEventListener('click', (event) => {
  const btn = event.target.closest('.chip');
  if (!btn) return;
  state.category = btn.dataset.value;
  selectOption(categoryGroup, '.chip', btn);
  updatePreview();
});

conditionGroup.addEventListener('click', (event) => {
  const btn = event.target.closest('.segment-btn');
  if (!btn) return;
  state.condition = btn.dataset.value;
  selectOption(conditionGroup, '.segment-btn', btn);
  updatePreview();
});

spotGroup.addEventListener('click', (event) => {
  const btn = event.target.closest('.chip');
  if (!btn) return;
  state.meetingSpot = btn.dataset.value;
  selectOption(spotGroup, '.chip', btn);
  updatePreview();
});

swapSwitch.addEventListener('click', () => {
  state.openToSwaps = !state.openToSwaps;
  swapSwitch.setAttribute('aria-checked', String(state.openToSwaps));
  updatePreview();
});

titleInput.addEventListener('input', () => {
  if (titleInput.getAttribute('aria-invalid') === 'true' && titleInput.value.trim()) {
    setFieldError(titleInput, titleError, '');
  }
  updatePreview();
});

priceInput.addEventListener('input', () => {
  const val = priceInput.value.trim();
  if (priceInput.getAttribute('aria-invalid') === 'true' && val !== '' && !Number.isNaN(Number(val)) && Number(val) >= 0) {
    setFieldError(priceInput, priceError, '');
  }
  updatePreview();
});

addPhotoBtn.addEventListener('click', () => {
  photoInput.click();
});

photoInput.addEventListener('change', () => {
  const files = Array.from(photoInput.files || []).slice(0, 3);
  state.photos = [];
  files.forEach((file) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (state.photos.length < 3) {
        state.photos.push(reader.result);
        renderPhotos();
      }
    };
    reader.readAsDataURL(file);
  });
  photoInput.value = '';
});

clearBtn.addEventListener('click', () => {
  clearForm();
  titleInput.focus();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!validateForm()) return;

  const newListing = {
    id: Date.now(),
    title: titleInput.value.trim(),
    category: state.category,
    condition: state.condition,
    price: Number(priceInput.value.trim()),
    meetingSpot: state.meetingSpot,
    description: descriptionInput.value.trim(),
    openToSwaps: state.openToSwaps,
    photos: state.photos,
    status: 'Active',
    views: 0,
    createdAt: new Date().toISOString(),
  };

  const listings = getStoredListings();
  listings.unshift(newListing);
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
  localStorage.setItem(FLASH_KEY, 'Your listing is live on CampusSwap');

  clearForm();

  toastEl.textContent = 'Your listing is live on CampusSwap';
  toastEl.hidden = false;

  setTimeout(() => {
    window.location.href = 'listings.html';
  }, 900);
});

updatePreview();
const modal = document.querySelector('.modal');
const modalImg = modal.querySelector('.modal-img');
const modalNoPhoto = modal.querySelector('.modal-no-photo');
const modalButtons = modal.querySelector('.modal-info > .modal-actions');
const closeButton = modal.querySelector('.modal-close');
const offerButton = modal.querySelector('.modal-offer-btn');
const heartButton = modal.querySelector('.modal-heart');
const offerForm = modal.querySelector('.modal-offer');
const offerList = modal.querySelector('.offer-list');
const offerNone = modal.querySelector('.offer-none');
const cashInput = modal.querySelector('#offer-cash');
const backButton = modal.querySelector('.offer-back');
const sendButton = modal.querySelector('.offer-send');
const offerOptionTemplate = document.querySelector('#offer-option');

let currentListing = null;
let openedFrom = null;

const showButtons = () => {
  modalButtons.hidden = false;
  offerForm.hidden = true;
};

const openModal = (id, card) => {
  const listing = loadFromStorage('listings').find((item) => item.id === id);
  currentListing = listing;
  openedFrom = card;

  modalImg.hidden = !listing.image;
  modalNoPhoto.hidden = !modalImg.hidden;
  if (listing.image) {
    modalImg.src = `../${LISTING_PHOTO_DIR}${listing.image}`;
    modalImg.alt = listing.alt;
  }

  setText(modal, '.modal-meta', `${listing.cat} · ${timeAgo(listing.posted)} · ${listing.views} views`);
  setText(modal, '.modal-title', listing.title);
  setText(modal, '.modal-price', formatPrice(listing.price));
  setText(modal, '.modal-cond', listing.cond);
  setText(modal, '.modal-desc', listing.description);
  setText(modal, '.modal-initials', listing.sellerInitials);
  setText(modal, '.modal-seller-name', listing.seller);
  setText(modal, '.modal-seller-sub', `${listing.faculty} · ★ ${listing.rating}`);
  setText(modal, '.modal-where-text', listing.where);

  modal.querySelector('.modal-swap-tag').hidden = !listing.swap;
  offerButton.hidden = !listing.swap || listing.sold;
  heartButton.setAttribute('aria-pressed', String(loadUserData('saved').includes(id)));

  showButtons();
  modal.showModal();
  closeButton.focus();
};

const returnFocus = () => {
  const card = openedFrom?.isConnected ? openedFrom : document.querySelector(`[data-listing-id="${currentListing.id}"]`);
  card?.focus();
};

const makeOfferOption = (item, index) => {
  const option = offerOptionTemplate.content.firstElementChild.cloneNode(true);
  const radio = option.querySelector('input');

  radio.value = item.id;
  radio.checked = index === 0;
  option.querySelector('.offer-option-title').textContent = item.title;
  option.querySelector('.offer-option-price').textContent = formatPrice(item.price);
  return option;
};

const showOfferForm = () => {
  const myItems = loadUserData('myListings').filter((item) => item.status !== 'Sold');
  const nothingToOffer = myItems.length === 0;

  offerList.replaceChildren(...myItems.map(makeOfferOption));
  offerNone.hidden = !nothingToOffer;
  cashInput.value = '';
  cashInput.closest('.field').hidden = nothingToOffer;
  sendButton.hidden = nothingToOffer;
  modalButtons.hidden = true;
  offerForm.hidden = false;

  (nothingToOffer ? backButton : offerList.querySelector('input')).focus();
};

const sendOffer = (event) => {
  event.preventDefault();

  const chosenId = Number(offerForm.querySelector('input[name="my-item"]:checked').value);
  const myItem = loadUserData('myListings').find((item) => item.id === chosenId);
  const cash = Number(cashInput.value);

  const offer = {
    id: Date.now(),
    direction: 'sent',
    from: currentListing.seller,
    initials: currentListing.sellerInitials,
    theirItem: currentListing.title,
    theirIcon: 'package',
    cash: cash > 0 ? `+ €${cash} from you` : '',
    yourItem: myItem.title,
    yourIcon: myItem.icon,
    status: 'Waiting',
    when: 'Just now',
    note: ''
  };

  saveUserData('swapOffers', [offer, ...loadUserData('swapOffers')]);
  saveToStorage('toastAfterLoad', `Swap offer sent to ${currentListing.seller}`);
  window.location.href = 'swaps.html?tab=sent';
};

const toggleSaved = () => {
  const saved = loadUserData('saved');
  const isSaved = !saved.includes(currentListing.id);
  const pressed = String(isSaved);

  saveUserData('saved', isSaved ? [...saved, currentListing.id] : saved.filter((id) => id !== currentListing.id));
  heartButton.setAttribute('aria-pressed', pressed);
  openedFrom?.closest('.listing')?.querySelector('.fav')?.setAttribute('aria-pressed', pressed);
  document.dispatchEvent(new Event('savedchange'));
};

document.addEventListener('click', (event) => {
  const card = event.target.closest('[data-listing-id]');
  if (!card) return;

  event.preventDefault(); // cards can be links, and the popup opens instead of leaving the page
  openModal(Number(card.dataset.listingId), card);
});

modal.addEventListener('click', (event) => {
  if (event.target === modal) modal.close(); // a click on the backdrop lands on the dialog itself
});

modal.addEventListener('close', returnFocus);
closeButton.addEventListener('click', () => modal.close());
offerButton.addEventListener('click', showOfferForm);
backButton.addEventListener('click', () => {
  showButtons();
  offerButton.focus();
});
heartButton.addEventListener('click', toggleSaved);
offerForm.addEventListener('submit', sendOffer);

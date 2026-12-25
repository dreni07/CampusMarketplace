const modal = document.querySelector('.modal');
const modalImg = document.querySelector('.modal-img');
const modalNoPhoto = document.querySelector('.modal-no-photo');
const modalMeta = document.querySelector('.modal-meta');
const modalTitle = document.querySelector('.modal-title');
const modalPrice = document.querySelector('.modal-price');
const modalCond = document.querySelector('.modal-cond');
const modalSwapTag = document.querySelector('.modal-swap-tag');
const modalDesc = document.querySelector('.modal-desc');
const modalInitials = document.querySelector('.modal-initials');
const modalSellerName = document.querySelector('.modal-seller-name');
const modalSellerSub = document.querySelector('.modal-seller-sub');
const modalWhere = document.querySelector('.modal-where-text');
const modalButtons = document.querySelector('.modal-info > .modal-actions');
const offerButton = document.querySelector('.modal-offer-btn');
const heartButton = document.querySelector('.modal-heart');
const closeButton = document.querySelector('.modal-close');
const offerForm = document.querySelector('.modal-offer');
const offerList = document.querySelector('.offer-list');
const cashInput = document.querySelector('#offer-cash');
const backButton = document.querySelector('.offer-back');
const sendButton = document.querySelector('.offer-send');

let currentListing = null;
let openedFrom = null;

const openModal = (id, card) => {
  const listings = loadFromStorage('listings');
  currentListing = listings.find((item) => item.id === id);
  openedFrom = card;

  if (currentListing.image) {
    modalImg.src = '../' + LISTING_PHOTO_DIR + currentListing.image;
    modalImg.alt = currentListing.alt;
    modalImg.hidden = false;
    modalNoPhoto.hidden = true;
  } else {
    modalImg.hidden = true;
    modalNoPhoto.hidden = false;
  }

  modalMeta.textContent = `${currentListing.cat} · ${timeAgo(currentListing.posted)} · ${currentListing.views} views`;
  modalTitle.textContent = currentListing.title;
  modalPrice.textContent = formatPrice(currentListing.price);
  modalCond.textContent = currentListing.cond;
  modalDesc.textContent = currentListing.description;
  modalInitials.textContent = currentListing.sellerInitials;
  modalSellerName.textContent = currentListing.seller;
  modalSellerSub.textContent = `${currentListing.faculty} · ★ ${currentListing.rating}`;
  modalWhere.textContent = currentListing.where;

  const canSwap = currentListing.swap && !currentListing.sold;
  modalSwapTag.hidden = !currentListing.swap;
  offerButton.hidden = !canSwap;

  const saved = loadFromStorage('saved') || [];
  heartButton.setAttribute('aria-pressed', String(saved.includes(currentListing.id)));

  showButtons();

  modal.showModal();
  closeButton.focus();
};

const closeModal = () => {
  modal.close();
  const card = openedFrom && openedFrom.isConnected ? openedFrom : document.querySelector(`[data-listing-id="${currentListing.id}"]`);
  if (card) card.focus();
};

const showButtons = () => {
  modalButtons.hidden = false;
  offerForm.hidden = true;
};

const showOfferForm = () => {
  const myListings = loadFromStorage('myListings');
  const myItems = myListings.filter((item) => item.status !== 'Sold');

  offerList.innerHTML = '';
  myItems.forEach((item, index) => {
    offerList.innerHTML += `
      <label class="offer-option">
        <input type="radio" name="my-item" value="${item.id}" ${index === 0 ? 'checked' : ''}>
        <span class="offer-option-title">${item.title}</span>
        <span class="offer-option-price">${formatPrice(item.price)}</span>
      </label>`;
  });

  const nothingToOffer = myItems.length === 0;
  if (nothingToOffer) {
    offerList.innerHTML = '<p class="offer-none">All your items are sold, so there is nothing to offer yet. Post an item first.</p>';
  }

  cashInput.value = '';
  cashInput.closest('.field').hidden = nothingToOffer;
  sendButton.hidden = nothingToOffer;
  modalButtons.hidden = true;
  offerForm.hidden = false;

  if (nothingToOffer) {
    backButton.focus();
  } else {
    offerList.querySelector('input').focus();
  }
};

const sendOffer = (event) => {
  event.preventDefault();

  const chosenId = Number(offerForm.querySelector('input[name="my-item"]:checked').value);
  const myItem = loadFromStorage('myListings').find((item) => item.id === chosenId);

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

  const offers = loadFromStorage('swapOffers');
  offers.unshift(offer);
  saveToStorage('swapOffers', offers);

  saveToStorage('toastAfterLoad', `Swap offer sent to ${currentListing.seller}`);

  modal.close();
  window.location.href = 'swaps.html?tab=sent';
};

const toggleSaved = () => {
  let saved = loadFromStorage('saved') || [];

  if (saved.includes(currentListing.id)) {
    saved = saved.filter((id) => id !== currentListing.id);
    heartButton.setAttribute('aria-pressed', 'false');
  } else {
    saved.push(currentListing.id);
    heartButton.setAttribute('aria-pressed', 'true');
  }

  saveToStorage('saved', saved);

  const cardHeart = openedFrom ? openedFrom.closest('.listing')?.querySelector('.fav') : null;
  if (cardHeart) {
    cardHeart.setAttribute('aria-pressed', heartButton.getAttribute('aria-pressed'));
  }

  document.dispatchEvent(new Event('savedchange'));
};

if (modal) {
  document.addEventListener('click', (event) => {
    const card = event.target.closest('[data-listing-id]');
    if (!card) return;

    event.preventDefault();
    openModal(Number(card.dataset.listingId), card);
  });

  closeButton.addEventListener('click', closeModal);
  offerButton.addEventListener('click', showOfferForm);
  backButton.addEventListener('click', () => {
    showButtons();
    offerButton.focus();
  });
  heartButton.addEventListener('click', toggleSaved);
  offerForm.addEventListener('submit', sendOffer);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
    }
  });
}

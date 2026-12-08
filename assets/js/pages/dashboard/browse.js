const CATEGORIES = ['All', 'Books', 'Notes', 'Electronics', 'Furniture', 'Dorm essentials', 'Clothing', 'Sports'];

const PRICES = [
  { label: 'Any', max: 0 },
  { label: 'Under €10', max: 10 },
  { label: 'Under €25', max: 25 },
  { label: 'Under €50', max: 50 }
];

const SORTS = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price ↑', value: 'low' },
  { label: 'Price ↓', value: 'high' }
];

const marketListings = loadFromStorage('listings').filter((item) => !item.sold);

const searchInput = document.querySelector('#market-search');
const topSearchInput = document.querySelector('#top-search');
const sortList = document.querySelector('.sort');
const categoryList = document.querySelector('.category-chips');
const priceList = document.querySelector('.price-chips');
const swapSwitch = document.querySelector('.switch-btn');
const resultNumber = document.querySelector('#result-number');
const marketGrid = document.querySelector('.market-grid');
const marketTemplate = document.querySelector('#market-card');
const emptyState = document.querySelector('.empty-state');

const searchFromTopBar = new URLSearchParams(window.location.search).get('q');

let searchText = searchFromTopBar || '';
let chosenSort = 'newest';
let chosenCategory = 'All';
let chosenMax = 0;
let swapsOnly = false;

searchInput.value = searchText;
topSearchInput.value = searchText;

const matchesSearch = (item) => {
  const text = searchText.trim().toLowerCase();
  return item.title.toLowerCase().includes(text)
    || item.cat.toLowerCase().includes(text)
    || item.seller.toLowerCase().includes(text);
};

const sortResults = (results) => {
  if (chosenSort === 'low') {
    results.sort((a, b) => a.price - b.price);
  } else if (chosenSort === 'high') {
    results.sort((a, b) => b.price - a.price);
  } else {
    results.sort((a, b) => b.posted - a.posted);
  }
};

const showResults = () => {
  const results = marketListings
    .filter(matchesSearch)
    .filter((item) => chosenCategory === 'All' || item.cat === chosenCategory)
    .filter((item) => chosenMax === 0 || item.price < chosenMax)
    .filter((item) => !swapsOnly || item.swap);

  sortResults(results);

  marketGrid.innerHTML = '';
  results.forEach((item) => {
    marketGrid.append(makeListingCard(marketTemplate, item));
  });

  resultNumber.textContent = results.length === 1 ? '1 item' : `${results.length} items`;
  marketGrid.hidden = results.length === 0;
  emptyState.hidden = results.length > 0;
};

const addChoiceButton = (list, className, label, isOn, onPick) => {
  const listItem = document.createElement('li');
  const button = document.createElement('button');

  button.type = 'button';
  button.className = className;
  button.textContent = label;
  button.setAttribute('aria-pressed', String(isOn));

  button.addEventListener('click', () => {
    list.querySelectorAll('button').forEach((other) => {
      other.setAttribute('aria-pressed', 'false');
    });
    button.setAttribute('aria-pressed', 'true');
    onPick();
    showResults();
  });

  listItem.append(button);
  list.append(listItem);
};

SORTS.forEach((sort) => {
  addChoiceButton(sortList, 'sort-btn', sort.label, sort.value === chosenSort, () => {
    chosenSort = sort.value;
  });
});

CATEGORIES.forEach((category) => {
  addChoiceButton(categoryList, 'chip', category, category === chosenCategory, () => {
    chosenCategory = category;
  });
});

PRICES.forEach((price) => {
  addChoiceButton(priceList, 'chip chip-sm', price.label, price.max === chosenMax, () => {
    chosenMax = price.max;
  });
});

searchInput.addEventListener('input', () => {
  searchText = searchInput.value;
  showResults();
});

document.querySelector('.market-search').addEventListener('submit', (event) => {
  event.preventDefault();
});

swapSwitch.addEventListener('click', () => {
  swapsOnly = !swapsOnly;
  swapSwitch.setAttribute('aria-checked', String(swapsOnly));
  showResults();
});

const pressFirstButton = (list) => {
  list.querySelectorAll('button').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === 0));
  });
};

document.querySelector('.clear-filters').addEventListener('click', () => {
  searchText = '';
  chosenCategory = 'All';
  chosenMax = 0;
  swapsOnly = false;

  searchInput.value = '';
  swapSwitch.setAttribute('aria-checked', 'false');
  pressFirstButton(categoryList);
  pressFirstButton(priceList);

  showResults();
  searchInput.focus();
});

showResults();

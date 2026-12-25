const toastRegion = document.querySelector('.toast-region');
const toastTemplate = document.querySelector('#toast-template');
let toastTimer;

const showToast = (text) => {
  clearTimeout(toastTimer);
  const toast = toastTemplate.content.cloneNode(true);
  toast.querySelector('.toast-text').textContent = text;
  toastRegion.replaceChildren(toast);
  toastTimer = setTimeout(() => toastRegion.replaceChildren(), 2800);
};

const messageAfterLoad = loadFromStorage('toastAfterLoad');

if (messageAfterLoad) {
  showToast(messageAfterLoad);
  removeFromStorage('toastAfterLoad');
}

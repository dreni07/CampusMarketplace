const currentUser = getCurrentUser();

if (!currentUser) {
  window.location.replace('../login.html');
}

const sidePanel = document.querySelector('#side');
const sideBackdrop = document.querySelector('.side-backdrop');
const drawerButton = document.querySelector('.menu-btn');
const drawerCloseButton = document.querySelector('.side-close');
const swapCount = document.querySelector('.nav-count');
const notifButton = document.querySelector('.notif-btn');
const notifDot = document.querySelector('.notif-dot');
const notifDrop = document.querySelector('#notif-drop');
const notifList = document.querySelector('.notif-list');
const activityTemplate = document.querySelector('#activity-row');
const markReadButton = document.querySelector('.notif-read');
const logoutLink = document.querySelector('.side-logout');
const activity = loadUserData('activity');

const showUserInShell = () => {
  const userInitials = initialsOf(currentUser.name);

  document.querySelectorAll('.side-user .avatar, .top-avatar .avatar').forEach((avatar) => {
    avatar.textContent = userInitials;
  });
  document.querySelector('.side-user-info strong').textContent = currentUser.name;
  document.querySelector('.side-user-info span').textContent = currentUser.faculty || 'Student';
  document.querySelector('.top-avatar').setAttribute('aria-label', `${userInitials}, your profile`);
};

showUserInShell();

const waitingOffers = loadUserData('swapOffers').filter((offer) => offer.direction === 'received' && offer.status === 'Pending');

if (waitingOffers.length > 0) {
  swapCount.textContent = waitingOffers.length;
  swapCount.hidden = false;
}

activity.forEach((item) => {
  const row = activityTemplate.content.cloneNode(true);
  row.querySelector('.notif-row').href = item.href;
  row.querySelector('.notif-icon i').className = `icon-${item.icon}`;
  row.querySelector('.notif-what').textContent = item.text;
  row.querySelector('.notif-time').textContent = item.time;
  notifList.append(row);
});

document.querySelector('.notif-empty').hidden = activity.length > 0;
notifDot.hidden = activity.length === 0 || loadUserData('notificationsRead', false);

const closeNotifications = () => {
  notifDrop.hidden = true;
  notifButton.setAttribute('aria-expanded', 'false');
};

notifButton.addEventListener('click', () => {
  const opening = notifDrop.hidden;
  notifDrop.hidden = !opening;
  notifButton.setAttribute('aria-expanded', String(opening));
});

markReadButton.addEventListener('click', () => {
  saveUserData('notificationsRead', true);
  notifDot.hidden = true;
  closeNotifications();
  notifButton.focus();
});

document.addEventListener('click', (event) => {
  if (!notifDrop.hidden && !event.target.closest('.notif')) closeNotifications();
});

const openDrawer = () => {
  sidePanel.classList.add('is-open');
  sideBackdrop.hidden = false;
  document.body.classList.add('drawer-open');
  drawerButton.setAttribute('aria-expanded', 'true');
  drawerCloseButton.focus();
};

const closeDrawer = () => {
  sidePanel.classList.remove('is-open');
  sideBackdrop.hidden = true;
  document.body.classList.remove('drawer-open');
  drawerButton.setAttribute('aria-expanded', 'false');
  drawerButton.focus();
};

drawerButton.addEventListener('click', openDrawer);
drawerCloseButton.addEventListener('click', closeDrawer);
sideBackdrop.addEventListener('click', closeDrawer);

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;

  if (!notifDrop.hidden) {
    closeNotifications();
    notifButton.focus();
  }

  if (sidePanel.classList.contains('is-open')) closeDrawer();
});

logoutLink.addEventListener('click', endSession);

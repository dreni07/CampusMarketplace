seedStorage('notificationSettings', STUDENT.notifications);
seedStorage('meetingSpots', STUDENT.meetingSpots);

let notificationSettings = loadFromStorage('notificationSettings');
let meetingSpots = loadFromStorage('meetingSpots');

const switchButtons = document.querySelectorAll('.switch-btn');
const spotChips = document.querySelectorAll('.spot-chip');
const reviewList = document.querySelector('.review-list');
const reviewTemplate = document.querySelector('#review-row');

const memberSince = new Date(`${STUDENT.memberSince}T00:00:00`);

document.querySelector('#profile-initials').textContent = STUDENT.initials;
document.querySelector('#profile-name').textContent = STUDENT.name;
document.querySelector('#profile-study').textContent = `${STUDENT.faculty} · ${STUDENT.year}`;
document.querySelector('#profile-email').textContent = STUDENT.email;

document.querySelector('#figure-rating').textContent = STUDENT.rating.toFixed(1);
document.querySelector('#figure-reviews').textContent = `${STUDENT.reviewCount} reviews`;
document.querySelector('#figure-sold').textContent = STUDENT.itemsSold;
document.querySelector('#figure-swaps').textContent = STUDENT.swapsCompleted;
document.querySelector('#figure-member').textContent = memberSince.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

document.querySelector('#reviews-note').textContent = `${STUDENT.reviewCount} reviews`;

REVIEWS.forEach((review) => {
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
    saveToStorage('notificationSettings', notificationSettings);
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
    saveToStorage('meetingSpots', meetingSpots);
  });
});

document.querySelector('.edit-profile').addEventListener('click', () => {
  showToast('Profile editing opens here');
});

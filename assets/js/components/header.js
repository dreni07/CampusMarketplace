// The links of the mobile menu. icon is the name of a Lucide icon.
const MENU_LINKS = [
  { label: 'Browse', href: '#browse', icon: 'search' },
  { label: 'How it works', href: '#how', icon: 'circle-help' },
  { label: 'Swap', href: '#swap', icon: 'arrow-left-right' },
  { label: 'Sell', href: '#sell', icon: 'tag' }
];

const $menuButton = $('.header-menu-btn');
const $mobileMenu = $('#mobile-menu');
const $menuCloseButton = $('.mobile-menu-close');

// Turns one link object into the HTML of one menu row
const menuRow = (link) => `
  <li>
    <a class="mobile-menu-link" href="${link.href}">
      <span class="icon-box mobile-menu-icon"><i class="icon-${link.icon}" aria-hidden="true"></i></span>
      <span class="mobile-menu-label">${link.label}</span>
      <i class="icon-chevron-right mobile-menu-arrow" aria-hidden="true"></i>
    </a>
  </li>
`;

$('.mobile-menu-links').html(MENU_LINKS.map(menuRow).join(''));

const openMenu = () => {
  $mobileMenu.addClass('is-open');
  $('body').addClass('menu-open');
  $menuButton.attr('aria-expanded', 'true');
  $menuCloseButton.trigger('focus');
};

const closeMenu = () => {
  $mobileMenu.removeClass('is-open');
  $('body').removeClass('menu-open');
  $menuButton.attr('aria-expanded', 'false');
};

$menuButton.on('click', openMenu);

$menuCloseButton.on('click', () => {
  closeMenu();
  $menuButton.trigger('focus');
});

// Choosing a link closes the menu, and the page jumps to that section
$('.mobile-menu a').on('click', closeMenu);

// A click on the dimmed area around the panel closes the menu too
$mobileMenu.on('click', (event) => {
  if (event.target === event.currentTarget) closeMenu();
});

$(document).on('keydown', (event) => {
  if (event.key === 'Escape' && $mobileMenu.hasClass('is-open')) {
    closeMenu();
    $menuButton.trigger('focus');
  }
});

const navLinks = document.querySelectorAll('.header-link, .mobile-menu-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    navLinks.forEach((link) => {
      if (link.getAttribute('href') !== `#${entry.target.id}`) return;
      if (entry.isIntersecting) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-50% 0px -50% 0px' });

MENU_LINKS.forEach((link) => sectionObserver.observe(document.querySelector(link.href)));

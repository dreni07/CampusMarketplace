const hoursAgo = (hours) => Date.now() - hours * 60 * 60 * 1000;

const formatNumber = (number) => number.toLocaleString('en-US');

const formatPrice = (price) => `€${formatNumber(price)}`;

const initialsOf = (name) => {
  const words = name.trim().split(' ').filter((word) => word !== '');
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
};

const timeAgo = (timestamp) => {
  const hours = Math.floor((Date.now() - timestamp) / (60 * 60 * 1000));
  if (hours < 1) return 'Just now';
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
};

const matchesSearch = (item, searchText) => {
  const text = searchText.trim().toLowerCase();
  return item.title.toLowerCase().includes(text)
    || item.cat.toLowerCase().includes(text)
    || item.seller.toLowerCase().includes(text);
};

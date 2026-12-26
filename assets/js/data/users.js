const DEMO_USER = {
  id: 1,
  name: 'Arta Krasniqi',
  email: 'arta.krasniqi@student.uni-pr.edu',
  faculty: 'Computer Science',
  year: '3rd year',
  joinedAt: new Date('2024-09-01T00:00:00').getTime(),
  pastSales: [22, 35, 15, 27, 20]
};

const MY_LISTINGS = [
  { id: 101, title: 'Principles of Microeconomics', price: 14, cond: 'Good', cat: 'Books', icon: 'book-open', status: 'Active', views: 86, saves: 9, posted: hoursAgo(72) },
  { id: 102, title: 'Casio graphing calculator', price: 30, cond: 'Like new', cat: 'Electronics', icon: 'calculator', status: 'Active', views: 54, saves: 6, posted: hoursAgo(120) },
  { id: 103, title: 'Bluetooth speaker', price: 18, cond: 'Good', cat: 'Electronics', icon: 'headphones', status: 'Reserved', views: 40, saves: 3, posted: hoursAgo(168) },
  { id: 104, title: 'Data Structures lecture notes', price: 7, cond: 'Good', cat: 'Notes', icon: 'notebook-text', status: 'Sold', views: 72, saves: 11, posted: hoursAgo(336) },
  { id: 105, title: 'Rain jacket, size M', price: 20, cond: 'Good', cat: 'Clothing', icon: 'shirt', status: 'Active', views: 23, saves: 2, posted: hoursAgo(336) }
];

const SWAP_OFFERS = [
  { id: 1, direction: 'received', from: 'Jonas M.', initials: 'JM', theirItem: 'Calculus I handwritten notes', theirIcon: 'notebook-text', cash: '+ €4', yourItem: 'Principles of Microeconomics', yourIcon: 'book-open', status: 'Pending', when: '3 hours ago', note: 'I need the micro book next semester — my notes are colour-coded!' },
  { id: 2, direction: 'received', from: 'Sara P.', initials: 'SP', theirItem: 'Ergonomic desk chair', theirIcon: 'armchair', cash: '', yourItem: 'Casio graphing calculator', yourIcon: 'calculator', status: 'Pending', when: 'Yesterday', note: 'I start statistics next semester, a calculator would help a lot.' },
  { id: 3, direction: 'sent', from: 'Mark T.', initials: 'MT', theirItem: 'Noise-cancelling headphones', theirIcon: 'headphones', cash: '+ €10 from you', yourItem: 'Bluetooth speaker', yourIcon: 'headphones', status: 'Waiting', when: '2 days ago', note: '' },
  { id: 4, direction: 'received', from: 'Nora K.', initials: 'NK', theirItem: 'Organic Chemistry notes', theirIcon: 'notebook-text', cash: '', yourItem: 'Data Structures lecture notes', yourIcon: 'notebook-text', status: 'Completed', when: 'Last week', note: '' }
];

const ACTIVITY = [
  { icon: 'heart', text: 'Lena saved your Microeconomics textbook', time: '2 hours ago', href: 'my-listings.html' },
  { icon: 'arrow-left-right', text: 'New swap offer from Jonas for Principles of Microeconomics', time: '3 hours ago', href: 'swaps.html' },
  { icon: 'eye', text: 'Your graphing calculator reached 50 views', time: 'Yesterday', href: 'my-listings.html' },
  { icon: 'trending-up', text: 'Price drop on a saved item: city bike now €70', time: 'Yesterday', href: 'saved.html' }
];

const REVIEWS = [
  { initials: 'LM', name: 'Lena M.', when: '2 weeks ago', stars: 5, text: 'Book was exactly as described and Arta was right on time at the library.' },
  { initials: 'DR', name: 'David R.', when: '1 month ago', stars: 5, text: 'Smooth swap, friendly and quick to reply.' },
  { initials: 'NK', name: 'Nora K.', when: '1 month ago', stars: 5, text: 'Great notes, very organised. Would trade again.' }
];

// the demo account behind "Continue with Google", filled with sample data for the presentation
if (!findAccountById(DEMO_USER.id)) saveAccount(DEMO_USER);
seedStorage(userKey('myListings', DEMO_USER.id), MY_LISTINGS);
seedStorage(userKey('swapOffers', DEMO_USER.id), SWAP_OFFERS);
seedStorage(userKey('saved', DEMO_USER.id), [3, 6, 8, 15]);
seedStorage(userKey('activity', DEMO_USER.id), ACTIVITY);
seedStorage(userKey('reviews', DEMO_USER.id), REVIEWS);
seedStorage(userKey('meetingSpots', DEMO_USER.id), ['Main library', 'Student union']);

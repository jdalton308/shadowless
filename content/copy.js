/*
  All site copy lives here. Components import from this file; none hard-code
  user-facing text. Repeated labels (CTAs, nav) are defined once and reused.

  Strings that need values are functions, e.g. copy.inventory.showing(3, 40).
*/

// TODO(owner): replace with the real handle and address before launch.
export const site = {
  name: 'Shadowless Card Co.',
  shortName: 'Shadowless',
  description:
    'Graded vintage Pokémon cards from 1996 to 2003. Find our table at card shows across Southern California.',
  tagline: 'Vintage Pokémon · 1996–2003',
  region: 'Southern California',
  instagramHandle: 'ShadowlessCardCo',
  email: 'Joe@ShadowlessCards.com',
};

export const links = {
  instagram: `https://instagram.com/${site.instagramHandle}`,
  instagramDm: `https://ig.me/m/${site.instagramHandle}`,
  email: `mailto:${site.email}`,
  instagramTagged: `https://www.instagram.com/${site.instagramHandle}/tagged/`,
  organizerInstagram: (handle) => `https://instagram.com/${handle.replace(/^@/, '')}`,
  directions: (query) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
};

export const nav = {
  home: 'Home',
  inventory: 'Inventory',
  shows: 'Shows',
  howToBuy: 'How to Buy',
  instagram: 'Instagram',
  menu: 'Menu',
  closeMenu: 'Close',
  mainLabel: 'Main',
  footerLabel: 'Footer',
};

export const cta = {
  browseInventory: 'Browse inventory',
  seeShowDates: 'See show dates',
  seeFullCalendar: 'See the full calendar →',
  browseAll: (count) => `Browse all ${count} cards →`,
  viewAll: 'View all →',
  follow: 'Follow →',
  followOnInstagram: 'Follow on Instagram',
  dmOnInstagram: 'DM us on Instagram',
  dmToBuy: 'DM to buy on Instagram',
  email: `Email ${site.email}`,
  emailAboutCard: 'Email about this card',
  howBuyingWorks: 'How buying works →',
  seeTaggedPosts: 'See tagged posts on Instagram ↗',
  directions: 'Directions',
  addToCalendar: 'Add to calendar',
  organizerInstagram: (handle) => `@${handle.replace(/^@/, '')} on Instagram ↗`,
  seeUpcomingShows: 'See upcoming shows',
  clearAllFilters: 'Clear all filters',
  clearAll: 'Clear all',
  showCards: (count) => `Show ${count} ${count === 1 ? 'card' : 'cards'}`,
  backToInventory: '← Back to inventory',
  backToTop: 'Back to top ↑',
  filter: 'Filter',
  sort: 'Sort',
  close: 'Close',
  selectAll: 'Select all',
  clear: 'Clear',
  showAllSets: (count) => `Show all ${count} sets ▾`,
  showFewerSets: 'Show fewer sets ▴',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  backToMonth: (month) => `← Back to ${month}`,
  dmUs: 'DM us',
};

export const common = {
  updated: (date) => `Updated ${date}`,
  cardsCount: (n) => `${n} ${n === 1 ? 'card' : 'cards'}`,
  photoComing: 'Photo coming',
  sealed: 'Sealed',
  lookingForSomething: 'Looking for something specific?',
  keepAnEyeOut: "and we'll keep an eye out.",
};

export const home = {
  hero: {
    eyebrow: `Pre-2003 · ${site.region}`,
    titleLines: ['All Vintage Pokémon.'],
    body:
      'Shadowless Card Co. is a vintage Pokémon card dealer based in Southern California. We don\'t have a physical storefront, but travel to card shows around the country to sell and buy cards from 1996 to 2003, English and Japanese. Browse our inventory here and contact us if you see anything you like!',
  },
  shows: {
    eyebrow: 'Shows',
    title: 'Upcoming shows',
    empty: 'No shows posted yet. New dates are announced on Instagram first.',
  },
  inCase: {
    eyebrow: 'Updated Daily',
    title: 'Current Inventory',
    countLabel: 'cards available',
  },
  buying: {
    eyebrow: 'Buying',
    title: 'Selling vintage? We buy.',
    body: 'We buy graded cards and sealed vintage product. Send photos for an offer, or ask a question.',
    rows: [
      { label: 'Graded cards', detail: 'PSA · CGC · BGS · TAG' },
      { label: 'Sealed vintage', detail: 'Packs · Boxes · Decks' },
    ],
  },
  instagram: {
    title: 'Latest on Instagram',
    empty: 'New pickups, show recaps and what just sold.',
    postAlt: 'Instagram post',
  },
};

export const inventory = {
  eyebrow: 'In the case today',
  title: 'Inventory',
  body: 'Graded slabs and sealed vintage product. Everything listed here is in stock as of yesterday, though they move quickly so don\'t hesitate if you see something.',
  showing: (shown, total) => `Showing ${shown} of ${total}`,
  allShown: (n) => `All ${n} cards shown`,
  filtersTitle: 'Filters',
  filtersLabel: 'Filter cards',
  sortLabel: 'Sort cards',
  sortTitle: 'Sort by',
  sortGroups: [
    { label: 'Price', options: [['price-desc', 'Price: high to low'], ['price-asc', 'Price: low to high']] },
    { label: 'Date added', options: [['new-desc', 'Newest first'], ['new-asc', 'Oldest first']] },
    { label: 'Set', options: [['set-asc', 'Set: oldest release first'], ['set-desc', 'Set: newest release first']] },
    { label: 'Grade', options: [['grade-desc', 'Grade: high to low'], ['grade-asc', 'Grade: low to high']] },
  ],
  filters: {
    name: 'Card name',
    namePlaceholder: 'Search a Pokémon, e.g. Charizard',
    nameHelp: 'Matches any part of the card name.',
    price: 'Price',
    min: 'Min',
    max: 'Max',
    type: 'Type',
    typeHelp: 'Pick one or both. Neither picked shows everything.',
    types: { graded: 'Graded cards', sealed: 'Sealed product' },
    language: 'Language',
    languages: { all: 'All', english: 'English', japanese: 'Japanese' },
    grader: 'Grading company',
    grade: 'Grade',
    gradeHelp: 'Half grades included. Only applies to graded cards.',
    sets: 'Sets',
    setsSearch: 'Search sets',
    setGroups: { english: 'English', japanese: 'Japanese', sealed: 'Sealed' },
  },
  chips: {
    name: (q) => `“${q}”`,
    price: (min, max) => `$${min.toLocaleString('en-US')}–$${max.toLocaleString('en-US')}`,
    grade: (min, max) => `Grade ${min}–${max}`,
    removeLabel: (label) => `Remove filter ${label}`,
  },
  noMatch: {
    title: 'No cards match these filters',
    body: 'Try removing a filter. Here’s what each one would bring back:',
    remove: 'Remove',
    wouldShow: (n) => `→ ${n} ${n === 1 ? 'card' : 'cards'}`,
  },
  empty: {
    count: '0 cards listed',
    titleLines: ['The case is', 'restocking'],
    body: 'Everything listed has sold. New cards go up here after the next restock. Come by a show to see what’s on the table, or follow along for new arrivals.',
    nextShow: 'Next show',
  },
  detail: {
    item: (id) => `Item #${id}`,
    front: 'Front',
    back: 'Back',
    set: 'Set',
    grade: 'Grade',
    language: 'Language',
    notes: 'Notes',
    dmHelp: (id, name) => `Copies “Hi, I’d like item #${id}, ${name}” and opens a chat with @${site.instagramHandle}. Paste it to send.`,
    copied: 'Message copied. Paste it in the chat.',
    dmMessage: (id, name) => `Hi, I’d like item #${id}, ${name}.`,
    emailSubject: (id, name) => `Item #${id}: ${name}`,
    emailBody: (id, name, url) => `Hi, I’m interested in item #${id}, ${name}.\n\n${url}`,
    seeInPerson: 'See it in person',
    moreFrom: (set) => `More from ${set}`,
    notFound: 'This card has sold or is no longer listed.',
  },
};

export const shows = {
  eyebrow: `Shows · ${site.region}`,
  title: 'Find our table',
  body: 'Every show we’re set up at. We buy graded cards and sealed vintage product at each one.',
  weekdaysShort: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  weekdaysLong: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
  legend: { show: 'Show', upcoming: 'Upcoming', past: 'Past', today: 'Today' },
  today: 'Today',
  upcomingThisMonth: 'Upcoming this month',
  allShowsIn: (month) => `All shows · ${month}`,
  tags: { next: 'Next', past: 'Past', days: (n) => `${n} days` },
  dayOf: (i, n) => `Day ${i} of ${n}`,
  allPast: 'No more shows this month. Pick a dimmed date to see past shows, or check next month →',
  noShows: {
    title: 'No shows posted yet',
    body: 'Dates go up as organizers confirm tables. New shows are announced on Instagram first.',
  },
  details: { hours: 'Hours', entry: 'Entry', parking: 'Parking', free: 'Free' },
  calendarDescription: (name) => `Shadowless Card Co. is set up at ${name}.`,
};

export const howToBuy = {
  eyebrow: 'Safe and Insured',
  title: 'Buying from us',
  body: 'While not a typical storefront, we are a legitimate business and offer a safe and insured buying experience. Here’s how an order works, from your first message to the card arriving at your door.',
  sections: [
    {
      id: 'purchasing',
      title: 'Purchasing',
      rows: [
        { label: 'Send a DM', detail: `@${site.instagramHandle} on Instagram` },
        { label: 'Share your details', detail: 'Name · Address · Phone · Email' },
      ],
      notes: [
        'Found a card you want? Either send a message us on Instagram or an email to joe@shadowlesscards.com, with the card name and number. We will get back to you as soon as possible, confirming the card availability and pricing.',
        'To place an order we will need your full name, shipping address, phone number and email.',
        'Note: If purchasing a high-value card, we may need to verify your identity before shipping, and might want to discuss meeting in person to complete the transaction.',
      ],
    },
    {
      id: 'payment',
      title: 'Payment',
      rows: [
        { label: 'Zelle', detail: 'No fee' },
        { label: 'Wire transfer', detail: 'No fee' },
        { label: 'PayPal', detail: '+3% Goods & Services' },
        { label: 'Cash', detail: 'In person' },
      ],
      notes: [
        'We accept Zelle, wire transfer, PayPal, and cash in person. If paying with PayPal, there will be additional 3% fee to cover the Goods and Services tax.',
      ],
    },
    {
      id: 'shipping',
      title: 'Shipping & insurance',
      rows: [
        { label: 'Free 2-day shipping', detail: 'Orders over $500' },
        { label: 'Free overnight shipping', detail: 'Orders over $2,000' },
        { label: 'Insurance included', detail: 'Up to $20,000' },
        { label: 'Local pick-up', detail: 'San Diego, CA' },
      ],
      notes: [
        'We offer free 2-day shipping for orders over $500, and free overnight shipping for orders over $2,000. We also offer local pick-up in Southern California.',
        'Cards valued up to $20k are insured through our 3rd-party insurance provider during their transit, and will require a signature upon delivery. For cards valued over $20k, we can discuss meeting in person to complete the transaction.',
        'Orders will always ship with FedEx unless you specify a different carrier.',
      ],
    },
    {
      id: 'references',
      title: 'References',
      notes: [
        'Want to see who’s bought from us? Past customers tag us on Instagram. Browse the tagged posts to see their cards and what they had to say.',
      ],
      link: 'references',
    },
  ],
  questions: {
    title: 'Still have questions?',
    body: 'DM us about anything: inventory, an order, or a card you’re hunting for. Some cards are in stock but not listed, and if we don’t have it we can often point you to someone who does or aquire it within a couple weeks.',
  },
};

export const meta = {
  homeTitle: `${site.name} · Vintage Pokémon`,
  inventoryTitle: 'Inventory',
  showsTitle: 'Shows',
  howToBuyTitle: 'How to Buy',
  notFoundTitle: 'Not found',
};

export const notFound = {
  title: 'Not here',
  body: 'That page doesn’t exist, or the card has sold.',
};

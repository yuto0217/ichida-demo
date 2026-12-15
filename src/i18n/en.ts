import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Oyado Ichida | Private Open-Air Baths and the Best of Hida Cuisine in Shin-Hirayu Onsen, Okuhida (Sample Site)',
    description:
      'A sample website for Oyado Ichida in Shin-Hirayu Onsen, Okuhida, Takayama, Gifu. Three free-flowing open-air baths, dishes made with local ingredients such as Hida beef, and “the ultimate tamago-kake-gohan”.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Oyado Ichida',
  area: '',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot springs',
    sightseeing: 'Explore',
    guide: 'Before booking',
    access: 'Getting here',
    faq: 'Q&A',
    story: 'Concept',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Dishes centered on local Okuhida produce, starting with Hida beef.' },
    rooms: { title: 'Rooms', lead: 'A small hot spring inn with seven Japanese-style rooms of 8 and 7.5 tatami.' },
    plans: { title: 'Plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Our baths and dining room.' },
    onsen: { title: 'Hot springs', lead: '100% natural, free-flowing Shin-Hirayu Onsen water. Three open-air baths, including a private one with goemon-buro tubs.' },
    sightseeing: { title: 'Explore the area', lead: 'We are near the middle of the Okuhida Onsen villages. Kamikochi, Norikura and the Shin-Hotaka Ropeway are all easy day trips.' },
    guide: { title: 'Before booking', lead: 'A few things we would like you to know before you book, so your stay goes smoothly.' },
    access: { title: 'Getting here', lead: 'About 1 hour from Takayama IC. A 3-minute walk from the Shin-Hirayu Onsen bus stop.' },
    faq: { title: 'Q&A', lead: 'Frequently asked questions. Please call us with anything else.' },
    story: { title: 'Concept', lead: 'The story of a small hot spring inn in Shin-Hirayu Onsen, at the foot of the Northern Alps.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check this room',
    call: 'Call',
  },
  home: {
    title: ['A private goemon-buro bath', 'and the flavors of Hida.'],
    message: {
      heading: 'A hot spring inn in Shin-Hirayu,\nat the foot of the Northern Alps',
      body: [
        'Oyado Ichida is a small hot spring inn with seven Japanese-style rooms in Shin-Hirayu Onsen, Okuhida. We have three free-flowing open-air baths looking out at the Okuhida mountains.',
        'Dinner is centered on local Okuhida produce such as Hida beef. For breakfast, we serve “the ultimate tamago-kake-gohan.”',
      ],
      signature: '',
    },
    cards: {
      cuisine: 'A small Hida beef steak and char sashimi, and “the ultimate tamago-kake-gohan” in the morning.',
      onsen: '100% natural and free-flowing, with a private open-air bath of two goemon-buro tubs.',
      rooms: 'Seven Japanese-style rooms of 8 and 7.5 tatami.',
      facilities: 'Indoor and open-air baths for men and women, and a dining room with tables and chairs.',
      sightseeing: 'Day trips to Kamikochi, Norikura and the Shin-Hotaka Ropeway.',
      guide: 'Shared baths and toilets, no convenience store nearby, and more. Please read before booking.',
      access: 'About 1 hour from Takayama IC. Free parking.',
      story: 'The story of a small hot spring inn in Shin-Hirayu Onsen, at the foot of the Northern Alps.',
    },
    location: {
      heading: 'Shin-Hirayu Onsen, Okuhida',
      rows: [
        { label: 'From Takayama IC (car)', value: 'About 1 hour' },
        { label: 'From the Shin-Hirayu Onsen bus stop', value: '3 min walk' },
        { label: 'Kamikochi, Norikura, Shin-Hotaka', value: 'Day trips' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'Free-flowing Shin-Hirayu water',
        body: ['Our baths use 100% natural, free-flowing Shin-Hirayu Onsen water. There are two open-air baths for men and women and one private bath. Surrounded by seasonal flowers, you can soak slowly while looking out at the Okuhida mountains.'],
      },
      {
        title: 'A private bath of two goemon-buro tubs',
        body: ['Our private open-air bath has two goemon-buro tubs side by side, for families or couples. In winter it is lit up with illuminations.'],
      },
      {
        title: 'Local produce and the ultimate tamago-kake-gohan',
        body: [
          'Dinner is centered on local Okuhida produce, starting with a small Hida beef steak. Breakfast’s “ultimate tamago-kake-gohan” combines “Ryu no Hitomi,” a rare large-grained rice discovered in Gero, Gifu, with “Okuhida Bijin” eggs from local free-range chickens.',
        ],
      },
      {
        title: 'Near the middle of Okuhida',
        body: ['We are near the middle of the Okuhida Onsen villages, between Kamikochi, Norikura and the Shin-Hotaka Ropeway. After a day in the mountains, relax in our hot spring.'],
      },
    ],
  },

  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: '8-tatami Japanese-style room',
        text: 'An 8-tatami Japanese-style room. All seven rooms are Japanese-style.',
        size: '8 tatami',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Heating and cooling', 'TV', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
      {
        type: 'washitsu',
        name: '7.5-tatami Japanese-style room',
        text: 'A 7.5-tatami Japanese-style room.',
        size: '7.5 tatami',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Heating and cooling', 'TV', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
    ],
    amenities: {
      heading: 'About the rooms',
      items: ['Second-floor rooms have no refrigerator', 'Baths, toilets and washbasins are shared'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Private open-air bath (goemon-buro)',
        hours: '',
        text: 'A private open-air bath with two goemon-buro tubs side by side, for families or couples. In winter it is lit up with illuminations.',
      },
      {
        name: 'Open-air baths (one each for men and women)',
        hours: '',
        text: 'Surrounded by seasonal flowers, with views of the Okuhida mountains.',
      },
      {
        name: 'Indoor baths (one each for men and women)',
        hours: '',
        text: 'Free-flowing Shin-Hirayu Onsen water.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Shin-Hirayu Onsen' },
        { label: 'Spring type', value: 'Simple spring' },
        { label: 'Source', value: 'Free-flowing (water added)' },
      ],
      note: 'Please contact us about benefits and bathing hours.',
    },
    rules: {
      heading: 'Bathing',
      items: ['We do not offer day-use bathing', 'Please contact us about bathing hours'],
    },
  },
  cuisine: {
    promises: [
      'We cook with local Okuhida produce such as Hida beef',
      'River fish such as char and amago trout',
      'Breakfast is the ultimate tamago-kake-gohan',
      'Please tell us about food allergies before booking',
    ],
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining room',
        time: '',
        text: 'Dishes centered on local Okuhida produce, such as a small Hida beef steak, char sashimi and salt-grilled amago trout. The Hida beef steak is not included in the budget plans.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'We serve “the ultimate tamago-kake-gohan” (raw egg on rice): the large-grained rare rice “Ryu no Hitomi,” discovered in Gero, Gifu, with “Okuhida Bijin” eggs from local free-range chickens.',
      },
    ],
    menu: {
      heading: 'Local Okuhida ingredients',
      note: 'The menu changes with the seasons.',
      items: ['Small Hida beef steak', 'Char sashimi', 'Salt-grilled amago trout', 'The ultimate tamago-kake-gohan (Ryu no Hitomi rice and Okuhida Bijin eggs, breakfast)'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Indoor and open-air baths', hours: '', text: 'Separate indoor and open-air baths for men and women. See “Hot springs” for details.' },
      { name: 'Dining room', hours: '', text: 'A dining room with tables and chairs. Dinner and breakfast are served here.' },
      { name: 'Private open-air bath', hours: '', text: 'A private open-air bath with two goemon-buro tubs side by side.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, tax included. They vary by date and number of guests.',
    perPerson: 'Per adult',
    empty: 'No plans are currently available.',
    book: 'Book this plan',
  },
  access: {
    address: '207-5 Hitoegane, Okuhida Onsengo, Takayama, Gifu 506-1432',
    map: 'Map',
    mapQuery: '岐阜県高山市奥飛騨温泉郷一重ケ根207-5',
    routes: [
      { label: 'By car', value: 'From Takayama IC (Chubu-Jukan Expressway), about 50 minutes on Route 158 to Hirayu, then about 10 minutes on Route 471.' },
      { label: 'By bus', value: 'Take a bus bound for Shin-Hotaka from Matsumoto or Takayama Station, get off at “Shin-Hirayu Onsen” and walk 3 minutes.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking. In winter, studless tires or chains are required.' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 15:00. Please contact us about pick-up.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Kamikochi', distance: '', text: 'A scenic mountain valley at about 1,500 m. Walk about an hour from Taisho Pond to Kappa Bridge, or further to Myojin Pond. Open mid-April to mid-November; private cars cannot enter, so go by bus.' },
      { name: 'Shin-Hotaka Ropeway', distance: '', text: 'Japan’s only double-decker gondola takes you up to Nishi-Hotakaguchi Station at 2,156 m, with 360-degree views of the Northern Alps, including Mt. Nishi-Hotaka, Mt. Yari and Mt. Kasa. From May to October, alpine plants line the walking paths around the top station.' },
      { name: 'Norikura', distance: '', text: 'Mt. Norikura rises to 3,026 m. From mid-May to the end of October, buses run up to Tatamidaira (about 2,700 m); drivers change to a shuttle bus at the Honokidaira parking area. The main peak, Kengamine, is about 3 hours round trip, and Mt. Daikoku, Mt. Mao and Mt. Fujimi take under an hour.' },
    ],
    course: {
      heading: 'Shopping near the inn',
      lead: 'There are no convenience stores in Okuhida, so here are the shops nearby.',
      steps: [
        { time: '2 min by car', title: 'A-COOP supermarket', text: 'Open until 18:00.' },
        { time: '5 min walk', title: 'Liquor store', text: '' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: 'From 15:00' },
        { label: 'Check-out', value: 'By 9:30' },
        { label: 'Driving in winter', value: 'Studless tires or chains are required' },
        { label: 'Pets', value: 'We are sorry, but we cannot accept pets' },
        { label: 'Day-use bathing', value: 'Not available' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us about the cancellation policy.',
    },
    before: [
      { title: 'Baths, toilets and washbasins are shared', text: 'Rooms have no toilet or washbasin. Second-floor rooms also have no refrigerator.' },
      { title: 'No convenience store nearby', text: 'There is an A-COOP supermarket 2 minutes by car (until 18:00) and a liquor store a 5-minute walk away.' },
      { title: 'Studless tires or chains in winter', text: 'If you come by car in winter, please fit studless tires or carry chains.' },
      { title: 'No pets', text: 'We are sorry, but we cannot accept pets.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Hot springs',
        items: [
          { q: 'What is the private open-air bath like?', a: 'It has two goemon-buro tubs side by side, for families or couples to use privately.' },
          { q: 'Can I use the baths without staying?', a: 'We are sorry, but we do not offer day-use bathing.' },
        ],
      },
      {
        heading: 'Rooms and facilities',
        items: [
          { q: 'Is there a toilet in the room?', a: 'Baths, toilets and washbasins are shared.' },
          { q: 'Is there a convenience store nearby?', a: 'There are no convenience stores in Okuhida. There is an A-COOP supermarket 2 minutes by car (until 18:00) and a liquor store a 5-minute walk away.' },
        ],
      },
      {
        heading: 'Getting here',
        items: [{ q: 'Can I drive in winter?', a: 'Studless tires or chains are required.' }],
      },
    ],
  },
  reserve: {
    heading: 'Reservations & inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-578-89-2722',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  variants: {
    a: {
      hero: ['Autumn mountains,', 'then a goemon bath.'],
      concept: 'A small hot spring inn in Shin-Hirayu Onsen at the foot of the Northern Alps. Enjoy 100% free-flowing natural hot springs and local Okuhida food such as Hida beef.',
      points: [
        { title: 'Private goemon baths', body: 'Two goemon-buro tubs side by side, for families or couples.' },
        { title: '100% natural hot spring', body: 'Free-flowing Shin-Hirayu water, with indoor and open-air baths for men and women.' },
        { title: 'The ultimate egg on rice', body: 'Breakfast features our famous tamago-kake-gohan.' },
      ],
    },
    b: {
      hero: 'At the foot of the Alps',
      intro:
        'Near the center of the Okuhida Onsen villages, in Shin-Hirayu Onsen, is a small hot spring inn. Gaze at the Okuhida mountains from open-air baths surrounded by seasonal flowers. In the evening, we serve local Okuhida food such as Hida beef.',
      closing: 'Spend a quiet mountain night with free-flowing hot springs.',
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    toGuestInfo: 'Enter your details',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}

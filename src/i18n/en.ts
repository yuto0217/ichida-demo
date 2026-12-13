import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Oyado Ichida | Private Goemon-Buro Open-Air Baths and Hida Beef in Shin-Hirayu Onsen, Okuhida (Sample Site)',
    description:
      'A sample website for Oyado Ichida in Shin-Hirayu Onsen, Okuhida, Takayama, Gifu. A private open-air bath with goemon-buro tubs, and Hida beef and river fish.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Oyado Ichida',
  area: '',
  nav: {
    home: 'Home',
    rooms: 'Rooms',
    onsen: 'Hot Springs',
    cuisine: 'Dining',
    facilities: 'Facilities',
    plans: 'Plans',
    access: 'Access',
    sightseeing: 'Sightseeing',
    guide: 'Information',
    news: 'News',
  },
  pages: {
    rooms: { title: 'Rooms', lead: 'A small hot spring inn with seven Japanese-style rooms of 8 and 7.5 tatami mats.' },
    onsen: { title: 'Hot Springs', lead: 'Free-flowing Shin-Hirayu Onsen water, with three open-air baths including the private goemon-buro bath.' },
    cuisine: { title: 'Dining', lead: 'Local Okuhida ingredients such as Hida beef, char and amago trout.' },
    facilities: { title: 'Facilities', lead: 'Our dining room and baths.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'About 1 hour from Takayama IC, and a 3-minute walk from the “Shin-Hirayu Onsen” bus stop.' },
    sightseeing: { title: 'Sightseeing', lead: 'In the middle of the Okuhida Onsen villages, convenient for Kamikochi, Norikura and Shinhotaka.' },
    guide: { title: 'Information & FAQ', lead: 'Check-in and check-out, driving in winter, shopping and more.' },
    news: { title: 'News', lead: 'News from the inn.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
  },
  home: {
    title: ['Private goemon-buro baths', 'and the flavors of Hida.'],
    lead: 'An inn with seven Japanese-style rooms in Shin-Hirayu Onsen, part of the Okuhida Onsen villages in Takayama, Gifu. We welcome you with free-flowing hot springs and Hida beef and river fish.',
    introHeading: 'Open-air baths and Hida flavors in the heart of Okuhida',
    cardsHeading: 'Discover Ichida',
  },
  about: {
    sections: [
      {
        title: 'Relax in a private goemon-buro bath and open-air baths with mountain views',
        body: [
          'Our baths use free-flowing Shin-Hirayu Onsen water. Besides indoor and open-air baths for men and women, there is a private open-air bath with two goemon-buro (iron cauldron) tubs side by side. From the open-air baths you can see the Okuhida mountains.',
        ],
      },
      {
        title: 'Enjoy Hida beef and river fish for dinner, and “the ultimate egg on rice” for breakfast',
        body: [
          'Dinner uses local Okuhida ingredients such as Hida beef, char sashimi and salt-grilled amago trout. For breakfast we serve “the ultimate tamago-kake-gohan” (raw egg on rice). Meals are served in a dining room with tables and chairs.',
        ],
      },
      {
        title: 'Head out to Kamikochi and Shinhotaka from the heart of Okuhida',
        body: ['The inn is almost in the middle of the Okuhida Onsen villages, halfway to Kamikochi, Norikura and the Shinhotaka Ropeway.'],
      },
    ],
    local: {
      heading: 'Shin-Hirayu Onsen, Okuhida',
      lead: 'A hot spring village at the foot of the Northern Alps, near the middle of the Okuhida Onsen villages.',
      items: [
        { title: 'Kamikochi', text: 'A scenic mountain valley in the Northern Alps, reachable from Okuhida.' },
        { title: 'Shinhotaka Ropeway', text: 'See the Northern Alps up close.' },
        { title: 'Norikura', text: 'A mountain in the Northern Alps, reachable from the Okuhida Onsen villages.' },
      ],
    },
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Capacity', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room (8 tatami)',
        text: 'A Japanese-style room of 8 tatami mats. All seven rooms are Japanese-style.',
        size: '8 tatami mats',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Air conditioning and heating', 'TV', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
      {
        type: 'washitsu',
        name: 'Japanese-style room (7.5 tatami)',
        text: 'A Japanese-style room of 7.5 tatami mats.',
        size: '7.5 tatami mats',
        beds: '',
        capacity: '',
        view: '',
        facilities: ['Air conditioning and heating', 'TV', 'Free Wi-Fi', 'Shared bath, toilet and washbasin'],
      },
    ],
    amenities: {
      heading: 'Amenities',
      items: ['Second-floor rooms have no refrigerator', 'Please contact us about other amenities'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Private open-air bath (goemon-buro)',
        hours: '',
        text: 'A private open-air bath with two goemon-buro tubs side by side, for families and couples.',
      },
      {
        name: 'Open-air baths (men / women)',
        hours: '',
        text: 'Open-air baths with views of the Okuhida mountains.',
      },
      {
        name: 'Indoor baths (men / women)',
        hours: '',
        text: 'Indoor baths with free-flowing Shin-Hirayu Onsen water.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Shin-Hirayu Onsen' },
        { label: 'Spring type', value: 'Simple spring' },
        { label: 'Source', value: 'Free-flowing (water added)' },
      ],
      note: 'Please contact us about the benefits and bathing hours.',
    },
    rules: {
      heading: 'Bathing',
      items: ['Day-trip bathing is not available', 'Please contact us about the bathing hours'],
    },
  },
  cuisine: {
    meals: [
      {
        name: 'Dinner',
        style: 'In the dining room',
        time: '',
        text: 'Dishes using local Okuhida ingredients such as Hida beef, char sashimi and salt-grilled amago trout.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'We serve “the ultimate tamago-kake-gohan” (raw egg on rice).',
      },
    ],
    menu: {
      heading: 'Local Okuhida ingredients',
      note: 'The menu changes with the seasons.',
      items: ['Hida beef', 'Char sashimi', 'Salt-grilled amago trout', 'The ultimate tamago-kake-gohan (breakfast)'],
    },
    allergy: {
      heading: 'Food allergies',
      text: 'Please contact us before booking about food allergies.',
    },
  },
  facilities: {
    items: [
      { name: 'Private open-air bath', hours: '', text: 'A private open-air bath with two goemon-buro tubs. See “Hot Springs” for details.' },
      { name: 'Dining room', hours: '', text: 'A dining room with tables and chairs, where dinner and breakfast are served.' },
      { name: 'Indoor and open-air baths', hours: '', text: 'Indoor and open-air baths for men and women.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax. They vary by date and number of guests.',
    perPerson: 'Per adult',
    empty: 'No plans are available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '207-5 Hitoegane, Okuhida Onsengo, Takayama, Gifu 506-1432',
    map: 'Map',
    mapQuery: '岐阜県高山市奥飛騨温泉郷一重ケ根207-5',
    routes: [
      { label: 'By car', value: 'From Takayama IC (Chubu-Jukan Expressway), about 50 minutes on Route 158 to Hirayu, then about 10 minutes on Route 471.' },
      { label: 'By bus', value: 'Take a bus bound for Shinhotaka from Matsumoto or Takayama Station, get off at “Shin-Hirayu Onsen” and walk 3 minutes.' },
    ],
    parking: { heading: 'Parking', text: 'Free parking. Note: in winter, snow tires or chains are required.' },
    shuttle: {
      heading: 'Arrival time',
      text: 'Check-in is from 15:00. Please contact us about pick-up.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Kamikochi', distance: '', text: 'A scenic mountain valley in the Northern Alps, reachable from Okuhida.' },
      { name: 'Shinhotaka Ropeway', distance: '', text: 'See the Northern Alps up close.' },
      { name: 'Norikura', distance: '', text: 'A mountain in the Northern Alps, reachable from the Okuhida Onsen villages.' },
    ],
    course: {
      heading: 'Shopping near the inn',
      lead: 'There are no convenience stores in Okuhida, so here are the shops nearby.',
      steps: [
        { time: '2 min by car', title: 'A-Coop supermarket', text: 'Open until 18:00.' },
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
        { label: 'Driving in winter', value: 'Snow tires or chains are required' },
        { label: 'Pets', value: 'We are sorry, but pets are not allowed' },
        { label: 'Day-trip bathing', value: 'Not available' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us about the cancellation policy.',
    },
    faq: {
      heading: 'FAQ',
      items: [
        { q: 'Do rooms have a toilet?', a: 'Baths, toilets and washbasins are shared.' },
        { q: 'Is there a convenience store nearby?', a: 'There are no convenience stores in Okuhida. There is an A-Coop supermarket 2 minutes by car (open until 18:00) and a liquor store a 5-minute walk away.' },
        { q: 'What is the private open-air bath like?', a: 'It has two goemon-buro tubs side by side. Families and couples can use it privately.' },
        { q: 'Can I drive there in winter?', a: 'Snow tires or chains are required.' },
      ],
    },
  },
  reserve: {
    heading: 'Reservations & Inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-578-89-2722',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site. Bookings made here are not sent to the inn.',
  },
  news: {
    heading: 'News',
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

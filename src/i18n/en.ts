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
    onsen: { title: 'Hot Springs', lead: '100% natural, free-flowing Shin-Hirayu Onsen water. Three open-air baths, including the private goemon-buro bath, surrounded by seasonal flowers and the Okuhida mountains.' },
    cuisine: { title: 'Dining', lead: 'Dishes centered on local Okuhida produce, starting with Hida beef.' },
    facilities: { title: 'Facilities', lead: 'Our dining room and baths.' },
    plans: { title: 'Plans', lead: '' },
    access: { title: 'Access', lead: 'About 1 hour from Takayama IC, and a 3-minute walk from the “Shin-Hirayu Onsen” bus stop.' },
    sightseeing: { title: 'Sightseeing', lead: 'In the middle of the Okuhida Onsen villages, with easy access to Kamikochi, Norikura and the Shinhotaka Ropeway.' },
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
    title: ['Private goemon-buro baths', 'and the best of Hida cuisine.'],
    lead: 'An inn in Shin-Hirayu Onsen, part of the Okuhida Onsen villages in Takayama, Gifu. Three open-air baths of 100% natural, free-flowing hot spring water, with seasonal flowers and views of the Okuhida mountains. Dinner centers on local Okuhida produce such as Hida beef, and breakfast is “the ultimate tamago-kake-gohan” made with the rare rice “Ryu no Hitomi”.',
    introHeading: 'Enjoy Shin-Hirayu Onsen and the flavors of Hida. An inn with easy access to the Northern Alps',
    cardsHeading: 'Discover Ichida',
  },
  about: {
    sections: [
      {
        title: 'Relax in free-flowing Shin-Hirayu open-air baths, gazing at the Okuhida mountains',
        body: [
          'Our baths use 100% natural, free-flowing Shin-Hirayu Onsen water. There are three open-air baths: one each for men and women, and a private bath with two goemon-buro (iron cauldron) tubs side by side. Surrounded by seasonal flowers, you can soak at leisure while gazing at the Okuhida mountains. In winter, the private open-air bath is decorated with illuminations.',
        ],
      },
      {
        title: 'Savor a dinner of local ingredients such as Hida beef, and “the ultimate egg on rice” for breakfast',
        body: [
          'Dinner centers on local Okuhida produce, starting with a small Hida beef steak. Breakfast is “the ultimate tamago-kake-gohan” (raw egg on rice): the large-grained rare rice “Ryu no Hitomi”, discovered in Gero, Gifu, topped with “Okuhida Bijin” eggs from local free-range chickens. Meals are served in a dining room with tables and chairs.',
          '*The Hida beef steak is not included in the budget plans.',
        ],
      },
      {
        title: 'Easy access to Kamikochi, Norikura and the Shinhotaka Ropeway',
        body: [
          'The inn is almost in the middle of the Okuhida Onsen villages, halfway to Kamikochi, Norikura and the Shinhotaka Ropeway. After a walk in Kamikochi, a hike on Mt. Norikura or the Northern Alps views from the ropeway, unwind in our hot springs.',
        ],
      },
    ],
    local: {
      heading: 'Shin-Hirayu Onsen, Okuhida',
      lead: 'Shin-Hirayu Onsen lies in the middle of the Okuhida Onsen villages at the foot of the Northern Alps. Stroll through Kamikochi at about 1,500 m, ride the double-decker gondola of the Shinhotaka Ropeway up to 2,156 m, or take a bus to about 2,700 m and hike on Mt. Norikura. Walk the Northern Alps and take in the views.',
      items: [
        { title: 'Kamikochi', text: 'A scenic mountain valley at about 1,500 m. Walk the 1-hour course from Taisho Pond to Kappa Bridge, or go on to Myojin Pond (mid-April to mid-November).' },
        { title: 'Shinhotaka Ropeway', text: 'Japan’s only double-decker gondola takes you to Nishi-Hotakaguchi Station at 2,156 m. The observation deck offers 360-degree views of Mt. Yari, Mt. Kasa and other Northern Alps peaks, and the alpine flower trail is open from May to October.' },
        { title: 'Norikura', text: 'Mt. Norikura rises to 3,026 m. From mid-May to the end of October, buses run up to Tatamidaira (about 2,700 m). The main peak, Kengamine, is about a 3-hour round trip, and Mt. Daikoku and Mt. Mao take less than an hour. Alpine flowers bloom from mid-July to mid-August.' },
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
        text: 'A private open-air bath with two goemon-buro tubs side by side, for families and couples. In winter it is decorated with illuminations.',
      },
      {
        name: 'Open-air baths (men / women)',
        hours: '',
        text: 'Open-air baths surrounded by seasonal flowers, with views of the Okuhida mountains.',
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
        text: 'Dishes centered on local Okuhida produce, such as a small Hida beef steak, char sashimi and salt-grilled amago trout. *The Hida beef steak is not included in the budget plans.',
      },
      {
        name: 'Breakfast',
        style: 'In the dining room',
        time: '',
        text: 'We serve “the ultimate tamago-kake-gohan” (raw egg on rice): the large-grained rare rice “Ryu no Hitomi”, discovered in Gero, Gifu, with “Okuhida Bijin” eggs from local free-range chickens.',
      },
    ],
    menu: {
      heading: 'Local Okuhida ingredients',
      note: 'The menu changes with the seasons.',
      items: ['Small Hida beef steak', 'Char sashimi', 'Salt-grilled amago trout', 'The ultimate tamago-kake-gohan (Ryu no Hitomi rice and Okuhida Bijin eggs, breakfast)'],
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
      { name: 'Kamikochi', distance: '', text: 'A scenic mountain valley at about 1,500 m. Walk the 1-hour course from Taisho Pond to Kappa Bridge, or go on to Myojin Pond. It is open from mid-April to mid-November; private cars are not allowed, so take a bus.' },
      { name: 'Shinhotaka Ropeway', distance: '', text: 'Japan’s only double-decker gondola takes you up to Nishi-Hotakaguchi Station at 2,156 m. The observation deck offers 360-degree views of Mt. Nishihotaka, Mt. Yari, Mt. Kasa and other Northern Alps peaks. A trail around the summit station shows alpine flowers from May to October.' },
      { name: 'Norikura', distance: '', text: 'Mt. Norikura rises to 3,026 m. While the Norikura Skyline is open (mid-May to the end of October), buses run up to Tatamidaira (about 2,700 m); drivers change to a shuttle bus at Honokidaira parking. The main peak, Kengamine, is about a 3-hour round trip, and Mt. Daikoku, Mt. Mao and Mt. Fujimi take less than an hour. Alpine flowers bloom from mid-July to mid-August, and autumn leaves from late September to early October.' },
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

export type Language = 'mn' | 'en' | 'ko';

export const translations = {
  mn: {
    nav: {
      about: 'Бидний тухай',
      advantages: 'Давуу тал',
      routes: 'Маршрут',
      contact: 'Холбоо барих',
      book: 'Захиалга өгөх',
    },
    hero: {
      title1: 'Байгалийн сайхныг',
      title2: '-тай хамт',
      desc: 'Монгол орныхоо үзэсгэлэнт газруудаар тав тухтай, аюулгүй, дурсамж дүүрэн аялах боломжийг бид танд олгоно.',
      start: 'Аялал эхлэх',
    },
    about: {
      title: 'Бидний тухай',
      desc: 'Camporay нь Монгол орныхоо үзэсгэлэнт байгалийг дотоод гадаадын жуулчдад таниулах, тав тухтай, аюулгүй аяллын үйлчилгээг үзүүлэх зорилготойгоор байгуулагдсан. Бид аялагч бүрийн хэрэгцээ шаардлагад нийцсэн, мартагдашгүй дурсамж үлдээх аяллыг зохион байгуулдаг.',
      stats: [
        { value: '10+', label: 'Жилийн туршлага' },
        { value: '5000+', label: 'Сэтгэл ханамжтай аялагчид' },
        { value: '50+', label: 'Аяллын маршрут' },
      ]
    },
    advantages: {
      title: 'Яагаад Camporay гэж?',
      desc: 'Бид таны аяллыг зөвхөн нэг газраас нөгөөд хүрэх төдий бус, жинхэнэ амралт, дурсамж бүтээх агшин байлгахад анхаардаг.',
      items: [
        {
          title: 'Тав тухтай аялал',
          desc: 'Бид таны аяллын бүхий л хэрэгцээг хангаж, байгаль дунд ч дээд зэргийн тав тухыг мэдрүүлнэ.',
        },
        {
          title: 'Мэргэжлийн хөтөч',
          desc: 'Олон жилийн туршлагатай, орон нутгийн гүнзгий мэдлэгтэй хөтөч нар танд үйлчилнэ.',
        },
        {
          title: 'Аюулгүй байдал',
          desc: 'Аяллын туршид таны аюулгүй байдлыг нэгдүгээрт тавьж, найдвартай унаа, тоноглолоор хангана.',
        },
        {
          title: 'Амттай хоол',
          desc: 'Аяллын туршид эрүүл, амттай, шим тэжээлтэй халуун хоолоор үйлчилнэ.',
        }
      ]
    },
    routes: {
      title: 'Санал болгох маршрутууд',
      desc: 'Монгол орныхоо хамгийн үзэсгэлэнтэй газруудаар аялах бидний тусгайлан бэлтгэсэн маршрутуудтай танилцана уу.',
      showAll: 'Бүх маршрутыг үзэх',
      showLess: 'Хураангуйлах',
      bookRoute: 'Энэ маршрутыг захиалах',
      gallery: 'Зургийн цомог',
      items: [
        {
          title: 'Хөвсгөл далай',
          shortDesc: 'Монголын үзэсгэлэнт хойд бүс, цэнгэг уст нуур',
          details: 'Хөвсгөл нуур нь Монгол улсын хойд хэсэгт орших цэнгэг уст нуур юм. Байгалийн үзэсгэлэнт тогтоц, цэвэр агаар, тайван орчин таныг хүлээж байна. Энэхүү аяллаар бид нуурын эрэг дагуу морь унах, завиар зугаалах, цаатан ард түмний ахуй амьдралтай танилцах болно.',
          duration: '5 өдөр, 4 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Мөрөн', desc: 'Улаанбаатар хотоос Мөрөн хот руу нисэх эсвэл машинаар хөдөлнө. Мөрөн хотод ирж амарна.' },
            { day: 2, title: 'Мөрөн - Хөвсгөл нуур', desc: 'Хөвсгөл нуурын эрэг рүү хөдөлж, жуулчны баазад байрлана. Нуурын эрэг дагуу алхаж байгалийн сайхныг мэдэрнэ.' },
            { day: 3, title: 'Цаатан ард түмэнтэй танилцах', desc: 'Морь унаж тайга руу аялж, цаатан айлд зочилно. Цаа буга унаж зураг авхуулах боломжтой.' },
            { day: 4, title: 'Усан онгоцны аялал', desc: 'Хөвсгөл нуур дээгүүр усан онгоцоор аялж, Хүслийн хад зэрэг газруудаар зочилно.' },
            { day: 5, title: 'Буцах аялал', desc: 'Өглөөний цайны дараа Мөрөн хот руу хөдөлж, цаашлаад Улаанбаатар хот руу буцна.' }
          ]
        },
        {
          title: 'Говь гурван сайхан',
          shortDesc: 'Элсэн манхан, тэмээн аялал, үлэг гүрвэлийн өлгий',
          details: 'Өмнөговь аймгийн нутагт орших Говь Гурван Сайхан байгалийн цогцолборт газар. Хонгорын элс, Ёлын ам, Баянзаг зэрэг байгалийн гайхамшгуудыг үзэх боломжтой. Тэмээн дээрээс говийн наран жаргахыг тольдох нь таны амьдралын хамгийн сайхан дурсамжуудын нэг байх болно.',
          duration: '6 өдөр, 5 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Даланзадгад', desc: 'Өмнөговь аймгийн төв Даланзадгад хот руу хөдөлнө.' },
            { day: 2, title: 'Ёлын ам', desc: 'Говь Гурван Сайхан уулын Ёлын амаар аялна. Мөнх цэвдэг, зэрлэг амьтадтай танилцана.' },
            { day: 3, title: 'Хонгорын элс', desc: 'Монголын хамгийн том элсэн манхан болох Хонгорын элс рүү хөдөлнө.' },
            { day: 4, title: 'Тэмээн аялал', desc: 'Элсэн манхан дунд тэмээ унаж аялна. Говийн наран жаргахыг харна.' },
            { day: 5, title: 'Баянзаг', desc: 'Үлэг гүрвэлийн өлгий нутаг Баянзагаар аялна. Улаан шаварлаг хавцалтай танилцана.' },
            { day: 6, title: 'Буцах аялал', desc: 'Улаанбаатар хот руу буцах аялал.' }
          ]
        },
        {
          title: 'Алтай таван богд',
          shortDesc: 'Монголын хамгийн өндөр оргил, мөнх цаст уулс',
          details: 'Баян-Өлгий аймагт орших Алтай Таван Богд уул нь Монгол орны хамгийн өндөр цэг юм. Мөнх цаст оргилууд, Потанины мөсөн гол, казах ард түмний өвөрмөц соёл, бүргэдийн ан зэргийг үзэж сонирхох гайхалтай аялал.',
          duration: '8 өдөр, 7 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Өлгий', desc: 'Баян-Өлгий аймаг руу ниснэ. Өлгий хоттой танилцана.' },
            { day: 2, title: 'Цагаан гол', desc: 'Алтай Таван Богдын байгалийн цогцолборт газар руу хөдөлж, Цагаан голын хөндийд буудаллана.' },
            { day: 3, title: 'Потанины мөсөн гол', desc: 'Морьтой эсвэл явган аялал хийж Потанины мөсөн гол дээр очно.' },
            { day: 4, title: 'Малчин оргил', desc: 'Малчин оргил руу авиралт хийнэ (сонголтоор). Эсвэл бааз дээрээ амарна.' },
            { day: 5, title: 'Хотон, Хурган нуур', desc: 'Үзэсгэлэнт Хотон, Хурган нуурын эрэг рүү хөдөлнө.' },
            { day: 6, title: 'Казах айлд зочлох', desc: 'Нутгийн казах айлд зочилж, бүргэдийн ан болон үндэсний соёлтой танилцана.' },
            { day: 7, title: 'Өлгий хот', desc: 'Өлгий хот руу буцаж ирнэ. Нутгийн зах, музейгээр орно.' },
            { day: 8, title: 'Буцах аялал', desc: 'Улаанбаатар хот руу ниснэ.' }
          ]
        },
        {
          title: 'Тэрэлж & Цонжин Болдог',
          shortDesc: 'Улаанбаатар хоттой ойр байгалийн үзэсгэлэн',
          details: 'Горхи-Тэрэлжийн байгалийн цогцолборт газар нь нийслэл хотоос холгүй орших амралт, аялал жуулчлалын гол бүс юм. Мэлхий хад, Арьяабал хийд болон Чингис хааны морьт хөшөө цогцолбортой танилцах амралтын өдрүүдийн богино хугацааны аялал.',
          duration: '2 өдөр, 1 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Тэрэлж', desc: 'Улаанбаатар хотоос хөдөлж Тэрэлжид очно. Мэлхий хад, Арьяабал хийдээр зочилно.' },
            { day: 2, title: 'Цонжин Болдог - Улаанбаатар', desc: 'Чингис хааны морьт хөшөө цогцолбороор зочилж, Улаанбаатар хот руу буцна.' }
          ]
        },
        {
          title: 'Орхоны хөндий & Улаан цутгалан',
          shortDesc: 'Түүхэн дурсгалт газар, хүрхрээ',
          details: 'Өвөрхангай аймгийн нутагт орших Орхоны хөндийн соёлын дурсгалт газар болон Улаан цутгалан хүрхрээ. Эртний нийслэл Хархорум хотын туурь, Эрдэнэзуу хийдтэй танилцаж, морь унах, байгалийн сайханд амрах аялал.',
          duration: '4 өдөр, 3 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Хархорум', desc: 'Эртний нийслэл Хархорум хотын туурь, Эрдэнэзуу хийдтэй танилцана.' },
            { day: 2, title: 'Орхоны хөндий', desc: 'Орхоны хөндий рүү хөдөлж, байгалийн сайханд амарна.' },
            { day: 3, title: 'Улаан цутгалан', desc: 'Улаан цутгалан хүрхрээг үзэж сонирхоно. Морь унах боломжтой.' },
            { day: 4, title: 'Буцах аялал', desc: 'Улаанбаатар хот руу буцах аялал.' }
          ]
        },
        {
          title: 'Тайхар чулуу & Тэрхийн цагаан нуур',
          shortDesc: 'Галт уулын тогтоц, байгалийн өвөрмөц тогтоц',
          details: 'Архангай аймгийн нутаг дахь байгалийн үзэсгэлэнт газрууд. Хоргын тогоо галт уул, Тэрхийн цагаан нуур, Чулуутын голын хавцал, Тайхар чулуу зэрэг байгалийн өвөрмөц тогтоц бүхий газруудаар аялна.',
          duration: '5 өдөр, 4 шөнө',
          itinerary: [
            { day: 1, title: 'Улаанбаатар - Тайхар чулуу', desc: 'Архангай аймаг руу хөдөлж, Тайхар чулууг үзэж сонирхоно.' },
            { day: 2, title: 'Чулуутын гол', desc: 'Чулуутын голын хавцлаар аялна.' },
            { day: 3, title: 'Тэрхийн цагаан нуур', desc: 'Тэрхийн цагаан нуурын эрэгт очиж буудаллана.' },
            { day: 4, title: 'Хоргын тогоо', desc: 'Хоргын тогоо галт уул руу алхалт хийнэ.' },
            { day: 5, title: 'Буцах аялал', desc: 'Улаанбаатар хот руу буцах аялал.' }
          ]
        }
      ]
    },
    bookingForm: {
      title: 'Захиалгын хуудас',
      name: 'Нэр',
      firstName: 'Овог',
      lastName: 'Нэр',
      email: 'И-мэйл',
      country: 'Улс',
      tour: 'Аялал',
      participants: 'Оролцогчдын тоо',
      message: 'Зурвас',
      send: 'Илгээх',
      success: 'Таны захиалга амжилттай илгээгдлээ. Бид тун удахгүй холбогдох болно.',
      selectCountry: 'Улсаа сонгоно уу'
    },
    footer: {
      desc: 'Бид танд Монгол орныхоо үзэсгэлэнт байгальд тав тухтай, аюулгүй, мартагдашгүй дурсамж үлдээх аяллыг санал болгож байна.',
      linksTitle: 'Холбоосууд',
      about: 'Бидний тухай',
      routes: 'Маршрутууд',
      terms: 'Үйлчилгээний нөхцөл',
      faq: 'Түгээмэл асуултууд',
      contactTitle: 'Холбоо барих',
      address: 'Улаанбаатар хот, Сүхбаатар дүүрэг, 1-р хороо',
      rights: 'Бүх эрх хуулиар хамгаалагдсан.',
    }
  },
  en: {
    nav: {
      about: 'About Us',
      advantages: 'Advantages',
      routes: 'Routes',
      contact: 'Contact',
      book: 'Book Now',
    },
    hero: {
      title1: 'Experience Nature with',
      title2: '',
      desc: 'We offer you the opportunity to travel comfortably, safely, and memorably through the beautiful landscapes of Mongolia.',
      start: 'Start Journey',
    },
    about: {
      title: 'About Us',
      desc: 'Camporay was founded with the goal of introducing the beautiful nature of Mongolia to domestic and foreign tourists and providing comfortable and safe travel services. We organize trips that meet the needs of every traveler and leave unforgettable memories.',
      stats: [
        { value: '10+', label: 'Years of Experience' },
        { value: '5000+', label: 'Happy Travelers' },
        { value: '50+', label: 'Travel Routes' },
      ]
    },
    advantages: {
      title: 'Why Camporay?',
      desc: 'We focus on making your journey not just a trip from one place to another, but a true vacation and a moment to create memories.',
      items: [
        {
          title: 'Comfortable Travel',
          desc: 'We meet all your travel needs and make you feel maximum comfort even in the middle of nature.',
        },
        {
          title: 'Professional Guides',
          desc: 'Experienced guides with deep local knowledge will serve you.',
        },
        {
          title: 'Safety First',
          desc: 'We prioritize your safety throughout the trip and provide reliable vehicles and equipment.',
        },
        {
          title: 'Delicious Meals',
          desc: 'We serve healthy, tasty, and nutritious hot meals throughout the trip.',
        }
      ]
    },
    routes: {
      title: 'Recommended Routes',
      desc: 'Explore our specially prepared routes to travel through the most beautiful places in Mongolia.',
      showAll: 'View All Routes',
      showLess: 'Show Less',
      bookRoute: 'Book This Route',
      gallery: 'Gallery',
      items: [
        {
          title: 'Lake Khuvsgul',
          shortDesc: 'Beautiful northern region of Mongolia, freshwater lake',
          details: 'Lake Khuvsgul is a freshwater lake located in the northern part of Mongolia. Beautiful natural formations, fresh air, and a peaceful environment await you. On this trip, we will ride horses along the lake shore, take a boat ride, and get acquainted with the life of the Tsaatan people.',
          duration: '5 days, 4 nights',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Murun', desc: 'Fly or drive from Ulaanbaatar to Murun city. Arrive and rest.' },
            { day: 2, title: 'Murun - Lake Khuvsgul', desc: 'Head to the shore of Lake Khuvsgul and stay at a tourist camp. Walk along the lake and enjoy nature.' },
            { day: 3, title: 'Visiting Tsaatan people', desc: 'Ride horses to the taiga and visit a Tsaatan (reindeer herder) family. Take photos riding reindeers.' },
            { day: 4, title: 'Boat trip', desc: 'Take a boat trip on Lake Khuvsgul and visit places like Wishing Rock.' },
            { day: 5, title: 'Return journey', desc: 'After breakfast, head to Murun city and then return to Ulaanbaatar.' }
          ]
        },
        {
          title: 'Gobi Gurvan Saikhan',
          shortDesc: 'Sand dunes, camel trekking, cradle of dinosaurs',
          details: 'Gobi Gurvan Saikhan National Park located in Umnugovi province. You can see natural wonders such as Khongor sand dunes, Yol Valley, and Bayanzag. Watching the Gobi sunset from a camel will be one of the best memories of your life.',
          duration: '6 days, 5 nights',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Dalanzadgad', desc: 'Head to Dalanzadgad, the center of Umnugovi province.' },
            { day: 2, title: 'Yol Valley', desc: 'Travel through Yol Valley in Gobi Gurvan Saikhan. See permafrost and wild animals.' },
            { day: 3, title: 'Khongor Sand Dunes', desc: 'Head to Khongor Sand Dunes, the largest sand dunes in Mongolia.' },
            { day: 4, title: 'Camel trekking', desc: 'Ride camels through the sand dunes. Watch the Gobi sunset.' },
            { day: 5, title: 'Bayanzag', desc: 'Travel to Bayanzag, the cradle of dinosaurs. Explore the red clay cliffs.' },
            { day: 6, title: 'Return journey', desc: 'Return trip to Ulaanbaatar.' }
          ]
        },
        {
          title: 'Altai Tavan Bogd',
          shortDesc: 'The highest peak of Mongolia, snow-capped mountains',
          details: 'Altai Tavan Bogd mountain located in Bayan-Ulgii province is the highest point in Mongolia. A wonderful trip to see snow-capped peaks, Potanin glacier, unique culture of Kazakh people, and eagle hunting.',
          duration: '8 days, 7 nights',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Ulgii', desc: 'Fly to Bayan-Ulgii province. Explore Ulgii city.' },
            { day: 2, title: 'Tsagaan River', desc: 'Head to Altai Tavan Bogd National Park and camp in the Tsagaan River valley.' },
            { day: 3, title: 'Potanin Glacier', desc: 'Hike or ride horses to the Potanin Glacier.' },
            { day: 4, title: 'Malchin Peak', desc: 'Climb Malchin Peak (optional). Or rest at the base camp.' },
            { day: 5, title: 'Khoton, Khurgan Lakes', desc: 'Head to the shores of the beautiful Khoton and Khurgan lakes.' },
            { day: 6, title: 'Visiting a Kazakh family', desc: 'Visit a local Kazakh family and learn about eagle hunting and traditional culture.' },
            { day: 7, title: 'Ulgii city', desc: 'Return to Ulgii city. Visit the local market and museum.' },
            { day: 8, title: 'Return journey', desc: 'Fly back to Ulaanbaatar.' }
          ]
        },
        {
          title: 'Terelj & Tsonjin Boldog',
          shortDesc: 'Natural beauty close to Ulaanbaatar city',
          details: 'Gorkhi-Terelj National Park is a main recreation and tourism area located not far from the capital city. A short weekend trip to visit Turtle Rock, Aryabal Monastery, and the Genghis Khan Equestrian Statue Complex.',
          duration: '2 days, 1 night',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Terelj', desc: 'Depart from Ulaanbaatar and arrive in Terelj. Visit Turtle Rock and Aryabal Monastery.' },
            { day: 2, title: 'Tsonjin Boldog - Ulaanbaatar', desc: 'Visit the Genghis Khan Equestrian Statue Complex and return to Ulaanbaatar.' }
          ]
        },
        {
          title: 'Orkhon Valley & Ulaan Tsutgalan',
          shortDesc: 'Historical site, waterfall',
          details: 'Orkhon Valley Cultural Landscape and Ulaan Tsutgalan Waterfall located in Uvurkhangai province. A trip to visit the ruins of the ancient capital Kharkhorum, Erdene Zuu Monastery, ride horses, and relax in beautiful nature.',
          duration: '4 days, 3 nights',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Kharkhorum', desc: 'Explore the ruins of the ancient capital Kharkhorum and Erdene Zuu Monastery.' },
            { day: 2, title: 'Orkhon Valley', desc: 'Head to the Orkhon Valley and relax in beautiful nature.' },
            { day: 3, title: 'Ulaan Tsutgalan', desc: 'Visit the Ulaan Tsutgalan waterfall. Horse riding is available.' },
            { day: 4, title: 'Return journey', desc: 'Return trip to Ulaanbaatar.' }
          ]
        },
        {
          title: 'Taikhar Rock & Terkhiin Tsagaan Lake',
          shortDesc: 'Volcanic formation, unique natural formation',
          details: 'Beautiful natural places in Arkhangai province. Travel through places with unique natural formations such as Khorgo crater volcano, Terkhiin Tsagaan Lake, Chuluut river canyon, and Taikhar rock.',
          duration: '5 days, 4 nights',
          itinerary: [
            { day: 1, title: 'Ulaanbaatar - Taikhar Rock', desc: 'Head to Arkhangai province and visit Taikhar Rock.' },
            { day: 2, title: 'Chuluut River', desc: 'Travel through the Chuluut River canyon.' },
            { day: 3, title: 'Terkhiin Tsagaan Lake', desc: 'Camp on the shore of Terkhiin Tsagaan Lake.' },
            { day: 4, title: 'Khorgo Crater', desc: 'Hike to the Khorgo crater volcano.' },
            { day: 5, title: 'Return journey', desc: 'Return trip to Ulaanbaatar.' }
          ]
        }
      ]
    },
    bookingForm: {
      title: 'Booking form',
      name: 'Name',
      firstName: 'First',
      lastName: 'Last',
      email: 'Email',
      country: 'Country',
      tour: 'Tour',
      participants: 'Number of participants',
      message: 'Message',
      send: 'Send form',
      success: 'Your booking has been successfully sent. We will contact you shortly.',
      selectCountry: 'Select your country'
    },
    footer: {
      desc: 'We offer you a comfortable, safe, and memorable trip to the beautiful nature of Mongolia.',
      linksTitle: 'Links',
      about: 'About Us',
      routes: 'Routes',
      terms: 'Terms of Service',
      faq: 'FAQ',
      contactTitle: 'Contact Us',
      address: 'Ulaanbaatar city, Sukhbaatar district, 1st khoroo',
      rights: 'All rights reserved.',
    }
  },
  ko: {
    nav: {
      about: '회사 소개',
      advantages: '장점',
      routes: '여행 코스',
      contact: '연락처',
      book: '예약하기',
    },
    hero: {
      title1: '자연의 아름다움을',
      title2: '와 함께',
      desc: '몽골의 아름다운 풍경을 편안하고 안전하며 기억에 남게 여행할 수 있는 기회를 제공합니다.',
      start: '여행 시작하기',
    },
    about: {
      title: '회사 소개',
      desc: 'Camporay는 몽골의 아름다운 자연을 국내외 관광객에게 소개하고 편안하고 안전한 여행 서비스를 제공하는 것을 목표로 설립되었습니다. 우리는 모든 여행자의 요구를 충족시키고 잊을 수 없는 추억을 남기는 여행을 조직합니다.',
      stats: [
        { value: '10+', label: '년의 경험' },
        { value: '5000+', label: '행복한 여행자' },
        { value: '50+', label: '여행 코스' },
      ]
    },
    advantages: {
      title: '왜 Camporay인가요?',
      desc: '우리는 당신의 여행이 단순히 한 장소에서 다른 장소로 이동하는 것이 아니라 진정한 휴식과 추억을 만드는 순간이 되도록 집중합니다.',
      items: [
        {
          title: '편안한 여행',
          desc: '여행의 모든 요구를 충족시키고 자연 속에서도 최고의 편안함을 느끼게 해드립니다.',
        },
        {
          title: '전문 가이드',
          desc: '다년간의 경험과 깊은 현지 지식을 갖춘 가이드가 서비스를 제공합니다.',
        },
        {
          title: '안전 제일',
          desc: '여행 내내 고객의 안전을 최우선으로 생각하며 신뢰할 수 있는 차량과 장비를 제공합니다.',
        },
        {
          title: '맛있는 식사',
          desc: '여행 내내 건강하고 맛있고 영양가 있는 따뜻한 식사를 제공합니다.',
        }
      ]
    },
    routes: {
      title: '추천 여행 코스',
      desc: '몽골에서 가장 아름다운 곳을 여행하기 위해 특별히 준비된 코스를 탐색해보세요.',
      showAll: '모든 코스 보기',
      showLess: '간단히 보기',
      bookRoute: '이 코스 예약하기',
      gallery: '갤러리',
      items: [
        {
          title: '홉스골 호수',
          shortDesc: '몽골의 아름다운 북부 지역, 담수호',
          details: '홉스골 호수는 몽골 북부에 위치한 담수호입니다. 아름다운 자연 환경, 맑은 공기, 평화로운 환경이 여러분을 기다립니다. 이 여행에서는 호숫가를 따라 말을 타고, 보트를 타며, 차탕족의 삶을 알아볼 것입니다.',
          duration: '5일 4박',
          itinerary: [
            { day: 1, title: '울란바토르 - 무릉', desc: '울란바토르에서 무릉시로 비행기나 차로 이동합니다. 도착 후 휴식합니다.' },
            { day: 2, title: '무릉 - 홉스골 호수', desc: '홉스골 호숫가로 이동하여 투어리스트 캠프에 머뭅니다. 호숫가를 산책하며 자연을 즐깁니다.' },
            { day: 3, title: '차탕족 방문', desc: '말을 타고 타이가로 이동하여 차탕족(순록 유목민) 가족을 방문합니다. 순록을 타고 사진을 찍습니다.' },
            { day: 4, title: '보트 여행', desc: '홉스골 호수에서 보트를 타고 소원 바위 같은 곳을 방문합니다.' },
            { day: 5, title: '귀환', desc: '아침 식사 후 무릉시로 이동한 다음 울란바토르로 돌아옵니다.' }
          ]
        },
        {
          title: '고비 구르반 사이칸',
          shortDesc: '모래 언덕, 낙타 트레킹, 공룡의 요람',
          details: '우므느고비 지방에 위치한 고비 구르반 사이칸 국립공원. 홍고르 모래 언덕, 욜 계곡, 바얀작과 같은 자연의 경이로움을 볼 수 있습니다. 낙타 위에서 고비의 일몰을 보는 것은 인생 최고의 추억 중 하나가 될 것입니다.',
          duration: '6일 5박',
          itinerary: [
            { day: 1, title: '울란바토르 - 달란자드가드', desc: '우므느고비 지방의 중심지인 달란자드가드로 이동합니다.' },
            { day: 2, title: '욜 계곡', desc: '고비 구르반 사이칸의 욜 계곡을 여행합니다. 영구 동토층과 야생 동물을 봅니다.' },
            { day: 3, title: '홍고르 모래 언덕', desc: '몽골에서 가장 큰 모래 언덕인 홍고르 모래 언덕으로 이동합니다.' },
            { day: 4, title: '낙타 트레킹', desc: '모래 언덕을 가로질러 낙타를 탑니다. 고비의 일몰을 감상합니다.' },
            { day: 5, title: '바얀작', desc: '공룡의 요람인 바얀작으로 여행합니다. 붉은 점토 절벽을 탐험합니다.' },
            { day: 6, title: '귀환', desc: '울란바토르로 돌아오는 여행입니다.' }
          ]
        },
        {
          title: '알타이 타반 보그드',
          shortDesc: '몽골 최고봉, 만년설 산',
          details: '바얀울기 지방에 위치한 알타이 타반 보그드 산은 몽골에서 가장 높은 곳입니다. 만년설 봉우리, 포타닌 빙하, 카자흐족의 독특한 문화, 독수리 사냥을 볼 수 있는 멋진 여행입니다.',
          duration: '8일 7박',
          itinerary: [
            { day: 1, title: '울란바토르 - 울기', desc: '바얀울기 지방으로 비행합니다. 울기 시를 탐험합니다.' },
            { day: 2, title: '차강 강', desc: '알타이 타반 보그드 국립공원으로 이동하여 차강 강 계곡에 캠프를 칩니다.' },
            { day: 3, title: '포타닌 빙하', desc: '포타닌 빙하까지 하이킹하거나 말을 탑니다.' },
            { day: 4, title: '말친 봉우리', desc: '말친 봉우리를 등반합니다 (선택 사항). 또는 베이스 캠프에서 휴식합니다.' },
            { day: 5, title: '호톤, 후르간 호수', desc: '아름다운 호톤 호수와 후르간 호숫가로 이동합니다.' },
            { day: 6, title: '카자흐족 가족 방문', desc: '현지 카자흐족 가족을 방문하여 독수리 사냥과 전통 문화에 대해 배웁니다.' },
            { day: 7, title: '울기 시', desc: '울기 시로 돌아옵니다. 현지 시장과 박물관을 방문합니다.' },
            { day: 8, title: '귀환', desc: '울란바토르로 비행기를 타고 돌아옵니다.' }
          ]
        },
        {
          title: '테렐지 & 촌진 볼독',
          shortDesc: '울란바토르 시와 가까운 자연의 아름다움',
          details: '고르히-테렐지 국립공원은 수도에서 멀지 않은 주요 휴양 및 관광 지역입니다. 거북 바위, 아리야발 사원, 칭기즈칸 기마상 단지를 방문하는 짧은 주말 여행입니다.',
          duration: '2일 1박',
          itinerary: [
            { day: 1, title: '울란바토르 - 테렐지', desc: '울란바토르에서 출발하여 테렐지에 도착합니다. 거북 바위와 아리야발 사원을 방문합니다.' },
            { day: 2, title: '촌진 볼독 - 울란바토르', desc: '칭기즈칸 기마상 단지를 방문하고 울란바토르로 돌아옵니다.' }
          ]
        },
        {
          title: '오르혼 계곡 & 울란 추트갈란',
          shortDesc: '역사적 유적지, 폭포',
          details: '우부르항가이 지방에 위치한 오르혼 계곡 문화 경관과 울란 추트갈란 폭포. 고대 수도 하르호룸의 유적지, 에르데네 조 사원을 방문하고 말을 타며 아름다운 자연에서 휴식을 취하는 여행입니다.',
          duration: '4일 3박',
          itinerary: [
            { day: 1, title: '울란바토르 - 하르호룸', desc: '고대 수도 하르호룸의 유적지와 에르데네 조 사원을 탐험합니다.' },
            { day: 2, title: '오르혼 계곡', desc: '오르혼 계곡으로 이동하여 아름다운 자연 속에서 휴식을 취합니다.' },
            { day: 3, title: '울란 추트갈란', desc: '울란 추트갈란 폭포를 방문합니다. 승마가 가능합니다.' },
            { day: 4, title: '귀환', desc: '울란바토르로 돌아오는 여행입니다.' }
          ]
        },
        {
          title: '타이하르 바위 & 테르힝 차강 호수',
          shortDesc: '화산 지형, 독특한 자연 지형',
          details: '아르항가이 지방의 아름다운 자연 명소. 호르고 분화구 화산, 테르힝 차강 호수, 출루트 강 협곡, 타이하르 바위 등 독특한 자연 지형을 가진 곳을 여행합니다.',
          duration: '5일 4박',
          itinerary: [
            { day: 1, title: '울란바토르 - 타이하르 바위', desc: '아르항가이 지방으로 이동하여 타이하르 바위를 방문합니다.' },
            { day: 2, title: '출루트 강', desc: '출루트 강 협곡을 여행합니다.' },
            { day: 3, title: '테르힝 차강 호수', desc: '테르힝 차강 호숫가에 캠프를 칩니다.' },
            { day: 4, title: '호르고 분화구', desc: '호르고 분화구 화산까지 하이킹합니다.' },
            { day: 5, title: '귀환', desc: '울란바토르로 돌아오는 여행입니다.' }
          ]
        }
      ]
    },
    bookingForm: {
      title: '예약 양식',
      name: '이름',
      firstName: '성',
      lastName: '이름',
      email: '이메일',
      country: '국가',
      tour: '투어',
      participants: '참가자 수',
      message: '메시지',
      send: '양식 보내기',
      success: '예약이 성공적으로 전송되었습니다. 곧 연락드리겠습니다.',
      selectCountry: '국가를 선택하세요'
    },
    footer: {
      desc: '몽골의 아름다운 자연으로 편안하고 안전하며 기억에 남는 여행을 제공합니다.',
      linksTitle: '링크',
      about: '회사 소개',
      routes: '여행 코스',
      terms: '서비스 약관',
      faq: '자주 묻는 질문',
      contactTitle: '연락처',
      address: '울란바토르시, 수흐바타르구, 1동',
      rights: '모든 권리 보유.',
    }
  }
};

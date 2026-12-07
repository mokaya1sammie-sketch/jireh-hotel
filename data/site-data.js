const SITE_DATA = {
  whatsappNumber: "254740870507",
  displayPhone: "0740 870 507",

  ui: {
    en: {
      eyebrow: "OPEN 24/7 • BUSIA TOWN",
      heroTitle: "Delicious & Quality Meals Served 24/7",
      tagline: "Fresh • Tasty • Quality • Served Daily",
      welcome: "Welcome — Karibu Sana • Takeaways Boxed + KES 20",
      badgeTop: "24/7",
      badgeBottom: "FRESH",
      callBtn: "Call 0740 870 507",
      menuCtaBtn: "Explore Menu",
      storyEyebrow: "A TRUSTED KITCHEN IN BUSIA",
      storyTitle: "Hearty Kenyan Classics & Fast 24/7 Service",
      storyText:
        "Whether you are dining in, grabbing a late-night takeaway box (+ KES 20), or passing through Busia Town, Jireh Hotel serves freshly prepared meals, grilled chicken, Lake Victoria fish, and natural fruit juices around the clock.",
      promoShopEyebrow: "SISTER BUSINESS • BUSIA TOWN",
      promoShopTitle: "Wholesale & Retail Foodstuffs",
      promoShopSub: "Bulk sacks, bales & daily household staples at a separate Busia shop.",
      promoShopBtn: "Inquire Prices",
      promoMpesaEyebrow: "SISTER BUSINESS • BUSIA TOWN",
      promoMpesaTitle: "Jireh M-Pesa Shop",
      promoMpesaSub: "Fast deposits, withdrawals & reliable float at our Busia M-Pesa outlet.",
      promoMpesaBtn: "Check Float",
      menuEyebrow: "JIREH HOTEL MENU",
      menuHeading: "Our Full Menu",
      allTab: "All Dishes",
      searchPlaceholder: "Search dishes, drinks, or Swahili names...",
      clearSearch: "Clear",
      noResults: "No matching dishes found. Try another name or tap All Dishes.",
      featuredEyebrow: "CHEF'S PICK • 24/7",
      featuredTitle: "Fresh Fish & Golden Chicken",
      featuredText: "Prepared hot to order with Ugali, Pilau, Mukimo, or Chips.",
      locationsEyebrow: "3 SEPARATE BRANCHES",
      locationsHeading: "Our 3 Locations in Busia Town",
      locationsSub:
        "Three distinct locations across Busia Town serving your meals, wholesale/retail groceries, and M-Pesa needs.",
      mapsComingSoon: "Google Maps pin coming soon",
      openMapsBtn: "Open in Google Maps",
      feedbackTitle: "Customer Feedback",
      feedbackText:
        "How was your meal or service today? Tap below to message our team directly on WhatsApp.",
      feedbackBtn: "Send Feedback via WhatsApp",
      feedbackWaMsg:
        "Hello Jireh Hotel Busia, I would like to share feedback about my visit: ",
      orderBtn: "Order",
      footerText: "© 2026 Jireh Hotel & Enterprises • Busia Town • 0740 870 507"
    },
    sw: {
      eyebrow: "WAZI SAA 24/7 • MJINI BUSIA",
      heroTitle: "Chakula Kitamu na Bora Kinachopikwa Saa 24/7",
      tagline: "Chakula Kibichi • Kitamu • Bora • Kila Siku",
      welcome: "Karibu Sana • Takeaway Kasha + KES 20",
      badgeTop: "24/7",
      badgeBottom: "FRESH",
      callBtn: "Piga 0740 870 507",
      menuCtaBtn: "Tazama Menyu",
      storyEyebrow: "JIKO LINALOAMINIKA BUSIA",
      storyTitle: "Vyakula Halisi na Huduma ya Haraka Saa 24/7",
      storyText:
        "Iwe unakula hapo hapo, unabeba takeaway (+ KES 20), au uko safarini mjini Busia, Jireh Hotel inakuandalia vyakula vipya, kuku, samaki freshi, na juisi za matunda usiku na mchana.",
      promoShopEyebrow: "BIASHARA NDUGU • MJINI BUSIA",
      promoShopTitle: "Duka la Vyakula Jumla & Rejareja",
      promoShopSub: "Magunia, belo na bidhaa za nyumbani katika tawi letu la duka Busia.",
      promoShopBtn: "Uliza Bei",
      promoMpesaEyebrow: "BIASHARA NDUGU • MJINI BUSIA",
      promoMpesaTitle: "Duka la Jireh M-Pesa",
      promoMpesaSub: "Weka na toa pesa haraka ukiwa na float ya uhakika mjini Busia.",
      promoMpesaBtn: "Uliza Float",
      menuEyebrow: "MENYU YA JIREH HOTEL",
      menuHeading: "Menyu Yetu Kamili",
      allTab: "Vyakula Vyote",
      searchPlaceholder: "Tafuta chakula, kinywaji, au jina la Kiingereza...",
      clearSearch: "Futa",
      noResults: "Hakuna chakula kilichopatikana. Jaribu jina lingine.",
      featuredEyebrow: "CHAGUO LA MPISHI • 24/7",
      featuredTitle: "Samaki Freshi & Kuku Mtamu",
      featuredText: "Vinapikwa moto kwa oda pamoja na Ugali, Pilau, Mukimo, au Chips.",
      locationsEyebrow: "MATAWI 3 TOFAUTI",
      locationsHeading: "Matawi Yetu 3 Mjini Busia",
      locationsSub:
        "Maeneo matatu tofauti mjini Busia kwa chakula, bidhaa za jumla/rejareja, na huduma za M-Pesa.",
      mapsComingSoon: "Ramani ya Google Maps inakuja hivi karibuni",
      openMapsBtn: "Fungua Kwenye Google Maps",
      feedbackTitle: "Maoni ya Wateja",
      feedbackText:
        "Umefurahia chakula au huduma zetu leo? Bonyeza hapa kutuma maoni yako moja kwa moja WhatsApp.",
      feedbackBtn: "Tuma Maoni WhatsApp",
      feedbackWaMsg:
        "Habari Jireh Hotel Busia, ningependa kutoa maoni kuhusu huduma zenu: ",
      orderBtn: "Agiza",
      footerText: "© 2026 Jireh Hotel & Enterprises • Mjini Busia • 0740 870 507"
    }
  },

  // 4-Tile Visual Promo Row (swap image: "" with "assets/photo.jpg" once received)
  promoTiles: [
    {
      id: "tile-pilau",
      targetCategory: "main-dishes",
      art: "pilau",
      image: "",
      tone: "tile-gold",
      price: "KES 200",
      en: { title: "Spiced Pilau", sub: "Hot & Aromatic" },
      sw: { title: "Pilau Tamu", sub: "Moto & Yenye Harufu" }
    },
    {
      id: "tile-chicken",
      targetCategory: "main-dishes",
      art: "chicken",
      image: "",
      tone: "tile-ember",
      price: "From KES 400",
      en: { title: "Golden Chicken", sub: "1/4 • 1/2 • Full" },
      sw: { title: "Kuku Mtamu", sub: "Robo • Nusu • Mzima" }
    },
    {
      id: "tile-fish",
      targetCategory: "main-dishes",
      art: "fish",
      image: "",
      tone: "tile-emerald",
      price: "KES 400",
      en: { title: "Fresh Fish", sub: "Fry • Curry • Steamed" },
      sw: { title: "Samaki Freshi", sub: "Kukaanga • Mchuzi" }
    },
    {
      id: "tile-juice",
      targetCategory: "fresh-juice",
      art: "juice",
      image: "",
      tone: "tile-amber",
      price: "From KES 100",
      en: { title: "Fresh Juice", sub: "Passion • Mango • Mix" },
      sw: { title: "Juisi Freshi", sub: "Passion • Embe • Mix" }
    }
  ],

  categories: [
    {
      id: "main-dishes",
      title: { en: "Main Dishes", sw: "Vyakula Vikuu" },
      items: [
        { en: "Chips Plain", sw: "Chips Kavu", price: "KES 200", tag: "", image: "" },
        { en: "Chips Masala", sw: "Chips Masala", price: "KES 250", tag: "Popular", image: "" },
        { en: "Bhajia Full", sw: "Bhajia Full", price: "KES 200", tag: "", image: "" },
        { en: "Chicken Full", sw: "Kuku Mzima (Full)", price: "KES 1,600", tag: "Share", image: "" },
        { en: "Chicken 1/2", sw: "Kuku Nusu (1/2)", price: "KES 800", tag: "", image: "" },
        { en: "Chicken 1/4", sw: "Kuku Robo (1/4)", price: "KES 400", tag: "Popular", image: "" },
        { en: "Ugali", sw: "Ugali Mweupe", price: "KES 50", tag: "", image: "" },
        { en: "Ugali Brown", sw: "Ugali wa Wimbi / Brown", price: "KES 70", tag: "", image: "" },
        { en: "Mukimo", sw: "Mukimo", price: "KES 100", tag: "", image: "" },
        { en: "Nduma", sw: "Nduma", price: "KES 50", tag: "", image: "" },
        { en: "Managu", sw: "Managu", price: "KES 100", tag: "", image: "" },
        { en: "Pilau Plain", sw: "Pilau", price: "KES 200", tag: "Hot", image: "" },
        { en: "Fish Fry / Fish Curry", sw: "Samaki Kukaanga / Mchuzi", price: "KES 400", tag: "Fresh", image: "" },
        { en: "Steamed Fish", sw: "Samaki wa Mvuke", price: "KES 400", tag: "", image: "" },
        { en: "Beef Stew / Wet Fry", sw: "Nyama ya Ng'ombe (Mchuzi / Wet Fry)", price: "KES 200", tag: "", image: "" },
        { en: "Beef Fry", sw: "Nyama ya Ng'ombe (Kukaanga)", price: "KES 250", tag: "Popular", image: "" },
        { en: "Matumbo Wet Fry / Stew", sw: "Matumbo (Mchuzi / Wet Fry)", price: "KES 150", tag: "", image: "" },
        { en: "Matumbo Fry", sw: "Matumbo (Kukaanga)", price: "KES 200", tag: "", image: "" },
        { en: "Matoke", sw: "Matoke", price: "KES 100", tag: "", image: "" },
        { en: "Beans", sw: "Maharagwe", price: "KES 50", tag: "", image: "" },
        { en: "Rice", sw: "Wali", price: "KES 50", tag: "", image: "" },
        { en: "Githeri", sw: "Githeri", price: "KES 70", tag: "", image: "" }
      ]
    },
    {
      id: "veges",
      title: { en: "Veges & Sides", sw: "Mboga & Supu" },
      items: [
        { en: "Managu", sw: "Managu", price: "KES 100", tag: "", image: "" },
        { en: "Sukuma", sw: "Sukuma Wiki", price: "KES 30", tag: "", image: "" },
        { en: "Cabbage", sw: "Kabichi", price: "KES 30", tag: "", image: "" },
        { en: "Kachumbari", sw: "Kachumbari", price: "KES 30", tag: "Fresh", image: "" },
        { en: "Soup", sw: "Supu", price: "KES 30", tag: "", image: "" },
        { en: "Bone Soup", sw: "Supu ya Mifupa", price: "KES 50", tag: "Hot", image: "" },
        { en: "Mlima", sw: "Mlima", price: "KES 100", tag: "", image: "" }
      ]
    },
    {
      id: "snacks",
      title: { en: "Snacks", sw: "Vitafunio" },
      items: [
        { en: "Andazi", sw: "Mandazi", price: "KES 20", tag: "", image: "" },
        { en: "Chapati", sw: "Chapati", price: "KES 30", tag: "Soft", image: "" },
        { en: "Samosa", sw: "Sambusa", price: "KES 50", tag: "", image: "" },
        { en: "Smokie", sw: "Smokie", price: "KES 50", tag: "", image: "" },
        { en: "Fried Egg", sw: "Yai la Kukaanga", price: "KES 40", tag: "", image: "" },
        { en: "Boiled Egg", sw: "Yai la Kuchemsha", price: "KES 40", tag: "", image: "" },
        { en: "Pancake", sw: "Pancake", price: "KES 100", tag: "", image: "" },
        { en: "Omelette", sw: "Omelette", price: "KES 150", tag: "", image: "" }
      ]
    },
    {
      id: "hot-beverages",
      title: { en: "Hot Beverages", sw: "Vinywaji Moto" },
      items: [
        { en: "White Tea", sw: "Chai ya Maziwa", price: "KES 50", tag: "24/7", image: "" },
        { en: "Black Tea", sw: "Chai Rangi", price: "KES 50", tag: "", image: "" },
        { en: "Lemon Tea", sw: "Chai ya Limao", price: "KES 70", tag: "", image: "" },
        { en: "Milk", sw: "Maziwa", price: "KES 100", tag: "", image: "" },
        { en: "Lemon Water", sw: "Maji ya Limao", price: "KES 50", tag: "", image: "" },
        { en: "Hot Water", sw: "Maji Moto", price: "KES 20", tag: "", image: "" },
        { en: "Chai Chungu", sw: "Chai Chungu", price: "KES 50", tag: "", image: "" },
        { en: "Chai Dawa", sw: "Chai Dawa", price: "KES 100", tag: "Popular", image: "" }
      ]
    },
    {
      id: "cold-beverages",
      title: { en: "Cold Beverages", sw: "Vinywaji Baridi" },
      items: [
        { en: "Soda 300ml", sw: "Soda 300ml", price: "KES 50", tag: "", image: "" },
        { en: "Soda 350ml Takeaway", sw: "Soda 350ml Takeaway", price: "KES 70", tag: "", image: "" },
        { en: "Soda 500ml Takeaway", sw: "Soda 500ml Takeaway", price: "KES 100", tag: "", image: "" },
        { en: "Dasani 500ml", sw: "Maji Dasani 500ml", price: "KES 50", tag: "", image: "" },
        { en: "Dasani 1L", sw: "Maji Dasani 1L", price: "KES 80", tag: "", image: "" },
        { en: "Keringet 1L", sw: "Maji Keringet 1L", price: "KES 130", tag: "", image: "" },
        { en: "Charged Energy Drink", sw: "Charged Energy Drink", price: "KES 70", tag: "", image: "" },
        { en: "Novida 300ml", sw: "Novida 300ml", price: "KES 70", tag: "", image: "" },
        { en: "Minute Maid 400ml", sw: "Minute Maid 400ml", price: "KES 80", tag: "", image: "" },
        { en: "Minute Maid 1L", sw: "Minute Maid 1L", price: "KES 160", tag: "", image: "" },
        { en: "Power Play 400ml", sw: "Power Play 400ml", price: "KES 90", tag: "", image: "" },
        { en: "Afia 500ml", sw: "Afia 500ml", price: "KES 100", tag: "", image: "" },
        { en: "Monster", sw: "Monster Energy", price: "KES 300", tag: "", image: "" },
        { en: "Delmonte", sw: "Delmonte", price: "KES 100", tag: "", image: "" }
      ]
    },
    {
      id: "fresh-juice",
      title: { en: "Fresh Juice", sw: "Juisi Freshi" },
      items: [
        { en: "Mocktail", sw: "Mocktail", price: "KES 150", tag: "Special", image: "" },
        { en: "Lemon", sw: "Juisi ya Limao", price: "KES 100", tag: "", image: "" },
        { en: "Fruit Salad", sw: "Saladi ya Matunda (Fruit Salad)", price: "KES 150", tag: "Popular", image: "" },
        { en: "Passion", sw: "Juisi ya Passion", price: "KES 100", tag: "", image: "" },
        { en: "Mango", sw: "Juisi ya Embe", price: "KES 100", tag: "", image: "" },
        { en: "Cocktail", sw: "Juisi ya Cocktail", price: "KES 150", tag: "Fresh", image: "" },
        { en: "Beetroot", sw: "Juisi ya Beetroot", price: "KES 150", tag: "", image: "" }
      ]
    }
  ],

  branches: [
    {
      id: "restaurant",
      theme: "branch-restaurant",
      mapsUrl: "",
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 1 • Flagship Restaurant",
        name: "Jireh Hotel (24/7 Restaurant)",
        location: "Busia Town (Main Restaurant Location)",
        hours: "Open 24 Hours, 7 Days a Week",
        highlights: [
          "Full Kenyan menu, roasted chicken, fresh fish & snacks",
          "Dine-in seating & fast boxed takeaways (+ KES 20)",
          "Freshly blended fruit juices & hot beverages 24/7"
        ],
        ctaLabel: "Call Restaurant",
        waText: "Hello Jireh Hotel Busia, I have a question about your restaurant: "
      },
      sw: {
        badge: "Tawi la 1 • Mgahawa Mkuu",
        name: "Jireh Hotel (Mgahawa 24/7)",
        location: "Mjini Busia (Eneo la Mgahawa)",
        hours: "Wazi Saa 24, Siku 7 za Wiki",
        highlights: [
          "Vyakula vyote vya moto, kuku, samaki freshi na vitafunio",
          "Kula hapo hapo au kubeba takeaway (+ KES 20)",
          "Juisi freshi za matunda na vinywaji moto saa 24/7"
        ],
        ctaLabel: "Piga Simu Mgahawani",
        waText: "Habari Jireh Hotel Busia, nina swali kuhusu mgahawa wenu: "
      }
    },
    {
      id: "wholesale-shop",
      theme: "branch-shop",
      mapsUrl: "",
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 2 • Sister Business",
        name: "Jireh Wholesale & Retail Foodstuff Shop",
        location: "Busia Town (Separate Shop Location)",
        hours: "Daily • Wholesale & Walk-In Retail",
        highlights: [
          "Maize flour, rice, sugar, beans, cooking oil & pantry staples",
          "Wholesale bale & sack prices for kiosks, hotels & schools",
          "Everyday retail packs for household shopping"
        ],
        ctaLabel: "Inquire Wholesale / Retail Prices",
        waText: "Hello Jireh Foodstuff Shop Busia, please share prices for: "
      },
      sw: {
        badge: "Tawi la 2 • Biashara Ndugu",
        name: "Duka la Jireh la Vyakula (Jumla & Rejareja)",
        location: "Mjini Busia (Eneo Tofauti la Duka)",
        hours: "Kila Siku • Jumla na Rejareja",
        highlights: [
          "Unga wa mahindi, mchele, sukari, maharagwe na mafuta ya kupikia",
          "Bei nafuu za jumla kwa wenye maduka, hoteli na taasisi",
          "Bidhaa za matumizi ya nyumbani kwa bei ya rejareja"
        ],
        ctaLabel: "Uliza Bei za Jumla / Rejareja",
        waText: "Habari Duka la Vyakula Jireh Busia, naomba bei za jumla/rejareja za: "
      }
    },
    {
      id: "mpesa-shop",
      theme: "branch-mpesa",
      mapsUrl: "",
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 3 • Sister Business",
        name: "Jireh M-Pesa Shop",
        location: "Busia Town (Separate M-Pesa Outlet)",
        hours: "Open Daily • Reliable Float",
        highlights: [
          "Fast M-Pesa deposits & cash withdrawals",
          "High-float capacity for traders, kiosks & travelers",
          "Airtime, Lipa na M-Pesa & mobile money support"
        ],
        ctaLabel: "Check Float / Ask on WhatsApp",
        waText: "Hello Jireh M-Pesa Busia, I would like to check M-Pesa float/service: "
      },
      sw: {
        badge: "Tawi la 3 • Biashara Ndugu",
        name: "Duka la Jireh M-Pesa",
        location: "Mjini Busia (Eneo Tofauti la M-Pesa)",
        hours: "Wazi Kila Siku • Float ya Uhakika",
        highlights: [
          "Weka na toa pesa kwa haraka kupitia M-Pesa",
          "Float ya kutosha kwa wafanyabiashara na wasafiri",
          "Vocha, Lipa na M-Pesa na huduma za kifedha"
        ],
        ctaLabel: "Uliza Huduma / Float WhatsApp",
        waText: "Habari Jireh M-Pesa Busia, ningependa kuuliza kuhusu huduma/float ya M-Pesa: "
      }
    }
  ]
};
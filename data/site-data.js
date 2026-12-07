const SITE_DATA = {
  whatsappNumber: "254740870507",
  displayPhone: "0740 870 507",

  ui: {
    en: {
      tagline: "Fresh • Tasty • Quality • Served Daily",
      welcome: "Welcome — Karibu Sana • Busia Town",
      openBadge: "Open 24/7",
      callBtn: "Call 0740 870 507",
      takeawayNote: "Takeaways — Boxed + KES 20",
      searchPlaceholder: "Search dishes, drinks, or Busia branches...",
      clearSearch: "Clear",
      noResults: "No matching dishes found. Try another name or clear search.",
      specialsTitle: "Customer Favorites",
      specialsSub: "Freshly prepared 24/7 in Busia Town",
      navBranches: "Shop & M-Pesa",
      crossPromoTitle: "Also by Jireh in Busia Town",
      crossPromoText:
        "Need bulk foodstuffs for home or your kiosk, or fast M-Pesa services? Visit our two sister locations in Busia Town.",
      crossPromoBtn: "View All 3 Busia Locations ↓",
      locationsHeading: "Our 3 Locations in Busia Town",
      locationsSub:
        "Three separate branches across Busia Town serving your meals, groceries, and mobile money needs.",
      mapsComingSoon: "Google Maps pin coming soon",
      openMapsBtn: "Open in Google Maps",
      feedbackTitle: "Customer Feedback",
      feedbackText:
        "How was your meal or service today? Tap below to message our management team directly.",
      feedbackBtn: "Send Feedback via WhatsApp",
      feedbackWaMsg:
        "Hello Jireh Hotel Busia, I would like to share feedback about my visit: ",
      orderBtn: "Order",
      footerText: "© 2026 Jireh Hotel & Enterprises • Busia Town • 0740 870 507"
    },
    sw: {
      tagline: "Chakula Kibichi • Kitamu • Bora • Kila Siku",
      welcome: "Karibu Sana • Mjini Busia",
      openBadge: "Wazi Saa 24/7",
      callBtn: "Piga 0740 870 507",
      takeawayNote: "Takeaway — Kasha + KES 20",
      searchPlaceholder: "Tafuta chakula, vinywaji, au matawi ya Busia...",
      clearSearch: "Futa",
      noResults: "Hakuna chakula kilichopatikana. Jaribu jina lingine.",
      specialsTitle: "Vyakula Pendwa",
      specialsSub: "Vinapikwa vipya saa 24/7 mjini Busia",
      navBranches: "Duka & M-Pesa",
      crossPromoTitle: "Huduma Zingine za Jireh Mjini Busia",
      crossPromoText:
        "Unahitaji vyakula kwa jumla na rejareja au huduma za haraka za M-Pesa? Tembelea matawi yetu mengine mjini Busia.",
      crossPromoBtn: "Tazama Matawi Yote 3 Busia ↓",
      locationsHeading: "Matawi Yetu 3 Mjini Busia",
      locationsSub:
        "Maeneo matatu tofauti mjini Busia kwa chakula, bidhaa za jumla/rejareja, na huduma za M-Pesa.",
      mapsComingSoon: "Ramani ya Google Maps inakuja hivi karibuni",
      openMapsBtn: "Fungua Kwenye Google Maps",
      feedbackTitle: "Maoni ya Wateja",
      feedbackText:
        "Umefurahia chakula au huduma zetu leo? Bonyeza hapa kutuma maoni yako moja kwa moja.",
      feedbackBtn: "Tuma Maoni WhatsApp",
      feedbackWaMsg:
        "Habari Jireh Hotel Busia, ningependa kutoa maoni kuhusu huduma zenu: ",
      orderBtn: "Agiza",
      footerText: "© 2026 Jireh Hotel & Enterprises • Mjini Busia • 0740 870 507"
    }
  },

  // Catchy visual showcase cards (replace image: "" with "assets/your-photo.jpg" once received)
  specials: [
    {
      id: "pilau",
      art: "pilau",
      image: "",
      price: "KES 200",
      en: { name: "Spiced Pilau Plain", tag: "Hot & Aromatic" },
      sw: { name: "Pilau Tamu", tag: "Moto & Yenye Harufu Nzuri" }
    },
    {
      id: "chicken",
      art: "chicken",
      image: "",
      price: "From KES 400",
      en: { name: "Golden Roast / Fry Chicken", tag: "1/4 • 1/2 • Full" },
      sw: { name: "Kuku wa Kukaanga / Choma", tag: "Robo • Nusu • Mzima" }
    },
    {
      id: "fish",
      art: "fish",
      image: "",
      price: "KES 400",
      en: { name: "Fresh Fish Fry / Curry", tag: "Lake Victoria Style" },
      sw: { name: "Samaki wa Kukaanga / Mchuzi", tag: "Samaki Freshi" }
    },
    {
      id: "chips-masala",
      art: "chips",
      image: "",
      price: "KES 250",
      en: { name: "Chips Masala", tag: "Rich House Sauce" },
      sw: { name: "Chips Masala", tag: "Mchuzi Maalum" }
    },
    {
      id: "juice",
      art: "juice",
      image: "",
      price: "From KES 100",
      en: { name: "Fresh Blended Juice", tag: "Passion • Mango • Cocktail" },
      sw: { name: "Juisi Freshi ya Matunda", tag: "Passion • Embe • Cocktail" }
    }
  ],

  categories: [
    {
      id: "main-dishes",
      title: { en: "Main Dishes", sw: "Vyakula Vikuu" },
      items: [
        { en: "Chips Plain", sw: "Chips Kavu", price: "KES 200", image: "" },
        { en: "Chips Masala", sw: "Chips Masala", price: "KES 250", image: "" },
        { en: "Bhajia Full", sw: "Bhajia Full", price: "KES 200", image: "" },
        { en: "Chicken Full", sw: "Kuku Mzima (Full)", price: "KES 1,600", image: "" },
        { en: "Chicken 1/2", sw: "Kuku Nusu (1/2)", price: "KES 800", image: "" },
        { en: "Chicken 1/4", sw: "Kuku Robo (1/4)", price: "KES 400", image: "" },
        { en: "Ugali", sw: "Ugali Mweupe", price: "KES 50", image: "" },
        { en: "Ugali Brown", sw: "Ugali wa Wimbi / Brown", price: "KES 70", image: "" },
        { en: "Mukimo", sw: "Mukimo", price: "KES 100", image: "" },
        { en: "Nduma", sw: "Nduma", price: "KES 50", image: "" },
        { en: "Managu", sw: "Managu", price: "KES 100", image: "" },
        { en: "Pilau Plain", sw: "Pilau", price: "KES 200", image: "" },
        { en: "Fish Fry / Fish Curry", sw: "Samaki Kukaanga / Mchuzi", price: "KES 400", image: "" },
        { en: "Steamed Fish", sw: "Samaki wa Mvuke", price: "KES 400", image: "" },
        { en: "Beef Stew / Wet Fry", sw: "Nyama ya Ng'ombe (Mchuzi / Wet Fry)", price: "KES 200", image: "" },
        { en: "Beef Fry", sw: "Nyama ya Ng'ombe (Kukaanga)", price: "KES 250", image: "" },
        { en: "Matumbo Wet Fry / Stew", sw: "Matumbo (Mchuzi / Wet Fry)", price: "KES 150", image: "" },
        { en: "Matumbo Fry", sw: "Matumbo (Kukaanga)", price: "KES 200", image: "" },
        { en: "Matoke", sw: "Matoke", price: "KES 100", image: "" },
        { en: "Beans", sw: "Maharagwe", price: "KES 50", image: "" },
        { en: "Rice", sw: "Wali", price: "KES 50", image: "" },
        { en: "Githeri", sw: "Githeri", price: "KES 70", image: "" }
      ]
    },
    {
      id: "veges",
      title: { en: "Veges & Sides", sw: "Mboga & Supu" },
      items: [
        { en: "Managu", sw: "Managu", price: "KES 100", image: "" },
        { en: "Sukuma", sw: "Sukuma Wiki", price: "KES 30", image: "" },
        { en: "Cabbage", sw: "Kabichi", price: "KES 30", image: "" },
        { en: "Kachumbari", sw: "Kachumbari", price: "KES 30", image: "" },
        { en: "Soup", sw: "Supu", price: "KES 30", image: "" },
        { en: "Bone Soup", sw: "Supu ya Mifupa", price: "KES 50", image: "" },
        { en: "Mlima", sw: "Mlima", price: "KES 100", image: "" }
      ]
    },
    {
      id: "snacks",
      title: { en: "Snacks", sw: "Vitafunio" },
      items: [
        { en: "Andazi", sw: "Mandazi", price: "KES 20", image: "" },
        { en: "Chapati", sw: "Chapati", price: "KES 30", image: "" },
        { en: "Samosa", sw: "Sambusa", price: "KES 50", image: "" },
        { en: "Smokie", sw: "Smokie", price: "KES 50", image: "" },
        { en: "Fried Egg", sw: "Yai la Kukaanga", price: "KES 40", image: "" },
        { en: "Boiled Egg", sw: "Yai la Kuchemsha", price: "KES 40", image: "" },
        { en: "Pancake", sw: "Pancake", price: "KES 100", image: "" },
        { en: "Omelette", sw: "Omelette", price: "KES 150", image: "" }
      ]
    },
    {
      id: "hot-beverages",
      title: { en: "Hot Beverages", sw: "Vinywaji Moto" },
      items: [
        { en: "White Tea", sw: "Chai ya Maziwa", price: "KES 50", image: "" },
        { en: "Black Tea", sw: "Chai Rangi", price: "KES 50", image: "" },
        { en: "Lemon Tea", sw: "Chai ya Limao", price: "KES 70", image: "" },
        { en: "Milk", sw: "Maziwa", price: "KES 100", image: "" },
        { en: "Lemon Water", sw: "Maji ya Limao", price: "KES 50", image: "" },
        { en: "Hot Water", sw: "Maji Moto", price: "KES 20", image: "" },
        { en: "Chai Chungu", sw: "Chai Chungu", price: "KES 50", image: "" },
        { en: "Chai Dawa", sw: "Chai Dawa", price: "KES 100", image: "" }
      ]
    },
    {
      id: "cold-beverages",
      title: { en: "Cold Beverages", sw: "Vinywaji Baridi" },
      items: [
        { en: "Soda 300ml", sw: "Soda 300ml", price: "KES 50", image: "" },
        { en: "Soda 350ml Takeaway", sw: "Soda 350ml Takeaway", price: "KES 70", image: "" },
        { en: "Soda 500ml Takeaway", sw: "Soda 500ml Takeaway", price: "KES 100", image: "" },
        { en: "Dasani 500ml", sw: "Maji Dasani 500ml", price: "KES 50", image: "" },
        { en: "Dasani 1L", sw: "Maji Dasani 1L", price: "KES 80", image: "" },
        { en: "Keringet 1L", sw: "Maji Keringet 1L", price: "KES 130", image: "" },
        { en: "Charged Energy Drink", sw: "Charged Energy Drink", price: "KES 70", image: "" },
        { en: "Novida 300ml", sw: "Novida 300ml", price: "KES 70", image: "" },
        { en: "Minute Maid 400ml", sw: "Minute Maid 400ml", price: "KES 80", image: "" },
        { en: "Minute Maid 1L", sw: "Minute Maid 1L", price: "KES 160", image: "" },
        { en: "Power Play 400ml", sw: "Power Play 400ml", price: "KES 90", image: "" },
        { en: "Afia 500ml", sw: "Afia 500ml", price: "KES 100", image: "" },
        { en: "Monster", sw: "Monster Energy", price: "KES 300", image: "" },
        { en: "Delmonte", sw: "Delmonte", price: "KES 100", image: "" }
      ]
    },
    {
      id: "fresh-juice",
      title: { en: "Fresh Juice", sw: "Juisi Freshi" },
      items: [
        { en: "Mocktail", sw: "Mocktail", price: "KES 150", image: "" },
        { en: "Lemon", sw: "Juisi ya Limao", price: "KES 100", image: "" },
        { en: "Fruit Salad", sw: "Saladi ya Matunda (Fruit Salad)", price: "KES 150", image: "" },
        { en: "Passion", sw: "Juisi ya Passion", price: "KES 100", image: "" },
        { en: "Mango", sw: "Juisi ya Embe", price: "KES 100", image: "" },
        { en: "Cocktail", sw: "Juisi ya Cocktail", price: "KES 150", image: "" },
        { en: "Beetroot", sw: "Juisi ya Beetroot", price: "KES 150", image: "" }
      ]
    }
  ],

  // Three separate locations in Busia Town (update landmarks & mapsUrl when confirmed)
  branches: [
    {
      id: "restaurant",
      theme: "branch-restaurant",
      mapsUrl: "", // Paste Google Maps link here when ready
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 1 • Flagship Restaurant",
        name: "Jireh Hotel (24/7 Restaurant)",
        location: "Busia Town (Main Restaurant Location)",
        hours: "Open 24 Hours, 7 Days a Week",
        highlights: [
          "Hot Kenyan meals, grilled chicken, fresh fish & snacks",
          "Dine-in & fast takeaway packaging (+ KES 20)",
          "Freshly blended fruit juices & hot beverages"
        ],
        ctaLabel: "Call Restaurant",
        waText: "Hello Jireh Hotel Busia, I have a question about your restaurant menu: "
      },
      sw: {
        badge: "Tawi la 1 • Mgahawa Mkuu",
        name: "Jireh Hotel (Mgahawa 24/7)",
        location: "Mjini Busia (Eneo la Mgahawa)",
        hours: "Wazi Saa 24, Siku 7 za Wiki",
        highlights: [
          "Vyakula moto vya Kitanzania/Kikenya, kuku, samaki freshi na vitafunio",
          "Kula hapo hapo au kubeba takeaway (+ KES 20)",
          "Juisi freshi za matunda na vinywaji moto"
        ],
        ctaLabel: "Piga Simu Mgahawani",
        waText: "Habari Jireh Hotel Busia, nina swali kuhusu menyu yenu: "
      }
    },
    {
      id: "wholesale-shop",
      theme: "branch-shop",
      mapsUrl: "", // Paste Google Maps link here when ready
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 2 • Sister Business",
        name: "Jireh Wholesale & Retail Foodstuff Shop",
        location: "Busia Town (Separate Shop Location)",
        hours: "Daily • Wholesale & Walk-In Retail",
        highlights: [
          "Bulk & retail maize flour, rice, sugar, beans & cooking oil",
          "Competitive wholesale bale/sack rates for kiosks & hotels",
          "Household shopping packs available at retail prices"
        ],
        ctaLabel: "Inquire Wholesale / Retail Prices",
        waText: "Hello Jireh Foodstuff Shop Busia, I would like to inquire about wholesale/retail prices for: "
      },
      sw: {
        badge: "Tawi la 2 • Biashara Ndugu",
        name: "Duka la Jireh la Vyakula (Jumla na Rejareja)",
        location: "Mjini Busia (Eneo Tofauti la Duka)",
        hours: "Kila Siku • Jumla na Rejareja",
        highlights: [
          "Unga wa mahindi, mchele, sukari, maharagwe na mafuta ya kupikia",
          "Bei nafuu za jumla kwa wenye maduka, hoteli na taasisi",
          "Bidhaa za matumizi ya nyumbani kwa bei ya rejareja"
        ],
        ctaLabel: "Uliza Bei za Jumla / Rejareja",
        waText: "Habari Duka la Vyakula Jireh Busia, ningependa kuuliza bei za jumla/rejareja za: "
      }
    },
    {
      id: "mpesa-shop",
      theme: "branch-mpesa",
      mapsUrl: "", // Paste Google Maps link here when ready
      phone: "0740 870 507",
      telHref: "+254740870507",
      en: {
        badge: "Location 3 • Sister Business",
        name: "Jireh M-Pesa Shop",
        location: "Busia Town (Separate M-Pesa Outlet)",
        hours: "Open Daily • Reliable Float",
        highlights: [
          "Fast M-Pesa cash deposits & withdrawals",
          "High-float support for business owners & travelers",
          "Airtime, Lipa na M-Pesa & mobile money assistance"
        ],
        ctaLabel: "Check Float / Ask on WhatsApp",
        waText: "Hello Jireh M-Pesa Busia, I would like to inquire about M-Pesa service/float: "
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
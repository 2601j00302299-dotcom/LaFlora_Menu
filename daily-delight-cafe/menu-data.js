// Daily Delight Café - A Pause Worth Savouring
// Digital QR Menu Data matching Cafe_Menu_Design_Selected_Final_261205_092752.pdf

const CAFE_INFO = {
  name: "Daily Delight Café",
  tagline: "A PAUSE WORTH SAVOURING",
  contact: "97379 82028",
  location: "Daily Delight Cafe, La Flora, Ville Flora",
  closingNote: "WE LOOK FORWARD TO SERVING YOU!",
  terms: [
    "Applicable taxes will be charged as per prevailing government regulations.",
    "Orders once placed cannot be cancelled or modified once preparation has commenced.",
    "Food preparation and serving times may vary depending on order volume and ingredient availability.",
    "Menu items are subject to availability. The café reserves the right to substitute ingredients when necessary.",
    "Guests are requested to inform the staff of any food allergies or dietary requirements before placing an order.",
    "Customisation requests and additional ingredients may attract extra charges.",
    "Outside food and beverages are not permitted without prior approval from the management.",
    "Complaints or concerns regarding food quality or service should be reported to the staff during your visit.",
    "The management reserves the right to revise menu items, prices, and operating hours without prior notice.",
    "Takeaway and delivery orders are subject to availability. Applicable packaging and delivery charges will be communicated at the time of ordering.",
    "Freshly prepared food is best consumed promptly. Storage, reheating, and consumption after collection are the customer's responsibility.",
    "Access to the café, parking facilities, and common areas is subject to the property's applicable rules and management policies."
  ]
};

const CAFE_MENU_SECTIONS = [
  {
    id: "classic-coffee",
    title: "Classic Coffee Selection",
    navLabel: "Classic Coffee",
    items: [
      {
        name: "CAPPUCCINO",
        price: "₹120",
        desc: "Rich espresso blended with steamed milk and topped with a smooth, creamy layer of milk foam."
      },
      {
        name: "CAFÈ LATTE",
        price: "₹120",
        desc: "Smooth espresso combined with steamed milk and finished with a light layer of creamy milk foam"
      },
      {
        name: "ESPRESSO",
        price: "₹120",
        desc: "Rich and intensely flavored coffee brewed by forcing hot water through finely ground coffee beans under pressure."
      },
      {
        name: "CAFÈ MOCHA",
        price: "₹120",
        desc: "Rich espresso blended with steamed milk and chocolate, finished with a smooth and creamy texture."
      },
      {
        name: "AMERICANO",
        price: "₹120",
        desc: "Rich espresso diluted with hot water to create a smooth, balanced, and refreshing coffee."
      }
    ]
  },
  {
    id: "chilled-coffee",
    title: "The Chilled Coffee Collection",
    navLabel: "Chilled Coffee",
    items: [
      {
        name: "COLD COFFEE",
        price: "₹160",
        desc: "Chilled coffee blended with creamy milk and ice for a smooth, refreshing, and indulgent beverage."
      },
      {
        name: "COLD COFFEE WITH ICE CREAM",
        price: "₹175",
        desc: "Chilled coffee blended with creamy milk and ice, topped with a scoop of rich and creamy ice cream."
      },
      {
        name: "CHOCOLATE COLD COFFEE",
        price: "₹175",
        desc: "Chilled coffee blended with creamy milk and rich chocolate for a smooth, indulgent, and refreshing beverage."
      },
      {
        name: "OREO COLD COFFEE",
        price: "₹200",
        desc: "Chilled coffee blended with creamy milk and crunchy Oreo cookies for a rich, smooth, and indulgent treat."
      }
    ]
  },
  {
    id: "healthy-menu",
    title: "Healthy Menu",
    navLabel: "Healthy Menu",
    items: [
      {
        name: "SEASONAL FRESH FRUIT JUICE",
        price: "₹160",
        desc: "Freshly squeezed seasonal fruits served chilled for a naturally refreshing and flavorful drink."
      },
      {
        name: "FRESH VEGETABLE JUICE",
        price: "₹125",
        desc: "Freshly extracted seasonal vegetables blended into a refreshing and nutritious juice."
      },
      {
        name: "GREEK SALAD",
        price: "₹225",
        desc: "Fresh tomatoes, cucumber, onions, bell peppers, olives, and feta cheese tossed with a light herb dressing."
      },
      {
        name: "SPROUT CHAAT",
        price: "₹225",
        desc: "Fresh sprouts tossed with chopped vegetables, herbs, lemon juice, and aromatic chaat masala for a light and flavorful Indian snack."
      },
      {
        name: "CAESAR SALAD",
        price: "₹225",
        desc: "Crisp romaine lettuce tossed with creamy Caesar dressing, Parmesan cheese, and crunchy croutons."
      },
      {
        name: "APPLE CUCUMBER & MINT SALAD",
        price: "₹225",
        desc: "Crisp apple and cucumber tossed with fresh mint and a light, refreshing dressing."
      },
      {
        name: "CRUNCHY FRUIT & NUTS SALAD",
        price: "₹225",
        desc: "Fresh seasonal fruits and crunchy nuts tossed together for a delicious, refreshing, and nutritious salad."
      }
    ]
  },
  {
    id: "protein-bowls",
    title: "Protein Bowls",
    navLabel: "Protein Bowls",
    items: [
      {
        name: "CHOCO PB SMOOTHIE",
        price: "₹200",
        desc: "Creamy chocolate and peanut butter blended with milk for a rich, smooth, and indulgent smoothie."
      },
      {
        name: "AVOCADO & BERRIES SMOOTHIE BOWL",
        price: "₹250",
        desc: "Creamy avocado and mixed berries blended into a smooth, wholesome bowl, topped with fresh fruits, nuts, and seeds."
      },
      {
        name: "PESTO-INFUSED SAUTÈED VEGETABLES & PANEER WITH BROWN RICE",
        price: "₹250",
        desc: "Fresh vegetables and tender paneer sautéed with aromatic pesto, served with wholesome brown rice."
      },
      {
        name: "BANANA MULTIGRAIN SANDWICH",
        price: "₹225",
        desc: "Ripe banana layered in wholesome multigrain bread for a naturally sweet, nutritious, and satisfying sandwich"
      }
    ]
  },
  {
    id: "ice-blended-drinks",
    title: "Ice Blended Drinks",
    navLabel: "Ice Blended",
    items: [
      {
        name: "CHOCOLATE SHAKE",
        price: "₹160",
        desc: "Rich chocolate blended with creamy milk and ice cream for a smooth, indulgent, and deliciously satisfying shake"
      },
      {
        name: "VANILLA SHAKE",
        price: "₹160",
        desc: "Creamy vanilla blended with chilled milk and ice cream for a smooth, rich, and refreshing shake."
      },
      {
        name: "STRAWBERRY SHAKE",
        price: "₹160",
        desc: "Fresh strawberry blended with creamy milk and ice cream for a smooth, fruity, and refreshing shake."
      },
      {
        name: "OREO SHAKE",
        price: "₹160",
        desc: "Crunchy Oreo cookies blended with creamy milk and ice cream for a rich, smooth, and indulgent shake."
      },
      {
        name: "BANANA SHAKE",
        price: "₹160",
        desc: "Ripe banana blended with creamy milk and ice cream for a smooth, naturally sweet, and refreshing shake."
      }
    ]
  },
  {
    id: "the-art-of-tea",
    title: "The Art Of Tea",
    navLabel: "Art Of Tea",
    items: [
      {
        name: "MASALA TEA",
        price: "₹95",
        desc: "Traditional Indian tea brewed with aromatic spices, milk, and sugar for a warm and flavorful cup."
      },
      {
        name: "GINGER TEA",
        price: "₹95",
        desc: "Refreshing tea infused with fresh ginger, milk, and sugar for a warm and zesty flavor."
      },
      {
        name: "LEMON TEA",
        price: "₹95",
        desc: "Light and refreshing black tea infused with fresh lemon and a touch of sweetness."
      },
      {
        name: "GREEN TEA",
        price: "₹95",
        desc: "Delicate green tea brewed to perfection, offering a light, fresh, and soothing taste."
      },
      {
        name: "ELAICHI TEA",
        price: "₹95",
        desc: "Fragrant tea infused with aromatic cardamom, milk, and sugar for a smooth and flavorful cup."
      },
      {
        name: "PLAIN TEA",
        price: "₹95",
        desc: "Classic Indian tea brewed with milk and sugar for a simple and comforting beverage."
      },
      {
        subheading: "Specialty Botanical Teas",
        name: "HEALTHY PINEAPPLE HIBISCUS TEA",
        price: "₹199",
        desc: "Hibiscus Tea, Pineapple Juice Lemon & Honey"
      },
      {
        name: "PEACH MINT TEA",
        price: "₹199",
        desc: "Green Tea, Peach Slices, Fresh Mint & Honey"
      },
      {
        name: "WINTER MAGIC TEA",
        price: "₹149",
        desc: "Orange, Cinnamon Stick & Whole Cloves"
      }
    ]
  },
  {
    id: "shot-series",
    title: "Shot Series",
    navLabel: "Shot Series",
    items: [
      {
        name: "ENERGY BOOST SHOT",
        price: "₹199",
        desc: "Beetroot, Carrot, Apple, Ginger & Lemon"
      },
      {
        name: "DETOX GREEN SHOT",
        price: "₹199",
        desc: "Cucumber, Coriander/Celery, Green Apple, Spinach & Lemon"
      },
      {
        name: "DIGESTION SHOT",
        price: "₹199",
        desc: "Pineapple, Orange, Turmeric, Ginger & Bell Pepper"
      }
    ]
  },
  {
    id: "fresh-juice",
    title: "Fresh Juice",
    navLabel: "Fresh Juice",
    items: [
      {
        name: "HYDRATING PUNCH",
        price: "₹199",
        desc: "Lemon, Strawberry, Apple & Watermelon"
      },
      {
        name: "BERRY RADIANCE",
        price: "₹249",
        desc: "Berries, Apple, Ginger, Beet & Lemon"
      },
      {
        name: "IMMUNO BOOST JUICE",
        price: "₹199",
        desc: "Orange, PineApple, Ginger, Turmeric & Bellpeper"
      }
    ]
  }
];

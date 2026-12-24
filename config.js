// Auto-synced fallback config for file:// or offline viewing.
// When hosted on a server, config.json takes priority.
window.DEFAULT_SITE_CONFIG = {
  "version": 1,
  "business": {
    "name": "Cornerstone Cafe",
    "tagline": "Fresh Flavors, Every Day.",
    "subtitle": "Digital Menu & Online Ordering",
    "introText": "Choose your favourites, add them to your cart and send your order to {businessName}.",
    "noticeText": "Orders are sent to {businessName} on WhatsApp for confirmation. Prices are shown as printed in the menu. Delivery availability and charges will be confirmed by the cafe.",
    "itemMeta": "{businessName}",
    "address": "123 Market Street, Central District – 100001",
    "footerNote": "",
    "countryCode": "91",
    "whatsappNumber": "9876543210",
    "displayPhone": "98765 43210",
    "whatsappLabelPrefix": "WhatsApp:",
    "callLabel": "Call Us",
    "searchPlaceholder": "Search dishes...",
    "emptySearchText": "No dishes found. Try another search."
  },
  "theme": {
    "preset": "classic-wine-gold",
    "fontStyle": "system",
    "colors": {
      "wine": "#74101b",
      "wine2": "#4e0710",
      "headerEnd": "#8f1d28",
      "gold": "#f5c85b",
      "tagline": "#ffe6a0",
      "cream": "#fff7e8",
      "ink": "#321914",
      "green": "#159b55",
      "cardBg": "#ffffff",
      "cardBorder": "#ead8b5",
      "noticeBg": "#fff0c9",
      "noticeBorder": "#e8c76f",
      "muted": "#77645c",
      "stepperBg": "#f8e7bd",
      "footerText": "#fff0d4"
    }
  },
  "ordering": {
    "currency": "₹",
    "currencyPosition": "before",
    "checkoutButtonText": "View Cart & Order →",
    "submitButtonText": "Send Order on WhatsApp",
    "emptyCartAlert": "Please add at least one dish to your cart.",
    "orderTypes": [
      {
        "id": "dine-in",
        "label": "Dine-In",
        "enabled": true,
        "requiresTable": true,
        "requiresAddress": false
      },
      {
        "id": "takeaway",
        "label": "Takeaway",
        "enabled": true,
        "requiresTable": false,
        "requiresAddress": false
      },
      {
        "id": "delivery",
        "label": "Home Delivery",
        "enabled": true,
        "requiresTable": false,
        "requiresAddress": true
      }
    ],
    "fields": {
      "tableLabel": "Table number",
      "tablePlaceholder": "Enter your table number",
      "addressLabel": "Delivery address",
      "addressPlaceholder": "House/Street, area, landmark",
      "nameLabel": "Your name",
      "namePlaceholder": "Name (optional)",
      "nameRequired": false,
      "phoneLabel": "Phone number",
      "phonePlaceholder": "Your contact number",
      "phoneRequired": false,
      "notesLabel": "Special instructions",
      "notesPlaceholder": "Less spicy, no onion, etc. (optional)"
    },
    "messageHeader": "Hello {businessName}! I would like to place an order:",
    "messageFooter": "Please confirm my order and availability. Thank you!"
  },
  "features": {
    "showCallButton": true,
    "showSubtitle": true,
    "showNotice": true,
    "showDietaryFilters": false,
    "showDescriptions": true,
    "showCopyOrderButton": true,
    "showModalQuantityControls": true,
    "persistCart": true,
    "showConfigLink": false
  },
  "categories": [
    {
      "id": "salads",
      "name": "Salads",
      "items": [
        {
          "id": "salads-1",
          "name": "Sprouts Chat",
          "price": 100
        },
        {
          "id": "salads-2",
          "name": "Chicken Caesar Salad",
          "price": 170
        },
        {
          "id": "salads-3",
          "name": "Maxican Salad",
          "price": 150
        },
        {
          "id": "salads-4",
          "name": "Chicken Cream Salad",
          "price": 150
        },
        {
          "id": "salads-5",
          "name": "Peanut Masala",
          "price": 160
        },
        {
          "id": "salads-6",
          "name": "Wai Wai Bhel",
          "price": 150
        }
      ]
    },
    {
      "id": "rolls",
      "name": "Rolls",
      "items": [
        {
          "id": "rolls-1",
          "name": "Chicken Malai Roll",
          "price": 170
        },
        {
          "id": "rolls-2",
          "name": "Tandoori Chicken Roll",
          "price": 155
        },
        {
          "id": "rolls-3",
          "name": "Chicken Masala Roll",
          "price": 150
        },
        {
          "id": "rolls-4",
          "name": "Chicken Cheese Roll",
          "price": 170
        },
        {
          "id": "rolls-5",
          "name": "Chicken Pizza Roll",
          "price": 190
        },
        {
          "id": "rolls-6",
          "name": "Egg Chicken Roll",
          "price": 160
        },
        {
          "id": "rolls-7",
          "name": "Double Egg Roll",
          "price": 155
        },
        {
          "id": "rolls-8",
          "name": "Paneer Spicy Roll",
          "price": 100
        },
        {
          "id": "rolls-9",
          "name": "Aloo Roll",
          "price": 50
        },
        {
          "id": "rolls-10",
          "name": "Chicken Achari Roll",
          "price": 155
        },
        {
          "id": "rolls-11",
          "name": "Mushroom Masala Roll",
          "price": 90
        }
      ]
    },
    {
      "id": "burgers",
      "name": "Burgers",
      "items": [
        {
          "id": "burgers-1",
          "name": "Crunchy Paneer Burger",
          "price": 120
        },
        {
          "id": "burgers-2",
          "name": "Classic Aloo Burger",
          "price": 55
        },
        {
          "id": "burgers-3",
          "name": "Egg Burger",
          "price": 60
        },
        {
          "id": "burgers-4",
          "name": "Chicken Salami Burger",
          "price": 70
        },
        {
          "id": "burgers-5",
          "name": "Crunchy Chicken Burger",
          "price": 130
        }
      ]
    },
    {
      "id": "tandoori",
      "name": "Tandoori",
      "items": [
        {
          "id": "tandoori-1",
          "name": "Chicken Tikka",
          "price": 260
        },
        {
          "id": "tandoori-2",
          "name": "Chicken Malai Tikka",
          "price": 280
        },
        {
          "id": "tandoori-3",
          "name": "Grilled Chicken",
          "price": 280
        },
        {
          "id": "tandoori-4",
          "name": "Chicken Seekh Kabab",
          "price": 200
        },
        {
          "id": "tandoori-5",
          "name": "Mutton Seekh Kabab",
          "price": 250
        }
      ]
    },
    {
      "id": "pizzas",
      "name": "Pizzas",
      "items": [
        {
          "id": "pizzas-1",
          "name": "Margarita · Half",
          "price": 120
        },
        {
          "id": "pizzas-2",
          "name": "Margarita · Full",
          "price": 220
        },
        {
          "id": "pizzas-3",
          "name": "Onion · Half",
          "price": 100
        },
        {
          "id": "pizzas-4",
          "name": "Onion · Full",
          "price": 150
        },
        {
          "id": "pizzas-5",
          "name": "Corn · Half",
          "price": 110
        },
        {
          "id": "pizzas-6",
          "name": "Corn · Full",
          "price": 150
        },
        {
          "id": "pizzas-7",
          "name": "Mushroom · Half",
          "price": 140
        },
        {
          "id": "pizzas-8",
          "name": "Mushroom · Full",
          "price": 220
        },
        {
          "id": "pizzas-9",
          "name": "Garden Delight · Half",
          "price": 170
        },
        {
          "id": "pizzas-10",
          "name": "Garden Delight · Full",
          "price": 240
        },
        {
          "id": "pizzas-11",
          "name": "Farm Fresh · Half",
          "price": 180
        },
        {
          "id": "pizzas-12",
          "name": "Farm Fresh · Full",
          "price": 280
        },
        {
          "id": "pizzas-13",
          "name": "Hawaiian · Half",
          "price": 150
        },
        {
          "id": "pizzas-14",
          "name": "Hawaiian · Full",
          "price": 240
        },
        {
          "id": "pizzas-15",
          "name": "Zesty Paneer · Half",
          "price": 150
        },
        {
          "id": "pizzas-16",
          "name": "Zesty Paneer · Full",
          "price": 280
        },
        {
          "id": "pizzas-17",
          "name": "Chicken Lover · Half",
          "price": 210
        },
        {
          "id": "pizzas-18",
          "name": "Chicken Lover · Full",
          "price": 390
        },
        {
          "id": "pizzas-19",
          "name": "Spicy Chicken · Half",
          "price": 220
        },
        {
          "id": "pizzas-20",
          "name": "Spicy Chicken · Full",
          "price": 380
        },
        {
          "id": "pizzas-21",
          "name": "Chicken Salami · Half",
          "price": 210
        },
        {
          "id": "pizzas-22",
          "name": "Chicken Salami · Full",
          "price": 380
        },
        {
          "id": "pizzas-23",
          "name": "Chicken Sheekh · Half",
          "price": 230
        },
        {
          "id": "pizzas-24",
          "name": "Chicken Sheekh · Full",
          "price": 390
        },
        {
          "id": "pizzas-25",
          "name": "Additional Chicken Serving",
          "price": 70
        }
      ]
    },
    {
      "id": "rice-noodles",
      "name": "Rice & Noodles",
      "items": [
        {
          "id": "rice-1",
          "name": "Veg Fried Rice · Half",
          "price": 80
        },
        {
          "id": "rice-2",
          "name": "Veg Fried Rice · Full",
          "price": 150
        },
        {
          "id": "rice-3",
          "name": "Egg Fried Rice · Half",
          "price": 100
        },
        {
          "id": "rice-4",
          "name": "Egg Fried Rice · Full",
          "price": 160
        },
        {
          "id": "rice-5",
          "name": "Chicken Fried Rice · Half",
          "price": 150
        },
        {
          "id": "rice-6",
          "name": "Chicken Fried Rice · Full",
          "price": 300
        },
        {
          "id": "rice-7",
          "name": "Chicken Hakka Fried Rice · Half",
          "price": 180
        },
        {
          "id": "rice-8",
          "name": "Chicken Hakka Fried Rice · Full",
          "price": 320
        },
        {
          "id": "rice-9",
          "name": "Veg Noodles · Half",
          "price": 80
        },
        {
          "id": "rice-10",
          "name": "Veg Noodles · Full",
          "price": 150
        },
        {
          "id": "rice-11",
          "name": "Veg Hakka Noodles · Half",
          "price": 100
        },
        {
          "id": "rice-12",
          "name": "Veg Hakka Noodles · Full",
          "price": 160
        },
        {
          "id": "rice-13",
          "name": "Veg Chilli Noodles · Half",
          "price": 90
        },
        {
          "id": "rice-14",
          "name": "Veg Chilli Noodles · Full",
          "price": 150
        },
        {
          "id": "rice-15",
          "name": "Egg Noodles · Half",
          "price": 100
        },
        {
          "id": "rice-16",
          "name": "Egg Noodles · Full",
          "price": 150
        },
        {
          "id": "rice-17",
          "name": "Chicken Noodles · Half",
          "price": 150
        },
        {
          "id": "rice-18",
          "name": "Chicken Noodles · Full",
          "price": 300
        },
        {
          "id": "rice-19",
          "name": "Chicken Hakka Noodles · Half",
          "price": 180
        },
        {
          "id": "rice-20",
          "name": "Chicken Hakka Noodles · Full",
          "price": 320
        }
      ]
    },
    {
      "id": "thalis",
      "name": "Thalis",
      "items": [
        {
          "id": "thalis-1",
          "name": "Veg Thali · Half",
          "price": 60
        },
        {
          "id": "thalis-2",
          "name": "Veg Thali · Full",
          "price": 120
        },
        {
          "id": "thalis-3",
          "name": "Veg Deluxe Thali · Half",
          "price": 80
        },
        {
          "id": "thalis-4",
          "name": "Veg Deluxe Thali · Full",
          "price": 160
        },
        {
          "id": "thalis-5",
          "name": "Veg Premium Thali · Half",
          "price": 90
        },
        {
          "id": "thalis-6",
          "name": "Veg Premium Thali · Full",
          "price": 180
        },
        {
          "id": "thalis-7",
          "name": "Chicken Thali · Half",
          "price": 110
        },
        {
          "id": "thalis-8",
          "name": "Chicken Thali · Full",
          "price": 220
        },
        {
          "id": "thalis-9",
          "name": "Deluxe Chicken Thali · Half",
          "price": 130
        },
        {
          "id": "thalis-10",
          "name": "Deluxe Chicken Thali · Full",
          "price": 260
        },
        {
          "id": "thalis-11",
          "name": "Chinese Thali Veg · Half",
          "price": 120
        },
        {
          "id": "thalis-12",
          "name": "Chinese Thali Veg · Full",
          "price": 200
        },
        {
          "id": "thalis-13",
          "name": "Chinese Thali Non Veg · Half",
          "price": 150
        },
        {
          "id": "thalis-14",
          "name": "Chinese Thali Non Veg · Full",
          "price": 250
        }
      ]
    },
    {
      "id": "nuggets",
      "name": "Nuggets",
      "items": [
        {
          "id": "nuggets-1",
          "name": "Aloo Nuggets",
          "price": 150
        },
        {
          "id": "nuggets-2",
          "name": "Paneer Nuggets",
          "price": 250
        },
        {
          "id": "nuggets-3",
          "name": "Chicken Nuggets",
          "price": 290
        },
        {
          "id": "nuggets-4",
          "name": "Cheese Nuggets",
          "price": 240
        }
      ]
    },
    {
      "id": "strips",
      "name": "Strips",
      "items": [
        {
          "id": "strips-1",
          "name": "Chicken Strips",
          "price": 190
        },
        {
          "id": "strips-2",
          "name": "Paneer Strips",
          "price": 160
        },
        {
          "id": "strips-3",
          "name": "Veg Cocktail Strips",
          "price": 120
        },
        {
          "id": "strips-4",
          "name": "Chicken Crunchy Strips",
          "price": 290
        }
      ]
    },
    {
      "id": "momos",
      "name": "Momos",
      "items": [
        {
          "id": "momos-1",
          "name": "Chicken Momos · Half",
          "price": 100
        },
        {
          "id": "momos-2",
          "name": "Chicken Momos · Full",
          "price": 180
        },
        {
          "id": "momos-3",
          "name": "Veg Momos · Half",
          "price": 60
        },
        {
          "id": "momos-4",
          "name": "Veg Momos · Full",
          "price": 120
        },
        {
          "id": "momos-5",
          "name": "Paneer Momos · Half",
          "price": 80
        },
        {
          "id": "momos-6",
          "name": "Paneer Momos · Full",
          "price": 140
        },
        {
          "id": "momos-7",
          "name": "Soya Momos · Half",
          "price": 60
        },
        {
          "id": "momos-8",
          "name": "Soya Momos · Full",
          "price": 120
        },
        {
          "id": "momos-9",
          "name": "Mushroom Cheese Momos · Half",
          "price": 80
        },
        {
          "id": "momos-10",
          "name": "Mushroom Cheese Momos · Full",
          "price": 140
        },
        {
          "id": "momos-11",
          "name": "Corn & Cheese Momos · Half",
          "price": 80
        },
        {
          "id": "momos-12",
          "name": "Corn & Cheese Momos · Full",
          "price": 150
        }
      ]
    },
    {
      "id": "kababs",
      "name": "Kababs",
      "items": [
        {
          "id": "kababs-1",
          "name": "Dahi Ke Kabab · Half",
          "price": 120
        },
        {
          "id": "kababs-2",
          "name": "Dahi Ke Kabab · Full",
          "price": 200
        },
        {
          "id": "kababs-3",
          "name": "Hara Bhara Kabab · Half",
          "price": 100
        },
        {
          "id": "kababs-4",
          "name": "Hara Bhara Kabab · Full",
          "price": 180
        },
        {
          "id": "kababs-5",
          "name": "Cocktail Kabab · Half",
          "price": 90
        },
        {
          "id": "kababs-6",
          "name": "Cocktail Kabab · Full",
          "price": 160
        },
        {
          "id": "kababs-7",
          "name": "Shammi Kabab · Half",
          "price": 100
        },
        {
          "id": "kababs-8",
          "name": "Shammi Kabab · Full",
          "price": 210
        },
        {
          "id": "kababs-9",
          "name": "Chicken Cutlet · Half",
          "price": 150
        },
        {
          "id": "kababs-10",
          "name": "Chicken Cutlet · Full",
          "price": 300
        }
      ]
    },
    {
      "id": "steam-chicken",
      "name": "Steam Chicken",
      "items": [
        {
          "id": "steam-1",
          "name": "Steam Chicken (Half)",
          "price": 250
        },
        {
          "id": "steam-2",
          "name": "Steam Chicken (Full)",
          "price": 400
        }
      ]
    },
    {
      "id": "main-course",
      "name": "Main Course",
      "items": [
        {
          "id": "main-1",
          "name": "Paneer Tikka Butter Masala",
          "price": 280
        },
        {
          "id": "main-2",
          "name": "Kadhi Paneer",
          "price": 250
        },
        {
          "id": "main-3",
          "name": "Kadhi Chicken",
          "price": 400
        },
        {
          "id": "main-4",
          "name": "Mix Veg",
          "price": 170
        },
        {
          "id": "main-5",
          "name": "Butter Chicken",
          "price": 350
        },
        {
          "id": "main-6",
          "name": "Chicken Masala",
          "price": 350
        },
        {
          "id": "main-7",
          "name": "Chicken Gravy",
          "price": 300
        },
        {
          "id": "main-8",
          "name": "Rice",
          "price": 40
        },
        {
          "id": "main-9",
          "name": "Paratha",
          "price": 35
        }
      ]
    },
    {
      "id": "kulchas",
      "name": "Kulchas",
      "items": [
        {
          "id": "kulchas-1",
          "name": "Paneer Kulcha",
          "price": 60
        },
        {
          "id": "kulchas-2",
          "name": "Chicken Kulcha",
          "price": 70
        },
        {
          "id": "kulchas-3",
          "name": "Mushroom Kulcha",
          "price": 50
        },
        {
          "id": "kulchas-4",
          "name": "Mutton Kulcha",
          "price": 90
        },
        {
          "id": "kulchas-5",
          "name": "Aloo Kulcha",
          "price": 40
        }
      ]
    },
    {
      "id": "sandwiches",
      "name": "Sandwiches",
      "items": [
        {
          "id": "sandwiches-1",
          "name": "Chicken Sandwich",
          "price": 150
        },
        {
          "id": "sandwiches-2",
          "name": "Chicken & Cheese Sandwich",
          "price": 200
        },
        {
          "id": "sandwiches-3",
          "name": "Paneer Sandwich",
          "price": 100
        },
        {
          "id": "sandwiches-4",
          "name": "Aloo Sandwich",
          "price": 50
        },
        {
          "id": "sandwiches-5",
          "name": "Mushroom Sandwich",
          "price": 70
        }
      ]
    },
    {
      "id": "fries",
      "name": "Fries",
      "items": [
        {
          "id": "fries-1",
          "name": "Salt Pepper Fries",
          "price": 70
        },
        {
          "id": "fries-2",
          "name": "Masala Fries",
          "price": 120
        },
        {
          "id": "fries-3",
          "name": "Peri Peri Fries",
          "price": 130
        }
      ]
    },
    {
      "id": "shakes",
      "name": "Shakes",
      "items": [
        {
          "id": "shakes-1",
          "name": "Mango Shake",
          "price": 100
        },
        {
          "id": "shakes-2",
          "name": "Banana Shake",
          "price": 100
        },
        {
          "id": "shakes-3",
          "name": "Peanut Butter Shake",
          "price": 150
        },
        {
          "id": "shakes-4",
          "name": "Cold Coffee",
          "price": 120
        },
        {
          "id": "shakes-5",
          "name": "Chocolate Shake",
          "price": 160
        },
        {
          "id": "shakes-6",
          "name": "Kitkat Shake",
          "price": 220
        },
        {
          "id": "shakes-7",
          "name": "Vanilla Shake",
          "price": 150
        }
      ]
    },
    {
      "id": "tea",
      "name": "Tea",
      "items": [
        {
          "id": "tea-1",
          "name": "Plain Tea",
          "price": 15
        },
        {
          "id": "tea-2",
          "name": "Green Tea",
          "price": 50
        },
        {
          "id": "tea-3",
          "name": "Masala Tea",
          "price": 30
        },
        {
          "id": "tea-4",
          "name": "Lemon Tea",
          "price": 70
        },
        {
          "id": "tea-5",
          "name": "Green Tea with Lemon/Honey",
          "price": 70
        },
        {
          "id": "tea-6",
          "name": "Tulsi & Ginger Tea",
          "price": 60
        }
      ]
    },
    {
      "id": "coffee",
      "name": "Coffee",
      "items": [
        {
          "id": "coffee-1",
          "name": "Hot Coffee",
          "price": 50
        },
        {
          "id": "coffee-2",
          "name": "Caramel Coffee",
          "price": 70
        },
        {
          "id": "coffee-3",
          "name": "Hazelnut Coffee",
          "price": 70
        },
        {
          "id": "coffee-4",
          "name": "Butterscotch Coffee",
          "price": 70
        },
        {
          "id": "coffee-5",
          "name": "Vanilla Coffee",
          "price": 70
        }
      ]
    },
    {
      "id": "mojitos-ice-tea",
      "name": "Mojitos & Ice Tea",
      "items": [
        {
          "id": "mojitos-1",
          "name": "Mint Mojito",
          "price": 80
        },
        {
          "id": "mojitos-2",
          "name": "Mango Mojito",
          "price": 80
        },
        {
          "id": "mojitos-3",
          "name": "Watermelon Mojito",
          "price": 80
        },
        {
          "id": "mojitos-4",
          "name": "Peach Mojito",
          "price": 70
        },
        {
          "id": "mojitos-5",
          "name": "Lemon Ice Tea",
          "price": 70
        },
        {
          "id": "mojitos-6",
          "name": "Peach Ice Tea",
          "price": 70
        }
      ]
    },
    {
      "id": "garlic-bread",
      "name": "Garlic Bread",
      "items": [
        {
          "id": "garlic-1",
          "name": "Garlic Bread",
          "price": 80
        },
        {
          "id": "garlic-2",
          "name": "Paneer Garlic Bread",
          "price": 110
        },
        {
          "id": "garlic-3",
          "name": "Corn & Cheese Garlic Bread",
          "price": 120
        },
        {
          "id": "garlic-4",
          "name": "Garlic Knots",
          "price": 90
        }
      ]
    },
    {
      "id": "breakfast",
      "name": "Breakfast",
      "items": [
        {
          "id": "breakfast-1",
          "name": "Aloo Parantha",
          "price": 45
        },
        {
          "id": "breakfast-2",
          "name": "Gobi Parantha",
          "price": 55
        },
        {
          "id": "breakfast-3",
          "name": "Muli Parantha",
          "price": 45
        },
        {
          "id": "breakfast-4",
          "name": "Aloo Pyaz Parantha",
          "price": 50
        },
        {
          "id": "breakfast-5",
          "name": "Gobi Pyaz Parantha",
          "price": 60
        },
        {
          "id": "breakfast-6",
          "name": "Paneer Parantha",
          "price": 70
        },
        {
          "id": "breakfast-7",
          "name": "Paneer Pyaz Parantha",
          "price": 75
        },
        {
          "id": "breakfast-8",
          "name": "Chilli Parantha",
          "price": 30
        },
        {
          "id": "breakfast-9",
          "name": "Triangle Parantha",
          "price": 25
        },
        {
          "id": "breakfast-10",
          "name": "Ajwain Parantha",
          "price": 30
        },
        {
          "id": "breakfast-11",
          "name": "Bread Omelette",
          "price": 80
        },
        {
          "id": "breakfast-12",
          "name": "Cheese Omelette",
          "price": 100
        },
        {
          "id": "breakfast-13",
          "name": "Chicken & Cheese Omelette",
          "price": 150
        },
        {
          "id": "breakfast-14",
          "name": "Boiled Eggs",
          "price": 15
        },
        {
          "id": "breakfast-15",
          "name": "Scrambled Eggs",
          "price": 120
        },
        {
          "id": "breakfast-16",
          "name": "Poha",
          "price": 100
        },
        {
          "id": "breakfast-17",
          "name": "Egg Poha",
          "price": 120
        },
        {
          "id": "breakfast-18",
          "name": "Chicken Poha",
          "price": 160
        },
        {
          "id": "breakfast-19",
          "name": "Plain Chilla",
          "price": 50
        },
        {
          "id": "breakfast-20",
          "name": "Veg Chilla",
          "price": 70
        },
        {
          "id": "breakfast-21",
          "name": "Chicken Chilla",
          "price": 100
        },
        {
          "id": "breakfast-22",
          "name": "Pizza Chilla",
          "price": 120
        }
      ]
    },
    {
      "id": "pasta",
      "name": "Pasta",
      "items": [
        {
          "id": "pasta-1",
          "name": "White Sauce Pasta (Veg)",
          "price": 150
        },
        {
          "id": "pasta-2",
          "name": "White Sauce Pasta (Non Veg)",
          "price": 250
        },
        {
          "id": "pasta-3",
          "name": "Red Sauce Pasta (Veg)",
          "price": 150
        },
        {
          "id": "pasta-4",
          "name": "Red Sauce Pasta (Non Veg)",
          "price": 250
        },
        {
          "id": "pasta-5",
          "name": "Pink Sauce Pasta (Veg)",
          "price": 150
        },
        {
          "id": "pasta-6",
          "name": "Pink Sauce Pasta (Non Veg)",
          "price": 250
        }
      ]
    },
    {
      "id": "combos",
      "name": "Combos",
      "items": [
        {
          "id": "combos-1",
          "name": "Kadhi Chawal · Half",
          "price": 80
        },
        {
          "id": "combos-2",
          "name": "Kadhi Chawal · Full",
          "price": 140
        },
        {
          "id": "combos-3",
          "name": "Channa Chawal · Half",
          "price": 80
        },
        {
          "id": "combos-4",
          "name": "Channa Chawal · Full",
          "price": 140
        },
        {
          "id": "combos-5",
          "name": "Rajma Chawal · Half",
          "price": 80
        },
        {
          "id": "combos-6",
          "name": "Rajma Chawal · Full",
          "price": 140
        },
        {
          "id": "combos-7",
          "name": "Aloo Puri",
          "price": 120
        },
        {
          "id": "combos-8",
          "name": "Channa Puri",
          "price": 130
        }
      ]
    },
    {
      "id": "khichdi",
      "name": "Khichdi",
      "items": [
        {
          "id": "khichdi-1",
          "name": "Moong Dal Khichdi",
          "price": 100
        },
        {
          "id": "khichdi-2",
          "name": "Mix Dal Khichdi",
          "price": 110
        },
        {
          "id": "khichdi-3",
          "name": "Oats Khichdi",
          "price": 100
        },
        {
          "id": "khichdi-4",
          "name": "Dalia Khichdi",
          "price": 100
        }
      ]
    }
  ]
};

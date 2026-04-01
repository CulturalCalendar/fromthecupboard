// ingredients.js — all ingredient data for From the Cupboard
// To add or remove ingredients, edit the arrays below.
// "defaultOn: true" means the item is pre-selected when the user first visits.

const INGREDIENTS = {
  pantry: {
    icon: '🧂',
    label: 'Pantry',
    persistAcrossSessions: true,
    items: [
      // Pre-selected by default
      { n: 'salt',              defaultOn: true  },
      { n: 'black pepper',      defaultOn: true  },
      { n: 'vegetable oil',     defaultOn: true  },
      { n: 'olive oil',         defaultOn: true  },
      { n: 'paprika',           defaultOn: true  },
      { n: 'vinegar',           defaultOn: true  },
      { n: 'sugar',             defaultOn: true  },
      { n: 'flour',             defaultOn: true  },
      // Not pre-selected
      { n: 'balsamic vinegar',  defaultOn: false },
      { n: 'soy sauce',         defaultOn: false },
      { n: 'sesame oil',        defaultOn: false },
      { n: 'miso',              defaultOn: false },
      { n: 'tahini',            defaultOn: false },
      { n: 'cumin',             defaultOn: false },
      { n: 'turmeric',          defaultOn: false },
      { n: 'coriander',         defaultOn: false },
      { n: 'chili flakes',      defaultOn: false },
      { n: 'bay leaves',        defaultOn: false },
      { n: 'nutritional yeast', defaultOn: false },
      { n: 'tomato paste',      defaultOn: false },
      { n: 'coconut milk',      defaultOn: false },
      { n: 'mustard',           defaultOn: false },
      { n: 'hot sauce',         defaultOn: false },
    ]
  },

  produce: {
    icon: '🥦',
    label: 'Fresh produce',
    persistAcrossSessions: false, // cleared on new session; onion+garlic always default
    items: [
      { n: 'yellow onion',  defaultOn: true  },
      { n: 'garlic',        defaultOn: true  },
      { n: 'tomatoes',      defaultOn: false },
      { n: 'bell pepper',   defaultOn: false },
      { n: 'carrots',       defaultOn: false },
      { n: 'zucchini',      defaultOn: false },
      { n: 'mushrooms',     defaultOn: false },
      { n: 'spinach',       defaultOn: false },
      { n: 'kale',          defaultOn: false },
      { n: 'potatoes',      defaultOn: false },
      { n: 'sweet potato',  defaultOn: false },
      { n: 'lemon',         defaultOn: false },
      { n: 'lime',          defaultOn: false },
      { n: 'ginger',        defaultOn: false },
      { n: 'celery',        defaultOn: false },
      { n: 'cucumber',      defaultOn: false },
      { n: 'avocado',       defaultOn: false },
      { n: 'broccoli',      defaultOn: false },
      { n: 'cauliflower',   defaultOn: false },
      { n: 'eggplant',      defaultOn: false },
      { n: 'fresh herbs',   defaultOn: false },
    ]
  },

  grains: {
    icon: '🌾',
    label: 'Grains & legumes',
    persistAcrossSessions: true,
    items: [
      { n: 'rice',          defaultOn: false },
      { n: 'pasta',         defaultOn: false },
      { n: 'lentils',       defaultOn: false },
      { n: 'chickpeas',     defaultOn: false },
      { n: 'black beans',   defaultOn: false },
      { n: 'kidney beans',  defaultOn: false },
      { n: 'bread',         defaultOn: false },
      { n: 'oats',          defaultOn: false },
      { n: 'quinoa',        defaultOn: false },
      { n: 'couscous',      defaultOn: false },
      { n: 'polenta',       defaultOn: false },
      { n: 'bulgur',        defaultOn: false },
      { n: 'tofu',          defaultOn: false },
      { n: 'tempeh',        defaultOn: false },
    ]
  },

  nuts: {
    icon: '🌰',
    label: 'Nuts & seeds',
    persistAcrossSessions: true,
    items: [
      { n: 'almonds',          defaultOn: false },
      { n: 'walnuts',          defaultOn: false },
      { n: 'cashews',          defaultOn: false },
      { n: 'peanuts',          defaultOn: false },
      { n: 'pine nuts',        defaultOn: false },
      { n: 'sesame seeds',     defaultOn: false },
      { n: 'sunflower seeds',  defaultOn: false },
      { n: 'pumpkin seeds',    defaultOn: false },
      { n: 'flaxseeds',        defaultOn: false },
      { n: 'chia seeds',       defaultOn: false },
    ]
  }
};

const FLAVORS = [
  'spicy', 'fresh & light', 'rich & hearty', 'smoky',
  'tangy', 'umami-rich', 'comforting', 'aromatic', 'sweet'
];

const CUISINES = [
  'italian', 'mexican', 'japanese', 'indian',
  'middle eastern', 'thai', 'korean', 'ethiopian',
  'greek', 'french', 'spanish', 'chinese'
];

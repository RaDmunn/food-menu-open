export const ownerToken = "owner-token";
export const adminToken = "admin-token";

export function createOwnerUser() {
  return {
    id: "owner-1",
    name: "Olena Owner",
    email: "olena.owner@example.com",
    role: "RESTAURANT_OWNER",
    status: "ACTIVE",
    restaurants: ["rest-1"],
  };
}

export function createAdminUser() {
  return {
    id: "admin-1",
    name: "Andrii Admin",
    email: "andrii.admin@example.com",
    role: "ADMIN",
    status: "ACTIVE",
  };
}

export function createOwnerRestaurants() {
  return [
    {
      _id: "rest-1",
      name: "Bistro Verde",
      description: "Modern European kitchen with seasonal ingredients.",
      status: "active",
      cuisineType: ["Italian", "Mediterranean"],
      address: {
        street: "12 Green Street",
        city: "Cluj-Napoca",
        country: "Romania",
      },
    },
    {
      _id: "rest-2",
      name: "Nordic Fire",
      description: "Wood-fired comfort food and signature desserts.",
      status: "pending",
      cuisineType: ["European", "Dessert"],
      address: {
        street: "8 Market Square",
        city: "Oradea",
        country: "Romania",
      },
    },
  ];
}

export function createOwnerMenus() {
  return [
    {
      _id: "menu-1",
      name: "All Day Menu",
      description: "Core menu available every day.",
      currency: "EUR",
      isActive: true,
      restaurant: {
        _id: "rest-1",
        name: "Bistro Verde",
      },
      categories: [{ name: "Starters" }],
      createdAt: "2026-04-07T09:00:00.000Z",
    },
  ];
}

export function createDashboardCategories() {
  return [
    {
      name: "Starters",
      description: "Light dishes for the first course.",
      itemCount: 4,
      sortOrder: 1,
    },
    {
      name: "Desserts",
      description: "Sweet options for the end of the meal.",
      itemCount: 3,
      sortOrder: 2,
    },
  ];
}

export function createMenuManagementMenu() {
  return {
    _id: "menu-1",
    name: "All Day Menu",
    description: "Daily menu for in-house guests.",
    currency: "EUR",
    isActive: true,
    restaurant: {
      _id: "rest-1",
      name: "Bistro Verde",
    },
    sections: [],
    createdAt: "2026-04-07T09:00:00.000Z",
    updatedAt: "2026-04-08T09:00:00.000Z",
  };
}

export function createPublicRestaurant() {
  return {
    _id: "rest-1",
    name: "Bistro Verde",
    slug: "bistro-verde",
    description: "Seasonal bistro with a calm atmosphere and open kitchen.",
    address: {
      street: "12 Green Street",
      city: "Cluj-Napoca",
      country: "Romania",
    },
    contact: {
      phone: "+40 700 123 456",
      email: "hello@bistroverde.test",
      website: "https://bistroverde.test",
    },
    cuisineType: ["Italian", "Mediterranean"],
    workingHours: [
      { day: "monday", open: "09:00", close: "22:00", isClosed: false },
      { day: "tuesday", open: "09:00", close: "22:00", isClosed: false },
      { day: "wednesday", open: "09:00", close: "22:00", isClosed: false },
      { day: "thursday", open: "09:00", close: "22:00", isClosed: false },
      { day: "friday", open: "09:00", close: "23:00", isClosed: false },
      { day: "saturday", open: "10:00", close: "23:00", isClosed: false },
      { day: "sunday", open: "10:00", close: "20:00", isClosed: false },
    ],
    averageRating: 4.8,
    totalReviews: 138,
    priceRange: {
      min: 9,
      max: 28,
      currency: "EUR",
    },
    features: ["WiFi", "Parking", "Delivery"],
    images: ["/img/kchau.png"],
    status: "active",
  };
}

export function createPublicRestaurantMenus() {
  return [
    {
      _id: "menu-1",
      name: "All Day Menu",
      slug: "all-day-menu",
      description: "Best sellers and house classics.",
      currency: "EUR",
      isActive: true,
    },
    {
      _id: "menu-2",
      name: "Seasonal Tasting",
      slug: "seasonal-tasting",
      description: "Temporary chef menu.",
      currency: "EUR",
      isActive: false,
    },
  ];
}

export function createPublicMenu() {
  return {
    _id: "menu-1",
    name: "All Day Menu",
    slug: "all-day-menu",
    description: "Comfort dishes served from lunch until late evening.",
    currency: "EUR",
    restaurant: {
      _id: "rest-1",
      name: "Bistro Verde",
      slug: "bistro-verde",
    },
    isActive: true,
    sections: [
      {
        name: "Starters",
        description: "Fresh small plates.",
        isActive: true,
        sortOrder: 1,
        categories: [
          {
            name: "Cold Appetizers",
            description: "Light dishes prepared to order.",
            isActive: true,
            sortOrder: 1,
            items: [
              {
                name: "Bruschetta Verde",
                description: "Sourdough, basil pesto and marinated tomatoes.",
                price: 8.5,
                allergens: ["Gluten"],
                isVegetarian: true,
                preparationTime: 10,
                calories: 280,
                status: "available",
                isPopular: true,
                tags: ["Signature"],
              },
              {
                name: "Archived Bite",
                description: "Should stay hidden from guests.",
                price: 6,
                status: "unavailable",
              },
            ],
          },
          {
            name: "Hidden Category",
            description: "Inactive category for regression checks.",
            isActive: false,
            sortOrder: 2,
            items: [
              {
                name: "Do Not Show",
                description: "Inactive category item",
                price: 7,
                status: "available",
              },
            ],
          },
        ],
      },
      {
        name: "Desserts",
        description: "House-made sweets.",
        isActive: true,
        sortOrder: 2,
        categories: [
          {
            name: "Sweet Plates",
            description: "Desserts baked in-house.",
            isActive: true,
            sortOrder: 1,
            items: [
              {
                name: "Burnt Cheesecake",
                description: "Creamy cheesecake with berry coulis.",
                price: 7.5,
                status: "available",
                isNewItem: true,
              },
            ],
          },
        ],
      },
      {
        name: "Secret Menu",
        description: "Inactive test section.",
        isActive: false,
        sortOrder: 3,
        categories: [],
      },
    ],
  };
}

export function createOverviewStats() {
  return {
    users: {
      total: 26,
      active: 21,
      admins: 3,
      owners: 23,
      newThisMonth: 4,
    },
    restaurants: {
      total: 14,
      active: 9,
      pending: 2,
      suspended: 1,
      newThisMonth: 3,
    },
    menus: {
      total: 33,
      active: 24,
      newThisMonth: 6,
    },
    recentActivity: {
      newUsers: [
        {
          _id: "user-1",
          name: "Maria Owner",
          role: "RESTAURANT_OWNER",
          createdAt: "2026-04-06T10:00:00.000Z",
        },
      ],
      newRestaurants: [
        {
          _id: "rest-3",
          name: "Roma Garden",
          cuisineType: ["Italian", "Mediterranean"],
          createdAt: "2026-04-05T12:30:00.000Z",
        },
      ],
      pendingApprovals: [
        {
          _id: "rest-3",
          name: "Roma Garden",
          createdAt: "2026-04-05T12:30:00.000Z",
        },
      ],
    },
  };
}

export function createAdminUsers() {
  return [
    {
      _id: "user-1",
      name: "Maria Owner",
      email: "maria.owner@example.com",
      phone: "+40 700 111 222",
      role: "RESTAURANT_OWNER",
      status: "ACTIVE",
      restaurants: ["rest-1", "rest-2"],
      createdAt: "2026-03-12T09:00:00.000Z",
      updatedAt: "2026-04-07T14:00:00.000Z",
    },
    {
      _id: "user-2",
      name: "Alex Admin",
      email: "alex.admin@example.com",
      role: "ADMIN",
      status: "ACTIVE",
      restaurants: [],
      createdAt: "2026-02-10T09:00:00.000Z",
      updatedAt: "2026-04-05T14:00:00.000Z",
    },
    {
      _id: "user-3",
      name: "Sorin Suspended",
      email: "sorin.owner@example.com",
      role: "RESTAURANT_OWNER",
      status: "SUSPENDED",
      restaurants: ["rest-4"],
      createdAt: "2026-01-18T09:00:00.000Z",
      updatedAt: "2026-04-01T14:00:00.000Z",
    },
  ];
}

export function createAdminRestaurants() {
  return [
    {
      _id: "rest-3",
      name: "Roma Garden",
      slug: "roma-garden",
      description: "Italian garden restaurant with weekend brunch.",
      owner: {
        _id: "user-1",
        name: "Maria Owner",
        email: "maria.owner@example.com",
      },
      address: {
        street: "14 Liberty Street",
        city: "Bucharest",
        state: "Bucharest",
        country: "Romania",
        zipCode: "010101",
      },
      contact: {
        phone: "+40 700 444 555",
        email: "contact@romagarden.test",
        website: "https://romagarden.test",
      },
      cuisineType: ["Italian", "Mediterranean"],
      status: "pending",
      averageRating: 4.7,
      totalReviews: 32,
      createdAt: "2026-04-05T12:30:00.000Z",
      updatedAt: "2026-04-05T12:30:00.000Z",
    },
    {
      _id: "rest-4",
      name: "Harbor Sushi",
      slug: "harbor-sushi",
      description: "Sushi bar near the old port.",
      owner: {
        _id: "user-3",
        name: "Sorin Suspended",
        email: "sorin.owner@example.com",
      },
      address: {
        street: "3 Marina Road",
        city: "Constanta",
        country: "Romania",
      },
      contact: {
        phone: "+40 700 666 777",
      },
      cuisineType: ["Japanese", "Sushi"],
      status: "active",
      createdAt: "2026-03-01T08:00:00.000Z",
      updatedAt: "2026-04-07T08:00:00.000Z",
    },
    {
      _id: "rest-5",
      name: "Night Oven",
      slug: "night-oven",
      description: "Late-night bakery and dessert bar.",
      owner: {
        _id: "user-4",
        name: "Irina Baker",
        email: "irina.baker@example.com",
      },
      address: {
        street: "22 Moon Avenue",
        city: "Timisoara",
        country: "Romania",
      },
      contact: {
        email: "hello@nightoven.test",
      },
      cuisineType: ["Bakery", "Dessert"],
      status: "suspended",
      createdAt: "2026-02-22T18:00:00.000Z",
      updatedAt: "2026-03-15T18:00:00.000Z",
    },
  ];
}

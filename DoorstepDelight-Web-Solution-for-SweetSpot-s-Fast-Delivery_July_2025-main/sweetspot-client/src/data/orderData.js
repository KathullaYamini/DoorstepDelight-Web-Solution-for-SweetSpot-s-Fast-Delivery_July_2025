// data/orderData.js

// Helper function to create realistic delivery dates and times
const createDeliveryDateTime = (daysFromNow, hour = 14, minute = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + daysFromNow);
  date.setHours(hour, minute, 0, 0);
  return date;
};

// Helper function to format date as YYYY-MM-DD
const formatDateString = (date) => {
  return date.toISOString().split("T")[0];
};

// Helper function to format time as HH:MM
const formatTimeString = (date) => {
  return date.toTimeString().split(":").slice(0, 2).join(":");
};

// Mock order data organized by user ID with enhanced delivery tracking
const ordersData = {
  // User 1 orders
  iT3WaxAgG0cHuxI9JmThKcfvNG63: [
    {
      id: "SW2025-001",
      userId: "iT3WaxAgG0cHuxI9JmThKcfvNG63",
      customerName: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210",

      // Shipping and billing addresses
      shippingAddress: "123 MG Road, Koramangala, Bangalore, Karnataka 560034",
      billingAddress:
        "Priya Sharma, 123 MG Road, Koramangala, Bangalore, Karnataka 560034",

      // Payment information
      paymentMethod: "UPI",

      // Cart items (enhanced structure)
      cartItems: [
        {
          id: 1,
          name: "Chocolate Truffle Delight",
          price: 2850,
          quantity: 1,
          selectedWeight: 1.5,
          eggOption: "Eggless",
          imageURL:
            "https://plus.unsplash.com/premium_photo-1715015439764-1e8d37d5c6c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNha2VzfGVufDB8fDB8fHww",
          description: "Rich chocolate cake with truffle layers",
          flavour: "Chocolate Truffle",
          messageOnCake: "Happy Birthday!",
        },
      ],

      total: 2850,
      orderDate: new Date(
        Date.now() - 2 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(), // 2 days ago

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(0, 18, 0); // Today 6 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "18:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 6:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "18:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "6:00 PM",
          orderCreatedAt: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000
          ).toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 6:00 PM`,
        };
      })(),

      status: 3, // Quality Check
      cakeName: "Chocolate Truffle Delight",
      amount: "₹2,850",
      address: "123 MG Road, Koramangala, Bangalore, Karnataka 560034",
      image:
        "https://plus.unsplash.com/premium_photo-1715015439764-1e8d37d5c6c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGNha2VzfGVufDB8fDB8fHww",
      specialInstructions: "Please deliver after 5 PM",

      // Customer details (from auth)
      customerDetails: {
        userId: "iT3WaxAgG0cHuxI9JmThKcfvNG63",
        displayName: "Priya Sharma",
        email: "priya.sharma@email.com",
        phoneNumber: "+91 98765 43210",
        emailVerified: true,
      },

      // Address details
      addressDetails: {
        shipping: {
          street: "123 MG Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560034",
          latitude: 12.9352,
          longitude: 77.6245,
          coordinates: { lat: 12.9352, lng: 77.6245 },
        },
        billing: {
          name: "Priya Sharma",
          email: "priya.sharma@email.com",
          phone: "+91 98765 43210",
          street: "123 MG Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560034",
        },
        hasSavedAddress: true,
        addressLastUpdated: new Date(
          Date.now() - 10 * 24 * 60 * 60 * 1000
        ).toISOString(),
      },
    },
    {
      id: "SW2025-005",
      userId: "iT3WaxAgG0cHuxI9JmThKcfvNG63",
      customerName: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210",

      shippingAddress: "123 MG Road, Koramangala, Bangalore, Karnataka 560034",
      billingAddress:
        "Priya Sharma, 123 MG Road, Koramangala, Bangalore, Karnataka 560034",
      paymentMethod: "Credit Card",

      cartItems: [
        {
          id: 2,
          name: "Strawberry Shortcake",
          price: 1750,
          quantity: 1,
          selectedWeight: 1.0,
          eggOption: "Eggless",
          imageURL:
            "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3RyYXdiZXJyeSUyMGNha2V8ZW58MHx8MHx8fDA%3D",
          description: "Fresh strawberries with vanilla sponge",
          flavour: "Strawberry Vanilla",
          messageOnCake: "Happy 8th Birthday!",
        },
      ],

      total: 1750,
      orderDate: new Date(
        Date.now() - 1 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(), // Yesterday

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(2, 16, 0); // 2 days from now, 4 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "16:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 4:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "16:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "4:00 PM",
          orderCreatedAt: new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000
          ).toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 4:00 PM`,
        };
      })(),

      status: 1, // Order Confirmed
      cakeName: "Strawberry Shortcake",
      amount: "₹1,750",
      address: "123 MG Road, Koramangala, Bangalore, Karnataka 560034",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3RyYXdiZXJyeSUyMGNha2V8ZW58MHx8MHx8fDA%3D",
      specialInstructions: "Birthday cake for 8-year-old",

      customerDetails: {
        userId: "iT3WaxAgG0cHuxI9JmThKcfvNG63",
        displayName: "Priya Sharma",
        email: "priya.sharma@email.com",
        phoneNumber: "+91 98765 43210",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "123 MG Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560034",
          latitude: 12.9352,
          longitude: 77.6245,
          coordinates: { lat: 12.9352, lng: 77.6245 },
        },
        billing: {
          name: "Priya Sharma",
          email: "priya.sharma@email.com",
          phone: "+91 98765 43210",
          street: "123 MG Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560034",
        },
        hasSavedAddress: true,
        addressLastUpdated: new Date(
          Date.now() - 10 * 24 * 60 * 60 * 1000
        ).toISOString(),
      },
    },
  ],

  // User 2 orders
  ihgIN3T74Hhms6Qx4QUtHy5OhNA3: [
    {
      id: "SW2025-002",
      userId: "ihgIN3T74Hhms6Qx4QUtHy5OhNA3",
      customerName: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 87654 32109",

      shippingAddress:
        "456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      billingAddress:
        "Rajesh Kumar, 456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      paymentMethod: "Cash on Delivery",

      cartItems: [
        {
          id: 3,
          name: "Vanilla Bean Celebration",
          price: 1950,
          quantity: 1,
          selectedWeight: 1.0,
          eggOption: "Egg",
          imageURL:
            "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNha2VzfGVufDB8fDB8fHww",
          description: "Classic vanilla bean cake with cream layers",
          flavour: "Vanilla Bean",
          messageOnCake: "",
        },
      ],

      total: 1950,
      orderDate: new Date(
        Date.now() - 2 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(1, 15, 0); // Tomorrow 3 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "15:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 3:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "15:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "3:00 PM",
          orderCreatedAt: new Date(
            Date.now() - 2 * 24 * 60 * 60 * 1000
          ).toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 3:00 PM`,
        };
      })(),

      status: 2, // Baking in Progress
      cakeName: "Vanilla Bean Celebration",
      amount: "₹1,950",
      address: "456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      image:
        "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGNha2VzfGVufDB8fDB8fHww",
      specialInstructions: "Call before delivery",

      customerDetails: {
        userId: "ihgIN3T74Hhms6Qx4QUtHy5OhNA3",
        displayName: "Rajesh Kumar",
        email: "rajesh.kumar@email.com",
        phoneNumber: "+91 87654 32109",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "456 Brigade Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560038",
          latitude: 12.9716,
          longitude: 77.6412,
          coordinates: { lat: 12.9716, lng: 77.6412 },
        },
        billing: {
          name: "Rajesh Kumar",
          email: "rajesh.kumar@email.com",
          phone: "+91 87654 32109",
          street: "456 Brigade Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560038",
        },
        hasSavedAddress: true,
        addressLastUpdated: new Date(
          Date.now() - 5 * 24 * 60 * 60 * 1000
        ).toISOString(),
      },
    },
    {
      id: "SW2025-006",
      userId: "ihgIN3T74Hhms6Qx4QUtHy5OhNA3",
      customerName: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 87654 32109",

      shippingAddress:
        "456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      billingAddress:
        "Rajesh Kumar, 456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      paymentMethod: "UPI",

      cartItems: [
        {
          id: 4,
          name: "Mango Mousse Cake",
          price: 2650,
          quantity: 1,
          selectedWeight: 2.0,
          eggOption: "Eggless",
          imageURL:
            "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFuZ28lMjBjYWtlfGVufDB8fDB8fHww",
          description: "Light mango mousse with tropical flavors",
          flavour: "Mango",
          messageOnCake: "Congratulations!",
        },
      ],

      total: 2650,
      orderDate: new Date(
        Date.now() - 5 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),

      // Already delivered order
      ...(() => {
        const deliveryDateTime = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000); // Yesterday
        deliveryDateTime.setHours(17, 0, 0, 0);
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "17:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 5:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "17:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "5:00 PM",
          orderCreatedAt: new Date(
            Date.now() - 5 * 24 * 60 * 60 * 1000
          ).toISOString(),
          estimatedDelivery: "Delivered successfully",
        };
      })(),

      status: 5, // Delivered
      cakeName: "Mango Mousse Cake",
      amount: "₹2,650",
      address: "456 Brigade Road, Indiranagar, Bangalore, Karnataka 560038",
      image:
        "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bWFuZ28lMjBjYWtlfGVufDB8fDB8fHww",
      specialInstructions: "Delivered successfully",

      customerDetails: {
        userId: "ihgIN3T74Hhms6Qx4QUtHy5OhNA3",
        displayName: "Rajesh Kumar",
        email: "rajesh.kumar@email.com",
        phoneNumber: "+91 87654 32109",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "456 Brigade Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560038",
          latitude: 12.9716,
          longitude: 77.6412,
          coordinates: { lat: 12.9716, lng: 77.6412 },
        },
        billing: {
          name: "Rajesh Kumar",
          email: "rajesh.kumar@email.com",
          phone: "+91 87654 32109",
          street: "456 Brigade Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560038",
        },
        hasSavedAddress: true,
        addressLastUpdated: new Date(
          Date.now() - 5 * 24 * 60 * 60 * 1000
        ).toISOString(),
      },
    },
  ],

  // User 3 orders
  user789: [
    {
      id: "SW2025-003",
      userId: "user789",
      customerName: "Anita Singh",
      email: "anita.singh@email.com",
      phone: "+91 76543 21098",

      shippingAddress:
        "789 HSR Layout, 27th Main Road, Bangalore, Karnataka 560102",
      billingAddress:
        "Anita Singh, 789 HSR Layout, 27th Main Road, Bangalore, Karnataka 560102",
      paymentMethod: "Debit Card",

      cartItems: [
        {
          id: 5,
          name: "Red Velvet Supreme",
          price: 3200,
          quantity: 1,
          selectedWeight: 1.5,
          eggOption: "Egg",
          imageURL:
            "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FrZXN8ZW58MHx8MHx8fDA%3D",
          description: "Classic red velvet with cream cheese frosting",
          flavour: "Red Velvet",
          messageOnCake: "Happy Anniversary!",
        },
      ],

      total: 3200,
      orderDate: new Date(
        Date.now() - 1 * 24 * 60 * 60 * 1000
      ).toLocaleDateString(),

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(3, 19, 0); // 3 days from now, 7 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "19:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 7:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "19:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "7:00 PM",
          orderCreatedAt: new Date(
            Date.now() - 1 * 24 * 60 * 60 * 1000
          ).toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 7:00 PM`,
        };
      })(),

      status: 4, // Out for Delivery
      cakeName: "Red Velvet Supreme",
      amount: "₹3,200",
      address: "789 HSR Layout, 27th Main Road, Bangalore, Karnataka 560102",
      image:
        "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y2FrZXN8ZW58MHx8MHx8fDA%3D",
      specialInstructions: "Anniversary cake - handle with care",

      customerDetails: {
        userId: "user789",
        displayName: "Anita Singh",
        email: "anita.singh@email.com",
        phoneNumber: "+91 76543 21098",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "789 HSR Layout, 27th Main Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560102",
          latitude: 12.9082,
          longitude: 77.6476,
          coordinates: { lat: 12.9082, lng: 77.6476 },
        },
        billing: {
          name: "Anita Singh",
          email: "anita.singh@email.com",
          phone: "+91 76543 21098",
          street: "789 HSR Layout, 27th Main Road",
          city: "Bangalore",
          state: "Karnataka",
          zipCode: "560102",
        },
        hasSavedAddress: false,
        addressLastUpdated: null,
      },
    },
  ],

  // User 4 orders
  user101: [
    {
      id: "SW2025-004",
      userId: "user101",
      customerName: "Dev Patel",
      email: "dev.patel@email.com",
      phone: "+91 65432 10987",

      shippingAddress:
        "101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      billingAddress:
        "Dev Patel, 101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      paymentMethod: "Net Banking",

      cartItems: [
        {
          id: 6,
          name: "Black Forest Special",
          price: 2400,
          quantity: 1,
          selectedWeight: 1.0,
          eggOption: "Egg",
          imageURL:
            "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNha2VzfGVufDB8fDB8fHww",
          description: "Traditional black forest with cherries and cream",
          flavour: "Black Forest",
          messageOnCake: "",
        },
      ],

      total: 2400,
      orderDate: new Date().toLocaleDateString(),

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(5, 14, 0); // 5 days from now, 2 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "14:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 2:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "14:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "2:00 PM",
          orderCreatedAt: new Date().toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 2:00 PM`,
        };
      })(),

      status: 1, // Order Confirmed
      cakeName: "Black Forest Special",
      amount: "₹2,400",
      address: "101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      image:
        "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNha2VzfGVufDB8fDB8fHww",
      specialInstructions: "Office delivery - ask for reception",

      customerDetails: {
        userId: "user101",
        displayName: "Dev Patel",
        email: "dev.patel@email.com",
        phoneNumber: "+91 65432 10987",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "101 ITPL Main Road",
          city: "Whitefield, Bangalore",
          state: "Karnataka",
          zipCode: "560066",
          latitude: 12.9698,
          longitude: 77.75,
          coordinates: { lat: 12.9698, lng: 77.75 },
        },
        billing: {
          name: "Dev Patel",
          email: "dev.patel@email.com",
          phone: "+91 65432 10987",
          street: "101 ITPL Main Road",
          city: "Whitefield, Bangalore",
          state: "Karnataka",
          zipCode: "560066",
        },
        hasSavedAddress: false,
        addressLastUpdated: null,
      },
    },
    {
      id: "SW2025-007",
      userId: "user101",
      customerName: "Dev Patel",
      email: "dev.patel@email.com",
      phone: "+91 65432 10987",

      shippingAddress:
        "101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      billingAddress:
        "Dev Patel, 101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      paymentMethod: "UPI",

      cartItems: [
        {
          id: 7,
          name: "Lemon Cheesecake",
          price: 1800,
          quantity: 1,
          selectedWeight: 1.0,
          eggOption: "Eggless",
          imageURL:
            "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGVtb24lMjBjaGVlc2VjYWtlfGVufDB8fDB8fHww",
          description: "Tangy lemon cheesecake with graham crust",
          flavour: "Lemon",
          messageOnCake: "",
        },
      ],

      total: 1800,
      orderDate: new Date().toLocaleDateString(),

      // Enhanced delivery tracking data
      ...(() => {
        const deliveryDateTime = createDeliveryDateTime(7, 13, 0); // 7 days from now, 1 PM
        return {
          deliveryDate: deliveryDateTime.toLocaleDateString(),
          deliveryTime: "13:00",
          deliveryDateTime: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 1:00 PM`,
          selectedDeliveryDate: formatDateString(deliveryDateTime),
          selectedDeliveryTime: "13:00",
          preciseDeliveryDateTime: deliveryDateTime.toISOString(),
          selectedTimeSlot: "1:00 PM",
          orderCreatedAt: new Date().toISOString(),
          estimatedDelivery: `${deliveryDateTime.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })} at 1:00 PM`,
        };
      })(),

      status: 1, // Order Confirmed
      cakeName: "Lemon Cheesecake",
      amount: "₹1,800",
      address: "101 ITPL Main Road, Whitefield, Bangalore, Karnataka 560066",
      image:
        "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGVtb24lMjBjaGVlc2VjYWtlfGVufDB8fDB8fHww",
      specialInstructions: "Sugar-free version requested",

      customerDetails: {
        userId: "user101",
        displayName: "Dev Patel",
        email: "dev.patel@email.com",
        phoneNumber: "+91 65432 10987",
        emailVerified: true,
      },

      addressDetails: {
        shipping: {
          street: "101 ITPL Main Road",
          city: "Whitefield, Bangalore",
          state: "Karnataka",
          zipCode: "560066",
          latitude: 12.9698,
          longitude: 77.75,
          coordinates: { lat: 12.9698, lng: 77.75 },
        },
        billing: {
          name: "Dev Patel",
          email: "dev.patel@email.com",
          phone: "+91 65432 10987",
          street: "101 ITPL Main Road",
          city: "Whitefield, Bangalore",
          state: "Karnataka",
          zipCode: "560066",
        },
        hasSavedAddress: false,
        addressLastUpdated: null,
      },
    },
  ],
};

// Service functions to interact with order data

/**
 * Get all orders for a specific user
 * @param {string} userId - The user ID to fetch orders for
 * @returns {Array} Array of order objects for the user
 */
export const getOrdersByUserId = (userId) => {
  if (!userId) {
    console.warn("No userId provided to getOrdersByUserId");
    return [];
  }

  return ordersData[userId] || [];
};

/**
 * Get a specific order by order ID and user ID
 * @param {string} orderId - The order ID to fetch
 * @param {string} userId - The user ID (for security)
 * @returns {Object|null} Order object or null if not found
 */
export const getOrderById = (orderId, userId) => {
  if (!userId || !orderId) {
    console.warn("Missing userId or orderId in getOrderById");
    return null;
  }

  const userOrders = ordersData[userId] || [];
  return userOrders.find((order) => order.id === orderId) || null;
};

/**
 * Get orders by status for a specific user
 * @param {string} userId - The user ID
 * @param {number} status - The status to filter by (1-5)
 * @returns {Array} Array of orders with the specified status
 */
export const getOrdersByStatus = (userId, status) => {
  if (!userId) {
    console.warn("No userId provided to getOrdersByStatus");
    return [];
  }

  const userOrders = ordersData[userId] || [];
  return userOrders.filter((order) => order.status === status);
};

/**
 * Get recent orders for a specific user
 * @param {string} userId - The user ID
 * @param {number} limit - Maximum number of orders to return (default: 5)
 * @returns {Array} Array of recent orders
 */
export const getRecentOrders = (userId, limit = 5) => {
  if (!userId) {
    console.warn("No userId provided to getRecentOrders");
    return [];
  }

  const userOrders = ordersData[userId] || [];
  // Sort by order creation timestamp (most recent first) and limit results
  return userOrders
    .sort((a, b) => {
      const dateA = a.orderCreatedAt
        ? new Date(a.orderCreatedAt)
        : new Date(a.orderDate);
      const dateB = b.orderCreatedAt
        ? new Date(b.orderCreatedAt)
        : new Date(b.orderDate);
      return dateB - dateA;
    })
    .slice(0, limit);
};

/**
 * Enhanced addOrder function to match checkout page data structure
 * @param {string} userId - The user ID
 * @param {Object} orderData - The order data to add (from checkout page)
 * @returns {Object} The created order with generated ID
 */
export const addOrder = (userId, orderData) => {
  if (!userId || !orderData) {
    console.warn("Missing userId or orderData in addOrder");
    return null;
  }

  if (!ordersData[userId]) {
    ordersData[userId] = [];
  }

  // Generate unique order ID
  const orderCount = Object.values(ordersData).flat().length + 1;
  const orderId = `SW2025-${orderCount.toString().padStart(3, "0")}`;

  // Create the new order with enhanced structure matching checkout page
  const newOrder = {
    // Basic order info
    id: orderId,
    userId: userId,

    // Customer information (from checkout)
    customerName: orderData.customerName || "",
    email: orderData.email || "",
    phone: orderData.phone || "",

    // Addresses (from checkout)
    shippingAddress: orderData.shippingAddress || "",
    billingAddress: orderData.billingAddress || "",

    // Payment info
    paymentMethod: orderData.paymentMethod || "Unknown",

    // Cart and pricing
    cartItems: orderData.cartItems || [],
    total: orderData.total || 0,
    amount: orderData.amount || `₹${orderData.total || 0}`,

    // Order timing
    orderDate: orderData.orderDate || new Date().toLocaleDateString(),
    orderCreatedAt: orderData.orderCreatedAt || new Date().toISOString(),

    // Enhanced delivery tracking data (from checkout page)
    deliveryDate: orderData.deliveryDate || "",
    deliveryTime: orderData.deliveryTime || "",
    deliveryDateTime: orderData.deliveryDateTime || "",
    selectedDeliveryDate: orderData.selectedDeliveryDate || "",
    selectedDeliveryTime: orderData.selectedDeliveryTime || "",
    preciseDeliveryDateTime: orderData.preciseDeliveryDateTime || "",
    selectedTimeSlot: orderData.selectedTimeSlot || "",
    estimatedDelivery: orderData.estimatedDelivery || "",

    // Order status and details
    status: orderData.status || 1, // Default to "Order Confirmed"
    cakeName:
      orderData.cakeName ||
      (orderData.cartItems && orderData.cartItems.length > 0
        ? orderData.cartItems[0].name
        : "Custom Order"),
    address: orderData.address || orderData.shippingAddress || "",
    image:
      orderData.image ||
      (orderData.cartItems && orderData.cartItems.length > 0
        ? orderData.cartItems[0].imageURL || orderData.cartItems[0].image
        : ""),
    specialInstructions: orderData.specialInstructions || "",

    // Enhanced customer and address details (from checkout page)
    customerDetails: orderData.customerDetails || {
      userId: userId,
      displayName: orderData.customerName || "",
      email: orderData.email || "",
      phoneNumber: orderData.phone || "",
      emailVerified: false,
    },

    addressDetails: orderData.addressDetails || {
      shipping: {
        street: "",
        city: "",
        state: "",
        zipCode: "",
        latitude: null,
        longitude: null,
        coordinates: null,
      },
      billing: {
        name: orderData.customerName || "",
        email: orderData.email || "",
        phone: orderData.phone || "",
        street: "",
        city: "",
        state: "",
        zipCode: "",
      },
      hasSavedAddress: false,
      addressLastUpdated: null,
    },
  };

  // Add the order to the user's order list
  ordersData[userId].push(newOrder);

  console.log(`Order ${orderId} created successfully for user ${userId}`);

  return newOrder;
};

/**
 * Update order status
 * @param {string} orderId - The order ID to update
 * @param {string} userId - The user ID (for security)
 * @param {number} newStatus - The new status (1-5)
 * @returns {boolean} Success status
 */
export const updateOrderStatus = (orderId, userId, newStatus) => {
  if (!orderId || !userId || !newStatus) {
    console.warn("Missing required parameters in updateOrderStatus");
    return false;
  }

  const userOrders = ordersData[userId] || [];
  const orderIndex = userOrders.findIndex((order) => order.id === orderId);

  if (orderIndex === -1) {
    console.warn(`Order ${orderId} not found for user ${userId}`);
    return false;
  }

  ordersData[userId][orderIndex].status = newStatus;
  console.log(`Order ${orderId} status updated to ${newStatus}`);
  return true;
};

/**
 * Get orders that are due for delivery soon (within next 2 hours)
 * @param {string} userId - The user ID
 * @returns {Array} Array of orders due for delivery
 */
export const getOrdersDueSoon = (userId) => {
  if (!userId) {
    console.warn("No userId provided to getOrdersDueSoon");
    return [];
  }

  const userOrders = ordersData[userId] || [];
  const twoHoursFromNow = new Date(Date.now() + 2 * 60 * 60 * 1000);

  return userOrders.filter((order) => {
    if (order.status === 5 || !order.preciseDeliveryDateTime) return false;

    const deliveryTime = new Date(order.preciseDeliveryDateTime);
    return deliveryTime <= twoHoursFromNow && deliveryTime > new Date();
  });
};

/**
 * Get overdue orders (delivery time has passed but not marked as delivered)
 * @param {string} userId - The user ID
 * @returns {Array} Array of overdue orders
 */
export const getOverdueOrders = (userId) => {
  if (!userId) {
    console.warn("No userId provided to getOverdueOrders");
    return [];
  }

  const userOrders = ordersData[userId] || [];
  const now = new Date();

  return userOrders.filter((order) => {
    if (order.status === 5 || !order.preciseDeliveryDateTime) return false;

    const deliveryTime = new Date(order.preciseDeliveryDateTime);
    return deliveryTime < now;
  });
};

/**
 * Get delivery statistics for a user
 * @param {string} userId - The user ID
 * @returns {Object} Statistics object
 */
export const getDeliveryStats = (userId) => {
  if (!userId) {
    console.warn("No userId provided to getDeliveryStats");
    return {
      total: 0,
      pending: 0,
      delivered: 0,
      overdue: 0,
      dueToday: 0,
    };
  }

  const userOrders = ordersData[userId] || [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const stats = {
    total: userOrders.length,
    pending: userOrders.filter((order) => order.status < 5).length,
    delivered: userOrders.filter((order) => order.status === 5).length,
    overdue: getOverdueOrders(userId).length,
    dueToday: userOrders.filter((order) => {
      if (!order.preciseDeliveryDateTime) return false;
      const deliveryDate = new Date(order.preciseDeliveryDateTime);
      return deliveryDate >= today && deliveryDate < tomorrow;
    }).length,
  };

  return stats;
};

// Export the raw data for development/testing purposes
export const getAllOrdersData = () => ordersData;

// Export order status constants
export const ORDER_STATUS = {
  CONFIRMED: 1,
  BAKING: 2,
  QUALITY_CHECK: 3,
  OUT_FOR_DELIVERY: 4,
  DELIVERED: 5,
};

// Export default
export default {
  getOrdersByUserId,
  getOrderById,
  getOrdersByStatus,
  getRecentOrders,
  addOrder,
  updateOrderStatus,
  getOrdersDueSoon,
  getOverdueOrders,
  getDeliveryStats,
  getAllOrdersData,
  ORDER_STATUS,
};

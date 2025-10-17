import { Vendor, Order, SubscriptionPlan, AdminStats, Service } from '@/types';

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'one-time',
    name: 'One-Time Order',
    price: 25,
    period: 'one-time',
    weightLimit: 10,
    pickupsPerWeek: 1,
    services: ['wash', 'dry', 'fold'],
    description: 'Try our service with a single order',
    features: [
      '10KG load capacity',
      'Wash, dry, and fold service',
      '1 pickup & drop-off',
      'Basic support',
      'No subscription required'
    ],
    isOneTime: true
  },
  {
    id: 'bronze',
    name: 'Bronze Plan',
    price: 49,
    period: 'week',
    weightLimit: 10,
    pickupsPerWeek: 1,
    services: ['wash', 'dry', 'fold'],
    description: 'Perfect for individuals and small households',
    features: [
      '10KG load capacity',
      'Wash, dry, and fold service',
      '1 pickup & drop-off per week',
      'Basic support'
    ]
  },
  {
    id: 'silver',
    name: 'Silver Plan',
    price: 69,
    period: 'week',
    weightLimit: 15,
    pickupsPerWeek: 2,
    services: ['wash', 'dry', 'fold', 'press'],
    description: 'Most popular choice for families',
    features: [
      '15KG load capacity',
      'Wash, dry, and fold service',
      '2 scheduled pickups & drop-offs per week',
      '2 items pressed/dry cleaned',
      'Priority support'
    ],
    isPopular: true
  },
  {
    id: 'platinum',
    name: 'Platinum Plan',
    price: 99,
    period: 'week',
    weightLimit: 20,
    pickupsPerWeek: 2,
    services: ['wash', 'dry', 'fold', 'press', 'dryclean'],
    description: 'Premium service for busy professionals',
    features: [
      '20KG load capacity',
      'Wash, dry, and fold service',
      '2 scheduled pickups & drop-offs per week',
      '4 items pressed/dry cleaned',
      'Premium support',
      'Express delivery option'
    ]
  }
];

export const services: Service[] = [
  { id: 'wash', name: 'Wash', description: 'Professional washing service', price: 5, category: 'wash', isActive: true },
  { id: 'dry', name: 'Dry', description: 'Tumble drying service', price: 3, category: 'dry', isActive: true },
  { id: 'fold', name: 'Fold', description: 'Professional folding service', price: 2, category: 'fold', isActive: true },
  { id: 'press', name: 'Press', description: 'Ironing and pressing service', price: 8, category: 'press', isActive: true },
  { id: 'dryclean', name: 'Dry Clean', description: 'Professional dry cleaning', price: 15, category: 'dryclean', isActive: true }
];

export const vendors: Vendor[] = [
  {
    id: 'vendor-1',
    name: 'Sarah Johnson',
    email: 'sarah@cleanlaundry.com.au',
    phone: '+61 412 345 678',
    businessName: 'Clean Laundry Co.',
    address: '123 Collins Street',
    city: 'Melbourne',
    state: 'VIC',
    postcode: '3000',
    status: 'approved',
    subscriptionPlan: 'silver',
    services: services,
    registrationDate: '2024-01-15',
    lastActive: '2024-01-20',
    totalOrders: 156,
    totalEarnings: 12450,
    adminEarnings: 249,
    rating: 4.8
  },
  {
    id: 'vendor-2',
    name: 'Michael Chen',
    email: 'michael@freshwash.com.au',
    phone: '+61 423 456 789',
    businessName: 'Fresh Wash Services',
    address: '456 George Street',
    city: 'Sydney',
    state: 'NSW',
    postcode: '2000',
    status: 'approved',
    subscriptionPlan: 'platinum',
    services: services,
    registrationDate: '2024-01-10',
    lastActive: '2024-01-20',
    totalOrders: 89,
    totalEarnings: 8900,
    adminEarnings: 178,
    rating: 4.9
  },
  {
    id: 'vendor-3',
    name: 'Emma Wilson',
    email: 'emma@spotless.com.au',
    phone: '+61 434 567 890',
    businessName: 'Spotless Laundry',
    address: '789 Queen Street',
    city: 'Brisbane',
    state: 'QLD',
    postcode: '4000',
    status: 'pending',
    subscriptionPlan: 'bronze',
    services: services.slice(0, 3),
    registrationDate: '2024-01-18',
    lastActive: '2024-01-18',
    totalOrders: 0,
    totalEarnings: 0,
    adminEarnings: 0,
    rating: 0
  },
  {
    id: 'vendor-4',
    name: 'David Brown',
    email: 'david@premiumclean.com.au',
    phone: '+61 445 678 901',
    businessName: 'Premium Clean Solutions',
    address: '321 King William Street',
    city: 'Adelaide',
    state: 'SA',
    postcode: '5000',
    status: 'approved',
    subscriptionPlan: 'silver',
    services: services,
    registrationDate: '2024-01-05',
    lastActive: '2024-01-19',
    totalOrders: 203,
    totalEarnings: 16240,
    adminEarnings: 325,
    rating: 4.7
  },
  {
    id: 'vendor-5',
    name: 'Lisa Anderson',
    email: 'lisa@elitewash.com.au',
    phone: '+61 456 789 012',
    businessName: 'Elite Wash & Dry',
    address: '654 St Georges Terrace',
    city: 'Perth',
    state: 'WA',
    postcode: '6000',
    status: 'suspended',
    subscriptionPlan: 'platinum',
    services: services,
    registrationDate: '2024-01-12',
    lastActive: '2024-01-15',
    totalOrders: 45,
    totalEarnings: 4500,
    adminEarnings: 90,
    rating: 4.2
  }
];

export const orders: Order[] = [
  {
    id: 'order-1',
    vendorId: 'vendor-1',
    customerName: 'John Smith',
    customerEmail: 'john@email.com',
    customerPhone: '+61 400 111 222',
    pickupAddress: '100 Flinders Street, Melbourne VIC 3000',
    deliveryAddress: '100 Flinders Street, Melbourne VIC 3000',
    status: 'delivered',
    items: [
      { id: 'item-1', serviceId: 'wash', serviceName: 'Wash', quantity: 1, price: 5, weight: 8 },
      { id: 'item-2', serviceId: 'dry', serviceName: 'Dry', quantity: 1, price: 3, weight: 8 },
      { id: 'item-3', serviceId: 'fold', serviceName: 'Fold', quantity: 1, price: 2, weight: 8 }
    ],
    totalAmount: 10,
    adminCommission: 0.20,
    vendorEarnings: 9.80,
    orderDate: '2024-01-20T09:00:00Z',
    pickupDate: '2024-01-20T10:00:00Z',
    deliveryDate: '2024-01-20T16:00:00Z'
  },
  {
    id: 'order-2',
    vendorId: 'vendor-2',
    customerName: 'Mary Johnson',
    customerEmail: 'mary@email.com',
    customerPhone: '+61 400 333 444',
    pickupAddress: '200 George Street, Sydney NSW 2000',
    deliveryAddress: '200 George Street, Sydney NSW 2000',
    status: 'in_progress',
    items: [
      { id: 'item-4', serviceId: 'wash', serviceName: 'Wash', quantity: 1, price: 5, weight: 12 },
      { id: 'item-5', serviceId: 'dry', serviceName: 'Dry', quantity: 1, price: 3, weight: 12 },
      { id: 'item-6', serviceId: 'fold', serviceName: 'Fold', quantity: 1, price: 2, weight: 12 },
      { id: 'item-7', serviceId: 'press', serviceName: 'Press', quantity: 2, price: 8, weight: 2 }
    ],
    totalAmount: 18,
    adminCommission: 0.36,
    vendorEarnings: 17.64,
    orderDate: '2024-01-20T11:00:00Z',
    pickupDate: '2024-01-20T12:00:00Z'
  },
  {
    id: 'order-3',
    vendorId: 'vendor-4',
    customerName: 'Robert Davis',
    customerEmail: 'robert@email.com',
    customerPhone: '+61 400 555 666',
    pickupAddress: '300 King William Street, Adelaide SA 5000',
    deliveryAddress: '300 King William Street, Adelaide SA 5000',
    status: 'ready',
    items: [
      { id: 'item-8', serviceId: 'wash', serviceName: 'Wash', quantity: 1, price: 5, weight: 15 },
      { id: 'item-9', serviceId: 'dry', serviceName: 'Dry', quantity: 1, price: 3, weight: 15 },
      { id: 'item-10', serviceId: 'fold', serviceName: 'Fold', quantity: 1, price: 2, weight: 15 }
    ],
    totalAmount: 10,
    adminCommission: 0.20,
    vendorEarnings: 9.80,
    orderDate: '2024-01-20T08:00:00Z',
    pickupDate: '2024-01-20T09:00:00Z'
  },
  {
    id: 'order-4',
    vendorId: 'vendor-1',
    customerName: 'Jennifer Wilson',
    customerEmail: 'jennifer@email.com',
    customerPhone: '+61 400 777 888',
    pickupAddress: '400 Collins Street, Melbourne VIC 3000',
    deliveryAddress: '400 Collins Street, Melbourne VIC 3000',
    status: 'picked_up',
    items: [
      { id: 'item-11', serviceId: 'wash', serviceName: 'Wash', quantity: 1, price: 5, weight: 6 },
      { id: 'item-12', serviceId: 'dry', serviceName: 'Dry', quantity: 1, price: 3, weight: 6 },
      { id: 'item-13', serviceId: 'fold', serviceName: 'Fold', quantity: 1, price: 2, weight: 6 }
    ],
    totalAmount: 10,
    adminCommission: 0.20,
    vendorEarnings: 9.80,
    orderDate: '2024-01-20T13:00:00Z',
    pickupDate: '2024-01-20T14:00:00Z'
  },
  {
    id: 'order-5',
    vendorId: 'vendor-2',
    customerName: 'Christopher Lee',
    customerEmail: 'chris@email.com',
    customerPhone: '+61 400 999 000',
    pickupAddress: '500 George Street, Sydney NSW 2000',
    deliveryAddress: '500 George Street, Sydney NSW 2000',
    status: 'pending',
    items: [
      { id: 'item-14', serviceId: 'wash', serviceName: 'Wash', quantity: 1, price: 5, weight: 10 },
      { id: 'item-15', serviceId: 'dry', serviceName: 'Dry', quantity: 1, price: 3, weight: 10 },
      { id: 'item-16', serviceId: 'fold', serviceName: 'Fold', quantity: 1, price: 2, weight: 10 },
      { id: 'item-17', serviceId: 'dryclean', serviceName: 'Dry Clean', quantity: 1, price: 15, weight: 1 }
    ],
    totalAmount: 25,
    adminCommission: 0.50,
    vendorEarnings: 24.50,
    orderDate: '2024-01-20T15:00:00Z'
  }
];

export const adminStats: AdminStats = {
  totalVendors: vendors.length,
  activeVendors: vendors.filter(v => v.status === 'approved').length,
  pendingVendors: vendors.filter(v => v.status === 'pending').length,
  totalOrders: orders.length,
  totalRevenue: orders.reduce((sum, order) => sum + order.totalAmount, 0),
  adminEarnings: orders.reduce((sum, order) => sum + order.adminCommission, 0),
  monthlyGrowth: 15.2,
  topVendors: vendors.filter(v => v.status === 'approved').sort((a, b) => b.totalEarnings - a.totalEarnings).slice(0, 3),
  recentOrders: orders.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()).slice(0, 5)
};

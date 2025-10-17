export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  businessName: string;
  address: string;
  city: string;
  state: string;
  postcode: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  subscriptionPlan: 'bronze' | 'silver' | 'platinum';
  services: Service[];
  registrationDate: string;
  lastActive: string;
  totalOrders: number;
  totalEarnings: number;
  adminEarnings: number;
  rating: number;
  image?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'wash' | 'dry' | 'fold' | 'press' | 'dryclean';
  isActive: boolean;
}

export interface Order {
  id: string;
  vendorId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupAddress: string;
  deliveryAddress: string;
  status: 'pending' | 'picked_up' | 'in_progress' | 'ready' | 'delivered' | 'cancelled';
  items: OrderItem[];
  totalAmount: number;
  adminCommission: number;
  vendorEarnings: number;
  orderDate: string;
  pickupDate?: string;
  deliveryDate?: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  serviceId: string;
  serviceName: string;
  quantity: number;
  price: number;
  weight?: number;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  period: 'week' | 'month' | 'one-time';
  weightLimit: number;
  pickupsPerWeek: number;
  services: string[];
  description: string;
  features: string[];
  isPopular?: boolean;
  isOneTime?: boolean;
}

export interface AdminStats {
  totalVendors: number;
  activeVendors: number;
  pendingVendors: number;
  totalOrders: number;
  totalRevenue: number;
  adminEarnings: number;
  monthlyGrowth: number;
  topVendors: Vendor[];
  recentOrders: Order[];
}

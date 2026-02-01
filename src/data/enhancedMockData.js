// Mock data for the analytics dashboard

export const generateDailySalesData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      sales: Math.floor(Math.random() * 5000) + 3000,
      revenue: Math.floor(Math.random() * 15000) + 8000,
      orders: Math.floor(Math.random() * 150) + 50,
    });
  }
  
  return data;
};

export const generateRevenueData = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return months.map(month => ({
    month,
    revenue: Math.floor(Math.random() * 100000) + 50000,
    profit: Math.floor(Math.random() * 40000) + 20000,
    expenses: Math.floor(Math.random() * 30000) + 15000,
  }));
};

export const topProducts = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    sales: 1243,
    revenue: 186450,
    growth: 12.5,
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Ergonomic Office Chair',
    sales: 892,
    revenue: 178400,
    growth: 8.3,
    category: 'Furniture',
  },
  {
    id: 3,
    name: 'Smart Watch Pro',
    sales: 1567,
    revenue: 156700,
    growth: -3.2,
    category: 'Electronics',
  },
  {
    id: 4,
    name: 'Laptop Stand Aluminum',
    sales: 2341,
    revenue: 140460,
    growth: 22.1,
    category: 'Accessories',
  },
  {
    id: 5,
    name: 'Mechanical Keyboard RGB',
    sales: 987,
    revenue: 128310,
    growth: 15.7,
    category: 'Electronics',
  },
];

export const recentOrders = [
  {
    id: 'ORD-2024-001',
    customer: 'John Doe',
    product: 'Premium Wireless Headphones',
    amount: 149.99,
    status: 'Delivered',
    date: '2024-01-29',
  },
  {
    id: 'ORD-2024-002',
    customer: 'Jane Smith',
    product: 'Smart Watch Pro',
    amount: 299.99,
    status: 'Processing',
    date: '2024-01-29',
  },
  {
    id: 'ORD-2024-003',
    customer: 'Bob Johnson',
    product: 'Ergonomic Office Chair',
    amount: 199.99,
    status: 'Shipped',
    date: '2024-01-28',
  },
  {
    id: 'ORD-2024-004',
    customer: 'Alice Williams',
    product: 'Laptop Stand Aluminum',
    amount: 59.99,
    status: 'Delivered',
    date: '2024-01-28',
  },
  {
    id: 'ORD-2024-005',
    customer: 'Charlie Brown',
    product: 'Mechanical Keyboard RGB',
    amount: 129.99,
    status: 'Processing',
    date: '2024-01-27',
  },
  {
    id: 'ORD-2024-006',
    customer: 'Diana Prince',
    product: 'Premium Wireless Headphones',
    amount: 149.99,
    status: 'Cancelled',
    date: '2024-01-27',
  },
];

export const stats = [
  {
    id: 1,
    title: 'Total Revenue',
    value: '$486,239',
    change: '+12.5%',
    trend: 'up',
    icon: '💰',
  },
  {
    id: 2,
    title: 'Total Orders',
    value: '8,234',
    change: '+8.2%',
    trend: 'up',
    icon: '📦',
  },
  {
    id: 3,
    title: 'Active Users',
    value: '12,458',
    change: '+15.3%',
    trend: 'up',
    icon: '👥',
  },
  {
    id: 4,
    title: 'Conversion Rate',
    value: '3.24%',
    change: '-2.1%',
    trend: 'down',
    icon: '📊',
  },
];

export const recentActivities = [
  {
    id: 1,
    type: 'order',
    title: 'New Order Received',
    description: 'Order #2024-007 from John Smith for Premium Wireless Headphones',
    time: '2 minutes ago',
    metadata: { amount: '$149.99', status: 'Processing' }
  },
  {
    id: 2,
    type: 'payment',
    title: 'Payment Confirmed',
    description: 'Payment of $299.99 received for Order #2024-006',
    time: '15 minutes ago',
    metadata: { method: 'Credit Card' }
  },
  {
    id: 3,
    type: 'user',
    title: 'New User Registration',
    description: 'Alice Johnson created an account',
    time: '1 hour ago',
    metadata: { source: 'Organic' }
  },
  {
    id: 4,
    type: 'alert',
    title: 'Low Stock Alert',
    description: 'Premium Wireless Headphones - Only 5 units remaining',
    time: '2 hours ago',
    metadata: { action: 'Restock Required' }
  },
  {
    id: 5,
    type: 'order',
    title: 'Order Shipped',
    description: 'Order #2024-003 has been shipped via FedEx',
    time: '3 hours ago',
    metadata: { tracking: 'FX1234567' }
  },
];

export const categories = ['All', 'Electronics', 'Furniture', 'Accessories', 'Clothing', 'Books'];

export const statusOptions = ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
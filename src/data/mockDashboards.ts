import { Dashboard } from '../types/dashboard';

export const mockDashboards: Dashboard[] = [
  {
    id: 'analytics',
    title: 'Website Analytics',
    description: 'Track visitor behavior, page views, and user engagement metrics',
    type: 'analytics',
    lastUpdated: '2025-10-07T10:30:00Z',
    metrics: {
      primary: '124.5K',
      secondary: 'Monthly Visitors',
      trend: 'up'
    }
  },
  {
    id: 'sales',
    title: 'Sales Performance',
    description: 'Monitor revenue, conversions, and sales team performance',
    type: 'sales',
    lastUpdated: '2025-10-07T09:15:00Z',
    metrics: {
      primary: '$89.2K',
      secondary: 'Monthly Revenue',
      trend: 'up'
    }
  },
  {
    id: 'marketing',
    title: 'Marketing Campaigns',
    description: 'Analyze campaign performance, ROI, and lead generation',
    type: 'marketing',
    lastUpdated: '2025-10-07T11:45:00Z',
    metrics: {
      primary: '45.7%',
      secondary: 'Conversion Rate',
      trend: 'stable'
    }
  },
  {
    id: 'operations',
    title: 'System Operations',
    description: 'Monitor system health, uptime, and operational metrics',
    type: 'operations',
    lastUpdated: '2025-10-07T12:00:00Z',
    metrics: {
      primary: '99.8%',
      secondary: 'System Uptime',
      trend: 'stable'
    }
  },
  {
    id: 'finance',
    title: 'Financial Overview',
    description: 'Track expenses, budget allocation, and financial health',
    type: 'finance',
    lastUpdated: '2025-10-07T08:30:00Z',
    metrics: {
      primary: '$156.3K',
      secondary: 'Monthly Budget',
      trend: 'down'
    }
  }
];

export const analyticsData = {
  visitors: [
    { name: 'Jan', visitors: 12400, pageViews: 24800 },
    { name: 'Feb', visitors: 13200, pageViews: 26400 },
    { name: 'Mar', visitors: 11800, pageViews: 23600 },
    { name: 'Apr', visitors: 14500, pageViews: 29000 },
    { name: 'May', visitors: 16200, pageViews: 32400 },
    { name: 'Jun', visitors: 15800, pageViews: 31600 }
  ],
  topPages: [
    { page: '/dashboard', views: 8420 },
    { page: '/products', views: 6230 },
    { page: '/about', views: 4890 },
    { page: '/contact', views: 3450 },
    { page: '/blog', views: 2180 }
  ],
  userSources: [
    { name: 'Organic Search', value: 45, color: '#8884d8' },
    { name: 'Direct', value: 30, color: '#82ca9d' },
    { name: 'Social Media', value: 15, color: '#ffc658' },
    { name: 'Email', value: 10, color: '#ff7300' }
  ]
};

export const salesData = {
  revenue: [
    { month: 'Jan', revenue: 65000, target: 60000 },
    { month: 'Feb', revenue: 72000, target: 65000 },
    { month: 'Mar', revenue: 58000, target: 62000 },
    { month: 'Apr', revenue: 81000, target: 70000 },
    { month: 'May', revenue: 95000, target: 80000 },
    { month: 'Jun', revenue: 89200, target: 85000 }
  ],
  topProducts: [
    { product: 'Premium Plan', sales: 245, revenue: 24500 },
    { product: 'Basic Plan', sales: 189, revenue: 9450 },
    { product: 'Enterprise', sales: 67, revenue: 33500 },
    { product: 'Add-ons', sales: 134, revenue: 6700 }
  ],
  salesTeam: [
    { name: 'Alice Johnson', sales: 45, target: 40 },
    { name: 'Bob Smith', sales: 38, target: 35 },
    { name: 'Carol Wilson', sales: 42, target: 40 },
    { name: 'David Brown', sales: 35, target: 30 }
  ]
};

export const marketingData = {
  campaigns: [
    { name: 'Summer Sale', impressions: 125000, clicks: 5600, conversions: 280 },
    { name: 'Product Launch', impressions: 98000, clicks: 4200, conversions: 189 },
    { name: 'Brand Awareness', impressions: 156000, clicks: 3800, conversions: 145 },
    { name: 'Retargeting', impressions: 45000, clicks: 2100, conversions: 167 }
  ],
  channelPerformance: [
    { channel: 'Google Ads', cost: 8500, conversions: 234, cpa: 36.32 },
    { channel: 'Facebook', cost: 6200, conversions: 189, cpa: 32.80 },
    { channel: 'LinkedIn', cost: 4800, conversions: 98, cpa: 48.98 },
    { channel: 'Email', cost: 1200, conversions: 145, cpa: 8.28 }
  ],
  leadSources: [
    { source: 'Paid Search', leads: 456, value: 35 },
    { source: 'Social Media', leads: 289, value: 22 },
    { source: 'Content Marketing', leads: 234, value: 18 },
    { source: 'Referrals', leads: 167, value: 13 },
    { source: 'Direct', leads: 123, value: 12 }
  ]
};

export const operationsData = {
  systemMetrics: [
    { time: '00:00', cpu: 45, memory: 62, disk: 78 },
    { time: '04:00', cpu: 32, memory: 58, disk: 78 },
    { time: '08:00', cpu: 68, memory: 72, disk: 79 },
    { time: '12:00', cpu: 75, memory: 85, disk: 80 },
    { time: '16:00', cpu: 82, memory: 78, disk: 81 },
    { time: '20:00', cpu: 56, memory: 65, disk: 81 }
  ],
  services: [
    { name: 'API Gateway', status: 'healthy', uptime: 99.9, responseTime: 45 },
    { name: 'Database', status: 'healthy', uptime: 99.8, responseTime: 12 },
    { name: 'Cache Layer', status: 'warning', uptime: 98.5, responseTime: 8 },
    { name: 'File Storage', status: 'healthy', uptime: 99.9, responseTime: 23 }
  ],
  alerts: [
    { id: 1, level: 'warning', message: 'High memory usage on server-02', time: '10:30 AM' },
    { id: 2, level: 'info', message: 'Backup completed successfully', time: '09:15 AM' },
    { id: 3, level: 'error', message: 'Connection timeout on external API', time: '08:45 AM' }
  ]
};

export const financeData = {
  budget: [
    { category: 'Marketing', budgeted: 25000, spent: 23400, remaining: 1600 },
    { category: 'Operations', budgeted: 35000, spent: 31200, remaining: 3800 },
    { category: 'Development', budgeted: 45000, spent: 42800, remaining: 2200 },
    { category: 'Sales', budgeted: 20000, spent: 18900, remaining: 1100 },
    { category: 'Admin', budgeted: 15000, spent: 14600, remaining: 400 }
  ],
  cashFlow: [
    { month: 'Jan', income: 85000, expenses: 62000, profit: 23000 },
    { month: 'Feb', income: 92000, expenses: 68000, profit: 24000 },
    { month: 'Mar', income: 78000, expenses: 59000, profit: 19000 },
    { month: 'Apr', income: 105000, expenses: 75000, profit: 30000 },
    { month: 'May', income: 118000, expenses: 82000, profit: 36000 },
    { month: 'Jun', income: 112000, expenses: 78000, profit: 34000 }
  ],
  expenses: [
    { category: 'Salaries', amount: 45000, percentage: 58 },
    { category: 'Infrastructure', amount: 12000, percentage: 15 },
    { category: 'Marketing', amount: 8500, percentage: 11 },
    { category: 'Operations', amount: 6200, percentage: 8 },
    { category: 'Other', amount: 6300, percentage: 8 }
  ]
};
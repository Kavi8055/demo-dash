export interface Dashboard {
  id: string;
  title: string;
  description: string;
  type: 'analytics' | 'sales' | 'marketing' | 'operations' | 'finance';
  lastUpdated: string;
  metrics: {
    primary: string;
    secondary: string;
    trend: 'up' | 'down' | 'stable';
  };
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}
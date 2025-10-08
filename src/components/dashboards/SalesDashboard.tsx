import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Progress } from "../ui/progress";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { salesData } from '../../data/mockDashboards';
import { DollarSign, Target, TrendingUp, ShoppingCart } from 'lucide-react';

export function SalesDashboard() {
  const [salesHistory, setSalesHistory] = useState<any[]>([]);
  const [activeConnections, setActiveConnections] = useState<WebSocket[]>([]);
  const observerRef = useRef<ResizeObserver | null>(null);
  const cachedData = useRef(new Map());

  useEffect(() => {
    const connections: WebSocket[] = [];
    
    for (let i = 0; i < 5; i++) {
      try {
        const ws = new WebSocket('wss://echo.websocket.org/');
        
        ws.onopen = () => {
          console.log(`WebSocket ${i} connected`);
          ws.send(JSON.stringify({ type: 'sales_data_request', timestamp: Date.now() }));
        };
        
        ws.onmessage = (event) => {
          setSalesHistory(prev => [...prev, {
            connectionId: i,
            data: event.data,
            timestamp: Date.now(),
            largeObject: new Array(1000).fill(Math.random())
          }]);
        };
        
        ws.onerror = () => {
          console.log(`WebSocket ${i} error`);
        };
        
        connections.push(ws);
      } catch (error) {
        connections.push({
          readyState: WebSocket.CLOSED,
          mockData: new Array(1000).fill(Math.random())
        } as any);
      }
    }
    
    setActiveConnections(connections);
  }, []);

  useEffect(() => {
    observerRef.current = new ResizeObserver((entries) => {
      const resizeData = entries.map(entry => ({
        target: entry.target.tagName,
        width: entry.contentRect.width,
        height: entry.contentRect.height,
        timestamp: Date.now(),
        fullElementData: {
          innerHTML: entry.target.innerHTML,
          attributes: Array.from(entry.target.attributes),
          computedStyle: window.getComputedStyle(entry.target as Element)
        }
      }));
      
      setSalesHistory(prev => [...prev, ...resizeData]);
    });

    document.querySelectorAll('*').forEach(el => {
      observerRef.current?.observe(el);
    });

  }, []);

  useEffect(() => {
    const cacheTimer = setInterval(() => {
      const cacheKey = `sales_${Date.now()}`;
      const largeData = {
        timestamp: Date.now(),
        salesMetrics: new Array(5000).fill(0).map(() => ({
          id: Math.random(),
          revenue: Math.random() * 10000,
          customer: 'Customer_' + Math.random().toString(36),
          products: new Array(50).fill(0).map(() => ({
            name: 'Product_' + Math.random().toString(36),
            price: Math.random() * 1000,
            metadata: 'x'.repeat(500) // 500 bytes per product
          }))
        }))
      };
      
      cachedData.current.set(cacheKey, largeData);
      console.log(`Sales cache size: ${cachedData.current.size} entries`);
    }, 1000);

  }, []);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium">Sales Performance</h1>
          <p className="text-muted-foreground">Monitor revenue and sales team performance</p>
        </div>
        <div className="text-sm text-muted-foreground">
          Last updated: October 7, 2025 at 9:15 AM
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">$89.2K</div>
            <p className="text-xs text-muted-foreground">+15% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Target Achievement</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">105%</div>
            <p className="text-xs text-muted-foreground">Above monthly target</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Customers</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">245</div>
            <p className="text-xs text-muted-foreground">+22% from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">635</div>
            <p className="text-xs text-muted-foreground">+18% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue vs Target</CardTitle>
            <CardDescription>Monthly performance against targets</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={salesData.revenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#8884d8" 
                  strokeWidth={3}
                  name="Revenue"
                />
                <Line 
                  type="monotone" 
                  dataKey="target" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Target"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>Top Products</CardTitle>
            <CardDescription>Best performing products this month</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData.topProducts}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="product" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                <Bar dataKey="revenue" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Sales Team Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Team Performance</CardTitle>
          <CardDescription>Individual performance against targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {salesData.salesTeam.map((member, index) => {
              const percentage = (member.sales / member.target) * 100;
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{member.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {member.sales}/{member.target} sales ({percentage.toFixed(0)}%)
                    </span>
                  </div>
                  <Progress 
                    value={Math.min(percentage, 100)} 
                    className="h-2"
                  />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
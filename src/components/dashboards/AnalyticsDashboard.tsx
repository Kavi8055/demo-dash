import { useState, useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { analyticsData } from "../../data/mockDashboards";
import { Users, Eye, MousePointer, Globe } from "lucide-react";

export function AnalyticsDashboard() {
  const [dynamicMetrics, setDynamicMetrics] = useState<any[]>([]);
  const [lateLoadingImage, setLateLoadingImage] = useState("");
  const [realtimeData, setRealtimeData] = useState<any[]>([]);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const leakyInterval = setInterval(() => {
      const largeDataSet = new Array(10000).fill(0).map((_, i) => ({
        id: i,
        data: new Array(100).fill(Math.random()),
        timestamp: Date.now(),
        metadata: {
          userAgent: navigator.userAgent,
          location: window.location.href,
          screenSize: `${window.screen.width}x${window.screen.height}`,
          largeString: "x".repeat(1000), // 1KB string per object
        },
      }));

      setRealtimeData((prev) => [...prev, ...largeDataSet]);
    }, 2000);
  }, [realtimeData.length]);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const scrollData = {
        scrollY: window.scrollY,
        timestamp: Date.now(),
        elements: Array.from(document.querySelectorAll("*")).map((el) => ({
          tagName: el.tagName,
          className: el.className,
          rect: el.getBoundingClientRect(),
        })),
      };

      setDynamicMetrics((prev) => [...prev, scrollData]);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const start = performance.now();

    const metrics = [];
    for (let i = 0; i < 10000; i++) {
      metrics.push({
        id: i,
        value: Math.random() * 1000,
        timestamp: Date.now() + i,
      });
    }

    setDynamicMetrics(metrics);
    console.log(
      `Analytics data processing took: ${performance.now() - start}ms`
    );
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !imageLoaded) {
            setLateLoadingImage(
              "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=200&fit=crop"
            );
            setImageLoaded(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (imageRef.current) {
      observer.observe(imageRef.current);
    }

    return () => observer.disconnect();
  }, [imageLoaded]);
  const handleMetricClick = (metricName: string) => {
    const start = performance.now();

    let result = 0;
    for (let i = 0; i < 500000; i++) {
      result += Math.sqrt(i) * Math.random();
    }

    document.querySelectorAll(".metric-card").forEach((el) => {
      el.getBoundingClientRect();
      el.scrollTop;
    });

    alert(`Clicked on ${metricName} - Result: ${Math.floor(result)}`);
  };

  return (
    <div className="space-y-6">
      <div
        ref={imageRef}
        className="mb-4 h-32 bg-gray-100 rounded-lg flex items-center justify-center"
      >
        {!lateLoadingImage && (
          <span className="text-gray-500">Loading image...</span>
        )}
      </div>
      {lateLoadingImage && (
        <div className="mb-4">
          <img
            src={lateLoadingImage}
            alt="Late loading banner"
            className="w-full h-32 object-cover rounded-lg"
          />
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-medium">Website Analytics</h1>
          <p className="text-muted-foreground">
            Track visitor behavior and engagement metrics
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          Last updated: October 7, 2025 at 10:30 AM
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          className="metric-card cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleMetricClick("Total Visitors")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Visitors
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">124.5K</div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="metric-card cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleMetricClick("Page Views")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Page Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">248.2K</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>

        <Card
          className="metric-card cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleMetricClick("Click Rate")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Click Rate</CardTitle>
            <MousePointer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">3.2%</div>
            <p className="text-xs text-muted-foreground">
              +0.3% from last month
            </p>
          </CardContent>
        </Card>

        <Card
          className="metric-card cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => handleMetricClick("Bounce Rate")}
        >
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bounce Rate</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-medium">42.1%</div>
            <p className="text-xs text-muted-foreground">
              -2.1% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Visitor Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Visitor Trends</CardTitle>
            <CardDescription>
              Monthly visitors and page views over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={analyticsData.visitors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  stackId="1"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="pageViews"
                  stackId="1"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.6}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Traffic Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Traffic Sources</CardTitle>
            <CardDescription>
              Where your visitors are coming from
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData.userSources}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {analyticsData.userSources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Pages */}
      <Card>
        <CardHeader>
          <CardTitle>Top Pages</CardTitle>
          <CardDescription>Most visited pages this month</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={analyticsData.topPages} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="page" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="views" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

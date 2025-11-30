import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { DashboardCard } from "./DashboardCard";
import { AnalyticsDashboard } from "./dashboards/AnalyticsDashboard";
import { SalesDashboard } from "./dashboards/SalesDashboard";
import { MarketingDashboard } from "./dashboards/MarketingDashboard";
import { OperationsDashboard } from "./dashboards/OperationsDashboard";
import { FinanceDashboard } from "./dashboards/FinanceDashboard";
import { PerformanceIssues } from "./PerformanceIssues";
import { mockDashboards } from "../data/mockDashboards";
import { ArrowLeft, LayoutDashboard, AlertTriangle } from "lucide-react";

export function DashboardManager() {
  const [selectedDashboard, setSelectedDashboard] = useState<string | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [lateContent, setLateContent] = useState("");

  useEffect(() => {
    // Simulate data loading without heavy computation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300); // Reduced from 1500ms

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setLateContent("🚨 This banner appeared after page load!");
    }, 3000);
  }, []);

  const handleViewDashboard = (dashboardId: string) => {
    const start = performance.now();

    let result = 0;
    for (let i = 0; i < 200000; i++) {
      result += Math.cos(i) * Math.sin(i);
    }

    const allElements = document.querySelectorAll("*");
    allElements.forEach((el) => {
      el.getBoundingClientRect(); // Force layout
    });

    console.log(`Dashboard selection took: ${performance.now() - start}ms`);
    setSelectedDashboard(dashboardId);
  };

  const handleBackToOverview = () => {
    // Removed heavy computation - direct state update
    setSelectedDashboard(null);
  };

  const renderDashboard = () => {
    switch (selectedDashboard) {
      case "analytics":
        return <AnalyticsDashboard />;
      case "sales":
        return <SalesDashboard />;
      case "marketing":
        return <MarketingDashboard />;
      case "operations":
        return <OperationsDashboard />;
      case "finance":
        return <FinanceDashboard />;
      case "performance":
        return <PerformanceIssues />;
      default:
        return null;
    }
  };

  if (selectedDashboard) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <Button
              variant="outline"
              onClick={handleBackToOverview}
              className="flex items-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard Overview</span>
            </Button>
          </div>
          {renderDashboard()}
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p>Loading dashboard data...</p>
          <p className="text-sm text-muted-foreground">
            Performing heavy computations...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Pre-allocated space to prevent CLS */}
        <div className="mb-4 min-h-[3.5rem]">
          {lateContent && (
            <div className="p-3 bg-orange-100 border border-orange-300 rounded-lg flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <span className="text-orange-800">{lateContent}</span>
            </div>
          )}
        </div>

        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-2">
            <LayoutDashboard className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-medium">Dashboard Manager</h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Monitor and analyze your business metrics across different
            departments
          </p>
        </div>

        <div
          className="mb-8 h-32 rounded-lg bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&h=400&fit=crop)",
          }}
        >
          <div className="h-full bg-black bg-opacity-50 flex items-center justify-center rounded-lg">
            <h2 className="text-white text-2xl font-medium">
              Performance Metrics Dashboard
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDashboards.map((dashboard) => (
            <DashboardCard
              key={dashboard.id}
              dashboard={dashboard}
              onView={handleViewDashboard}
            />
          ))}

          <DashboardCard
            key="performance"
            dashboard={{
              id: "performance",
              title: "Performance Issues",
              description: "Demonstrates LCP, INP, and CLS problems",
              type: "analytics",
              lastUpdated: new Date().toISOString(),
              metrics: {
                primary: "⚠️",
                secondary: "Core Web Vitals",
                trend: "down",
              },
            }}
            onView={handleViewDashboard}
          />
        </div>

        <div className="mt-12 text-center text-muted-foreground">
          <p>
            All data is updated in real-time • Last sync:{" "}
            {new Date().toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}

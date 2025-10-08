import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Eye, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Dashboard } from "../types/dashboard";

interface DashboardCardProps {
  dashboard: Dashboard;
  onView: (dashboardId: string) => void;
}

export function DashboardCard({ dashboard, onView }: DashboardCardProps) {
  const getTrendIcon = () => {
    switch (dashboard.metrics.trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getBadgeVariant = () => {
    switch (dashboard.type) {
      case 'analytics':
        return 'default';
      case 'sales':
        return 'secondary';
      case 'marketing':
        return 'outline';
      case 'operations':
        return 'destructive';
      case 'finance':
        return 'secondary';
      default:
        return 'default';
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{dashboard.title}</CardTitle>
            <CardDescription className="text-sm">
              {dashboard.description}
            </CardDescription>
          </div>
          <Badge variant={getBadgeVariant()} className="capitalize">
            {dashboard.type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-medium">{dashboard.metrics.primary}</span>
              {getTrendIcon()}
            </div>
            <p className="text-sm text-muted-foreground">
              {dashboard.metrics.secondary}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Updated {new Date(dashboard.lastUpdated).toLocaleDateString()}
          </span>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => onView(dashboard.id)}
            className="opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Eye className="h-4 w-4 mr-1" />
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
import { lazy, Suspense } from "react";

const DashboardManager = lazy(() =>
  import("./components/DashboardManager").then((module) => ({
    default: module.DashboardManager,
  }))
);

export default function App() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-lg">Loading Dashboard...</div>
        </div>
      }
    >
      <DashboardManager />
    </Suspense>
  );
}

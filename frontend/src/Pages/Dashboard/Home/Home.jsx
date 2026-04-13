import React, { Suspense, lazy } from "react";
import { Bell, Search } from "lucide-react";

import { apiClient } from "@/lib/apiClient";
import { Badge } from "@/Components/ui/badge";
import { Calendar } from "@/Components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { Input } from "@/Components/ui/input";
import { Skeleton } from "@/Components/ui/skeleton";

const Barchart = lazy(() => import("@/Components/Charts/BarChart"));
const Linechart = lazy(() => import("@/Components/Charts/LineChart"));

function Home() {
  const initiallySelectedDate = new Date();
  const [selectedDate, setSelectedDate] = React.useState(initiallySelectedDate);
  const [search, setSearch] = React.useState('');
  const [kpis, setKpis] = React.useState([]);

  React.useEffect(() => {
    let ignore = false;
    apiClient
      .get("/dashboard/summary")
      .then((response) => {
        if (!ignore) setKpis(response.data || []);
      })
      .catch(() => {
        if (!ignore) {
          setKpis([
            { title: "Products", value: "0", delta: "No data yet" },
            { title: "Low Stock", value: "0", delta: "No data yet" },
            { title: "Categories", value: "0", delta: "No data yet" },
            { title: "Discounts", value: "0", delta: "No data yet" }
          ]);
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">Monitor your business performance in real time.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              className="pl-9"
              type="text"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="button" className="rounded-lg border bg-background p-2 text-muted-foreground hover:text-foreground">
            <Bell size={18} />
          </button>
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {kpis.map((item) => (
          <Card key={item.title}>
            <CardContent className="space-y-2 p-5">
              <p className="text-sm text-muted-foreground">{item.title}</p>
              <p className="text-2xl font-bold">{item.value}</p>
              <Badge variant="secondary">{item.delta} vs last month</Badge>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-lg">Daily Traffic</CardTitle>
            <Badge variant="outline">+2.45%</Badge>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-56 w-full" />}>
              <Barchart />
            </Suspense>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Schedule</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} showOutsideDays={false} />
          </CardContent>
        </Card>

        <Card className="xl:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Weekly Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Skeleton className="h-64 w-full" />}>
              <Linechart />
            </Suspense>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export default Home;

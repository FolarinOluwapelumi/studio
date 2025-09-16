
"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  BookMarked,
  Heart,
  Hotel,
  Star,
  TrendingUp,
} from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { ChartTooltipContent, ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const kpiData = [
  { title: "Total Bookings", value: "12", icon: BookMarked },
  { title: "Favorites", value: "3", icon: Heart },
  { title: "Upcoming Stays", value: "2", icon: Hotel },
  { title: "Loyalty Points", value: "1,200", icon: Star },
];

const spendingData = [
  { month: "Jan", total: Math.floor(Math.random() * 500) + 100 },
  { month: "Feb", total: Math.floor(Math.random() * 500) + 100 },
  { month: "Mar", total: Math.floor(Math.random() * 500) + 100 },
  { month: "Apr", total: Math.floor(Math.random() * 500) + 100 },
  { month: "May", total: Math.floor(Math.random() * 500) + 100 },
  { month: "Jun", total: Math.floor(Math.random() * 500) + 100 },
];

const chartConfig = {
  total: {
    label: "Total",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;


const upcomingBookings = [
  { service: "Premium Accommodation", date: "2023-11-15", status: "Confirmed" },
  { service: "Open Bar", date: "2023-11-16", status: "Confirmed" },
];

const recentActivity = [
    { type: "Booking", description: "Booked Premium Accommodation", time: "2 days ago" },
    { type: "Favorite", description: "Added VR & Games Arcade to favorites", time: "4 days ago" },
    { type: "Review", description: "Left a 5-star review for Open Bar", time: "1 week ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
              <kpi.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Spending Overview</CardTitle>
            <CardDescription>Your spending over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <BarChart data={spendingData} accessibilityLayer>
                <XAxis
                  dataKey="month"
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#888888"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip
                  cursor={{ fill: 'hsla(var(--muted))' }}
                  content={<ChartTooltipContent />}
                />
                <Bar dataKey="total" fill="var(--color-total)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="rounded-full bg-accent/10 p-2 text-accent">
                  {activity.type === 'Booking' && <BookMarked className="h-5 w-5" />}
                  {activity.type === 'Favorite' && <Heart className="h-5 w-5" />}
                  {activity.type === 'Review' && <Star className="h-5 w-5" />}
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Upcoming Bookings</CardTitle>
            <CardDescription>
              Your active and upcoming reservations.
            </CardDescription>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/bookings">View All <ArrowRight className="ml-2 h-4 w-4"/></Link>
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ticket</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {upcomingBookings.map((booking, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{booking.service}</TableCell>
                  <TableCell>{booking.date}</TableCell>
                  <TableCell>
                    <Badge>{booking.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <Button variant="link" size="sm" className="px-0">View Ticket</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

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
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";

const upcomingBookings = [
  { service: "Premium Accommodation", date: "2023-11-15", status: "Confirmed" },
  { service: "Open Bar", date: "2023-11-16", status: "Confirmed" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Loyalty Status</CardTitle>
            <CardDescription>
              You are making great progress towards the next tier!
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 flex items-center justify-between">
              <span className="font-bold text-accent">Silver Tier</span>
              <span className="font-bold text-primary">Gold Tier</span>
            </div>
            <Progress value={66} className="h-3" />
            <p className="mt-2 text-sm text-muted-foreground">
              You're 66% of the way to Gold Tier. Keep it up!
            </p>
            <div className="mt-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-400"/>
                <span className="font-semibold">Available Awards: </span>
                <span>10% off next booking</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Spending Summary</CardTitle>
            <CardDescription>Your spending in the last 30 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">$1,250.75</p>
            <p className="text-sm text-muted-foreground">
              +15% from last month
            </p>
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
            <a href="/dashboard/bookings">View All <ArrowRight className="ml-2 h-4 w-4"/></a>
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

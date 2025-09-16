"use client";

import {
  Activity,
  CreditCard,
  DollarSign,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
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
import React from "react";

const kpiData = [
    { title: "Total Revenue", icon: DollarSign, value: "$45,231.89", change: "+20.1% from last month" },
    { title: "Active Users", icon: Users, value: "+2350", change: "+180.1% from last month" },
    { title: "New Bookings", icon: CreditCard, value: "+12,234", change: "+19% from last month" },
    { title: "Check-ins Today", icon: Activity, value: "+573", change: "+201 since last hour" },
];

const recentBookings = [
    { user: "Olivia Martin", email: "olivia.martin@email.com", service: "Premium Accommodation", amount: "$1,999.00" },
    { user: "Jackson Lee", email: "jackson.lee@email.com", service: "Open Bar", amount: "$39.00" },
    { user: "Isabella Nguyen", email: "isabella.nguyen@email.com", service: "VR & Games Arcade", amount: "$299.00" },
    { user: "William Kim", email: "will@email.com", service: "Swimming Pool Access", amount: "$99.00" },
    { user: "Sofia Davis", email: "sofia.davis@email.com", service: "Lounge Access", amount: "$150.00" },
];

export default function AdminDashboardPage() {
    const [currentTime, setCurrentTime] = React.useState(new Date());

    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Real-time Activity</h2>
                    <p className="text-muted-foreground">An overview of what's happening right now.</p>
                </div>
                <div className="text-right">
                    <p className="font-mono text-xl font-semibold">{currentTime.toLocaleTimeString()}</p>
                    <p className="text-sm text-muted-foreground">{currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {kpiData.map((kpi, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                            <kpi.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{kpi.value}</div>
                            <p className="text-xs text-muted-foreground">{kpi.change}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Service</TableHead>
                                <TableHead className="text-right">Amount</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {recentBookings.map((booking, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <div className="font-medium">{booking.user}</div>
                                        <div className="text-sm text-muted-foreground">{booking.email}</div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{booking.service}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{booking.amount}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

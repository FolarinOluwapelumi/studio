
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, PlusCircle } from "lucide-react";

export default function PaymentsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
        <CardDescription>Manage your saved payment methods.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-4">
                <CreditCard className="h-8 w-8" />
                <div>
                    <p className="font-semibold">Visa ending in 1234</p>
                    <p className="text-sm text-muted-foreground">Expires 12/2028</p>
                </div>
            </div>
            <Button variant="outline">Remove</Button>
        </div>
         <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-4">
                <CreditCard className="h-8 w-8" />
                <div>
                    <p className="font-semibold">Mastercard ending in 5678</p>
                    <p className="text-sm text-muted-foreground">Expires 08/2026</p>
                </div>
            </div>
            <Button variant="outline">Remove</Button>
        </div>
      </CardContent>
      <CardFooter>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add New Payment Method
        </Button>
      </CardFooter>
    </Card>
  );
}

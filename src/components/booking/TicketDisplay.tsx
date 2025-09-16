import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { GenerateDigitalTicketOutput } from "@/ai/flows/generate-digital-ticket";
import { QrCodeIcon } from "@/components/icons/QrCodeIcon";
import { Ticket } from "lucide-react";

interface TicketDisplayProps {
  ticket: GenerateDigitalTicketOutput;
  serviceName: string;
}

export default function TicketDisplay({ ticket, serviceName }: TicketDisplayProps) {
  return (
    <Card className="border-accent bg-accent/5">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <Ticket className="h-6 w-6" />
        </div>
        <CardTitle className="font-headline text-2xl text-primary">Your Digital Ticket</CardTitle>
        <CardDescription>
          Present this ticket upon arrival for the {serviceName}.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6">
        <div className="rounded-lg border bg-background p-4 shadow-inner">
          <QrCodeIcon className="h-36 w-36" />
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Ticket ID</p>
          <p className="font-mono text-lg font-bold text-primary tracking-wider">{ticket.alphanumericId}</p>
        </div>
      </CardContent>
    </Card>
  );
}

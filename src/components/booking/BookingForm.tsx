"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { createBookingAndGenerateTicket } from "@/lib/actions";
import TicketDisplay from "./TicketDisplay";
import type { GenerateDigitalTicketOutput } from "@/ai/flows/generate-digital-ticket";
import { useToast } from "@/hooks/use-toast";

const bookingFormSchema = z.object({
  serviceName: z.string(),
  bookingDate: z.date({
    required_error: "A date is required.",
  }),
  guests: z.coerce
    .number({ invalid_type_error: "Guests must be a number" })
    .int()
    .min(1, { message: "At least one guest is required." }),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

export default function BookingForm({ serviceName }: { serviceName: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const [ticket, setTicket] = useState<GenerateDigitalTicketOutput | null>(
    null
  );
  const { toast } = useToast();

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      serviceName,
      guests: 1,
    },
  });

  async function onSubmit(data: BookingFormValues) {
    setIsLoading(true);
    setTicket(null);
    try {
      const result = await createBookingAndGenerateTicket({
        serviceName: data.serviceName,
        bookingDate: data.bookingDate.toISOString(),
      });

      if (result.success && result.ticket) {
        setTicket(result.ticket);
        toast({
          title: "Booking Successful!",
          description: "Your digital ticket has been generated.",
        });
        form.reset();
      } else {
        throw new Error(result.message || "An unknown error occurred.");
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Booking Failed",
        description:
          error instanceof Error ? error.message : "Could not create booking.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">
          Book Your Experience
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!ticket ? (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="bookingDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "w-full pl-3 text-left font-normal",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="guests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Guests</FormLabel>
                    <FormControl>
                      <Input type="number" min="1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Booking...
                  </>
                ) : (
                  "Book Now"
                )}
              </Button>
            </form>
          </Form>
        ) : (
          <div>
            <TicketDisplay ticket={ticket} serviceName={serviceName} />
            <Button
              variant="outline"
              className="mt-4 w-full"
              onClick={() => setTicket(null)}
            >
              Book Another Service
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

"use server";

import {
  generateDigitalTicket,
} from "@/ai/flows/generate-digital-ticket";

interface BookingData {
    serviceName: string;
    bookingDate: string;
}

export async function createBookingAndGenerateTicket(data: BookingData) {
  try {
    // Here you would typically also save booking details to your database (e.g., Firestore)
    // and process payment before generating a ticket.

    const ticket = await generateDigitalTicket({
      ...data,
      bookingId: `booking-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      userId: "user-123-abc", // This would be the actual authenticated user's ID
    });

    if (ticket && ticket.alphanumericId) {
      return { success: true, ticket };
    } else {
        throw new Error("Ticket generation failed to produce an ID.");
    }
    
  } catch (error) {
    console.error("Error creating booking and generating ticket:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred during booking.",
    };
  }
}

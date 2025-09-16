'use server';

/**
 * @fileOverview Generates a unique and secure digital ticket (QR code or alphanumeric ID) upon successful booking.
 *
 * - generateDigitalTicket - A function that handles the digital ticket generation process.
 * - GenerateDigitalTicketInput - The input type for the generateDigitalTicket function.
 * - GenerateDigitalTicketOutput - The return type for the generateDigitalTicket function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { v4 as uuidv4 } from 'uuid';

const GenerateDigitalTicketInputSchema = z.object({
  bookingId: z.string().describe('The ID of the booking.'),
  userId: z.string().describe('The ID of the user.'),
  serviceName: z.string().describe('The name of the service booked.'),
  bookingDate: z.string().describe('The date of the booking (ISO format).'),
});
export type GenerateDigitalTicketInput = z.infer<typeof GenerateDigitalTicketInputSchema>;

const GenerateDigitalTicketOutputSchema = z.object({
  ticketId: z.string().describe('The unique ID of the digital ticket.'),
  qrCodeDataUri: z.string().optional().describe('The data URI for the QR code image (optional).'),
  alphanumericId: z.string().describe('The alphanumeric ID of the digital ticket.'),
});
export type GenerateDigitalTicketOutput = z.infer<typeof GenerateDigitalTicketOutputSchema>;


export async function generateDigitalTicket(input: GenerateDigitalTicketInput): Promise<GenerateDigitalTicketOutput> {
  return generateDigitalTicketFlow(input);
}

const generateDigitalTicketPrompt = ai.definePrompt({
  name: 'generateDigitalTicketPrompt',
  input: {schema: GenerateDigitalTicketInputSchema},
  output: {schema: GenerateDigitalTicketOutputSchema},
  prompt: `You are a digital ticket generator. Based on the booking information provided, create a unique and secure digital ticket.

Booking ID: {{{bookingId}}}
User ID: {{{userId}}}
Service Name: {{{serviceName}}}
Booking Date: {{{bookingDate}}}

Generate a unique alphanumeric ticket ID.
`, // Removed QR Code generation for simplicity, can be added back with image generation if needed
});


const generateDigitalTicketFlow = ai.defineFlow(
  {
    name: 'generateDigitalTicketFlow',
    inputSchema: GenerateDigitalTicketInputSchema,
    outputSchema: GenerateDigitalTicketOutputSchema,
  },
  async input => {
    // Generate a unique alphanumeric ID using uuid
    const alphanumericId = uuidv4();

    const {output} = await generateDigitalTicketPrompt({...input, alphanumericId});

    return {
      ticketId: alphanumericId, // Assign the generated UUID to ticketId
      alphanumericId: alphanumericId, // Return the alphanumeric ID
    } as GenerateDigitalTicketOutput;
  }
);

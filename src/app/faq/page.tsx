import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const faqs = [
  {
    question: "What is Chillers Hub?",
    answer: "Chillers Hub is a premium hospitality and entertainment platform. We provide a seamless way for users to discover, book, and manage exclusive services like open bars, swimming pools, VR arcades, lounges, and premium accommodations.",
  },
  {
    question: "What kind of services can I book?",
    answer: "We offer a curated selection of luxury and entertainment services, including Open Bar access, Swimming Pool passes, VR & Games Arcade sessions, exclusive Lounge access, and Premium Accommodations.",
  },
  {
    question: "How do I book a service?",
    answer: "To book a service, simply navigate to the 'Services' page, choose the experience you're interested in, select your desired date and number of guests on the service details page, and click 'Book Now'. You'll receive a digital ticket upon successful booking.",
  },
  {
    question: "How do I see my upcoming and past bookings?",
    answer: "You can view all your reservations by visiting your personal 'Dashboard' and navigating to the 'My Bookings' section. This page provides a complete history of your past and upcoming bookings.",
  },
{
    question: "How does the digital ticket work?",
    answer: "Once your booking is confirmed, we generate a unique digital ticket with an alphanumeric ID. You can access this ticket from your dashboard. Simply present this ticket upon arrival at the venue for verification.",
  },
  {
    question: "Can I leave a review for a service?",
    answer: "Yes! We encourage you to share your experience. You can leave a review and a star rating on our 'Community' page. Your feedback helps our community and us to improve.",
  },
];

export default function FaqPage() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Have questions? We're here to help. Find answers to common inquiries below.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
import Image from "next/image";
import { notFound } from "next/navigation";
import { services } from "@/lib/services";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import BookingForm from "@/components/booking/BookingForm";
import ReviewList from "@/components/reviews/ReviewList";
import ReviewForm from "@/components/reviews/ReviewForm";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = PlaceHolderImages.find((img) => img.id === service.slug);

  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {serviceImage && (
                <div className="relative mb-8 h-96 w-full overflow-hidden rounded-lg">
                  <Image
                    src={serviceImage.imageUrl}
                    alt={service.title}
                    data-ai-hint={serviceImage.imageHint}
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex items-center gap-4 mb-4">
                <div className="rounded-full bg-accent/10 p-4 text-accent">
                    <service.icon className="h-8 w-8" />
                </div>
                <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
                    {service.title}
                </h1>
              </div>
              <p className="text-lg text-muted-foreground">
                {service.longDescription}
              </p>

              <Separator className="my-12" />

              {/* Reviews Section */}
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="font-headline text-3xl font-bold text-primary">Guest Reviews</h2>
                    <Button asChild variant="outline">
                      <Link href="/community">
                        View All Reviews <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                  <p className="mt-2 text-muted-foreground">See what others thought about this service.</p>
                </div>

                <ReviewList />
              </div>
            </div>

            {/* Sidebar for Booking */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24">
                <BookingForm serviceName={service.title} />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

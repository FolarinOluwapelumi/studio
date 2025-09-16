import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/services';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ReviewList from '@/components/reviews/ReviewList';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <>
      <Header />
      <div className="flex flex-col">
        {/* Hero Section */}
        <section className="relative h-[60vh] w-full text-white">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              data-ai-hint={heroImage.imageHint}
              fill
              className="object-cover"
              priority
            />
          )}
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
            <h1 className="font-headline text-5xl font-bold md:text-7xl">
              Experience Unmatched Luxury
            </h1>
            <p className="font-body mt-4 max-w-2xl text-lg md:text-xl">
              Welcome to Chillers Hub, your gateway to premium hospitality and
              entertainment.
            </p>
            <Button asChild className="mt-8" size="lg">
              <Link href="/services">
                Explore Services <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-background py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-center font-headline text-4xl font-bold text-primary">
              Our Exquisite Services
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-center text-lg text-muted-foreground">
              Indulge in a world of comfort, excitement, and relaxation. We offer
              a range of services designed to provide you with an unforgettable
              experience.
            </p>
            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const serviceImage = PlaceHolderImages.find(
                  (img) => img.id === service.slug
                );
                return (
                  <Card
                    key={service.id}
                    className="overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
                  >
                    <CardHeader className="p-0">
                      {serviceImage && (
                        <div className="relative h-56 w-full">
                          <Image
                            src={serviceImage.imageUrl}
                            alt={service.title}
                            data-ai-hint={serviceImage.imageHint}
                            fill
                            className="object-cover"
                          />
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center gap-4">
                        <div className="rounded-full bg-accent/10 p-3 text-accent">
                          <service.icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="font-headline text-2xl text-primary">
                          {service.title}
                        </CardTitle>
                      </div>

                      <p className="text-muted-foreground">{service.description}</p>
                      <Button asChild variant="link" className="mt-4 px-0">
                        <Link href={`/services/${service.slug}`}>
                          Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="bg-muted/40 py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <ReviewList />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

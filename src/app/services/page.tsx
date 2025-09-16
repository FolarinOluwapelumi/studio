import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { services } from '@/lib/services';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
              Our Services
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Discover a world of premium experiences tailored for your enjoyment and
              relaxation.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const serviceImage = PlaceHolderImages.find(
                (img) => img.id === service.slug
              );
              return (
                <Card
                  key={service.id}
                  className="group flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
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
                  <CardContent className="flex flex-grow flex-col p-6">
                    <div className="mb-4 flex items-center gap-4">
                      <div className="rounded-full bg-accent/10 p-3 text-accent">
                        <service.icon className="h-6 w-6" />
                      </div>
                      <CardTitle className="font-headline text-2xl text-primary">
                        {service.title}
                      </CardTitle>
                    </div>

                    <p className="flex-grow text-muted-foreground">
                      {service.description}
                    </p>
                    <Button asChild variant="link" className="mt-4 self-start px-0">
                      <Link href={`/services/${service.slug}`}>
                        Book Now <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

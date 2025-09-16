
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Users, Target, Handshake } from "lucide-react";

export default function AboutPage() {
  const aboutImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
              About Chillers Hub
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-muted-foreground">
              Your premier destination for luxury, entertainment, and unforgettable experiences.
            </p>
          </div>

          {aboutImage && (
            <div className="my-12 relative h-[50vh] w-full overflow-hidden rounded-lg">
              <Image
                src={aboutImage.imageUrl}
                alt="Chillers Hub relaxing view"
                data-ai-hint="luxury resort"
                fill
                className="object-cover"
              />
            </div>
          )}

          <div className="mx-auto max-w-5xl space-y-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Story</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Chillers Hub was founded with a simple yet powerful vision: to create a seamless platform for accessing the world's most exclusive hospitality and entertainment services. We believe that luxury is not just about opulence, but about the quality of experience. From serene poolside relaxation and vibrant open bars to immersive VR arcades and tranquil lounges, we curate every service to ensure it meets our high standards of excellence. Our journey began with a passion for travel and a desire to make premium experiences more accessible to everyone.
                </p>
              </div>
              <div className="flex justify-center">
                 <Handshake className="h-48 w-48 text-accent/20" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="flex justify-center md:order-2">
                 <Target className="h-48 w-48 text-accent/20" />
              </div>
              <div className="md:order-1">
                <h2 className="font-headline text-3xl font-bold text-primary mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our mission is to redefine the landscape of luxury and entertainment. We aim to connect our discerning users with a handpicked selection of premium services, ensuring every booking is a gateway to an unforgettable memory. By leveraging cutting-edge technology, we make discovering, booking, and managing your experiences effortless. We are committed to fostering a community of 'chillers' who appreciate the finer things in life and seek out moments of joy, relaxation, and excitement.
                </p>
              </div>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary mb-4">Meet the Team</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Behind Chillers Hub is a diverse team of hospitality experts, tech innovators, and passionate travelers. We share a common goal: to build a platform that we, as users, would love. Our collective experience in the luxury and tech industries allows us to understand the nuances of what makes an experience truly special. We are constantly exploring new services, refining our platform, and listening to our community to make Chillers Hub the ultimate destination for premium experiences.
                </p>
              </div>
              <div className="flex justify-center">
                 <Users className="h-48 w-48 text-accent/20" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

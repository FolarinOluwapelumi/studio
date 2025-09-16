import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ReviewList from "@/components/reviews/ReviewList";
import ReviewForm from "@/components/reviews/ReviewForm";
import { Separator } from "@/components/ui/separator";

export default function CommunityPage() {
  return (
    <>
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">
            <h1 className="font-headline text-4xl font-bold text-primary md:text-5xl">
              Community Hub
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              See what our guests are saying and share your own experience with the Chillers Hub community.
            </p>
          </div>

          <Separator className="my-12" />

          <div className="space-y-12">
            <ReviewList />
            <ReviewForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

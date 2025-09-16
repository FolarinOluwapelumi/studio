import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Review } from "@/lib/types";
import { StarRating } from "./StarRating";
import { User } from "lucide-react";

const mockReviews: Review[] = [
  {
    id: "1",
    author: "Alice Johnson",
    rating: 5,
    comment: "Absolutely stunning experience! The service was impeccable and the atmosphere was magical. Highly recommend the premium accommodation.",
    date: "2 weeks ago",
  },
  {
    id: "2",
    author: "Bob Williams",
    rating: 4,
    comment: "The VR arcade was a blast! A great selection of games. The lounge was also very comfortable, though the service was a bit slow.",
    date: "1 month ago",
  },
  {
    id: "3",
    author: "Charlie Brown",
    rating: 5,
    comment: "I've never felt more relaxed. The swimming pool area is a true oasis. Will definitely be coming back for more.",
    date: "3 days ago",
  },
];

export default function ReviewList() {
  return (
    <div className="space-y-8">
      <h3 className="font-headline text-3xl font-bold text-primary">
        What Our Guests Say
      </h3>
      {mockReviews.map((review) => (
        <Card key={review.id} className="bg-background/50">
          <CardHeader>
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarFallback>
                  <User />
                </AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{review.author}</CardTitle>
                <div className="text-xs text-muted-foreground">{review.date}</div>
              </div>
              <div className="ml-auto">
                <StarRating rating={review.rating} readOnly />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{review.comment}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

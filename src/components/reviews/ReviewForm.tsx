"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StarRating } from "./StarRating";
import { useToast } from "@/hooks/use-toast";
import { Input } from "../ui/input";

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [author, setAuthor] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || !comment.trim() || !author.trim()) {
      toast({
        variant: "destructive",
        title: "Incomplete Review",
        description: "Please provide your name, a rating, and a comment.",
      });
      return;
    }
    console.log({ author, rating, comment });
    toast({
      title: "Review Submitted",
      description: "Thank you for your feedback!",
    });
    setAuthor("");
    setRating(0);
    setComment("");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl text-primary">
          Leave a Review
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="author" className="mb-2 block text-sm font-medium">Your Name</label>
            <Input id="author" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="John Doe" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Your Rating</label>
            <StarRating rating={rating} onRatingChange={setRating} />
          </div>
          <div>
            <label htmlFor="comment" className="mb-2 block text-sm font-medium">Your Comment</label>
            <Textarea
              id="comment"
              placeholder="Tell us about your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />
          </div>
          <Button type="submit" className="w-full">
            Submit Review
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

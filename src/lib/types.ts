export type Service = {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
};

export type Review = {
  id: string;
  author: string;
  avatar?: string;
  rating: number;
  comment: string;
  date: string;
};

export type Booking = {
  id: string;
  service: string;
  user: string;
  date: string;
  guests: number;
  status: "Confirmed" | "Completed" | "Cancelled";
};

export type User = {
  id:string;
  name: string;
  email: string;
  memberSince: string;
  bookings: number;
  status: "Active" | "Inactive";
};

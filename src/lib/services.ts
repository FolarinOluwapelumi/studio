import { BedDouble, Gamepad2, GlassWater, Sofa, Waves } from "lucide-react";
import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "1",
    slug: "open-bar",
    title: "Open Bar",
    icon: GlassWater,
    description: "Enjoy unlimited access to our premium selection of spirits, wines, and cocktails.",
    longDescription: "Our Open Bar service provides an exquisite experience for connoisseurs and casual drinkers alike. With a menu curated by world-class mixologists, you'll have unlimited access to a premium selection of international spirits, fine wines, and handcrafted cocktails. The sophisticated ambiance and attentive staff ensure a memorable evening.",
    image: "open-bar",
  },
  {
    id: "2",
    slug: "swimming-pool",
    title: "Swimming Pool Access",
    icon: Waves,
    description: "Dive into relaxation at our serene, temperature-controlled swimming pools.",
    longDescription: "Escape the everyday and dive into pure relaxation. Our state-of-the-art swimming facilities include multiple temperature-controlled pools, comfortable sun loungers, and poolside service. Whether you're looking for a refreshing morning swim or a lazy afternoon under the sun, our pool area is your personal oasis.",
    image: "swimming-pool",
  },
  {
    id: "3",
    slug: "vr-arcade",
    title: "VR & Games Arcade",
    icon: Gamepad2,
    description: "Immerse yourself in other worlds with our cutting-edge VR and classic arcade games.",
    longDescription: "Step into a new reality at our VR & Games Arcade. Featuring the latest in virtual reality technology and a nostalgic collection of classic arcade machines, it's the perfect place for adventure and fun. Compete with friends, embark on solo quests, and experience gaming like never before.",
    image: "vr-arcade",
  },
  {
    id: "4",
    slug: "lounge-access",
    title: "Lounge Access",
    icon: Sofa,
    description: "Unwind in our exclusive lounges, offering comfort, privacy, and complimentary refreshments.",
    longDescription: "Our exclusive lounges are designed for your ultimate comfort and privacy. With plush seating, a quiet atmosphere, and a selection of complimentary refreshments and snacks, it's the ideal space to unwind, catch up on work, or simply relax before your next engagement. Enjoy a peaceful retreat from the hustle and bustle.",
    image: "lounge-access",
  },
  {
    id: "5",
    slug: "premium-accommodation",
    title: "Premium Accommodation",
    icon: BedDouble,
    description: "Experience the pinnacle of luxury in our beautifully designed rooms and suites.",
    longDescription: "Indulge in the pinnacle of luxury with our Premium Accommodations. Each room and suite is meticulously designed with elegant furnishings, modern amenities, and breathtaking views. From plush bedding to spacious bathrooms and personalized service, every detail is crafted to ensure your stay is nothing short of extraordinary.",
    image: "premium-accommodation",
  },
];

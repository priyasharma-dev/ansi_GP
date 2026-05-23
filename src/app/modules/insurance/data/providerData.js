// providerData.js – default GEICO mock; replace with real API data

import {
  CarFront,
  Gauge,
  GraduationCap,
  House,
  ShieldCheck,
  Ship,
  Star,
  Store,
  BadgeDollarSign,
  Coins,
  Shield,
  Smartphone,
} from "lucide-react";

export const GEICO_PROVIDER = {
  id: "geico",
  providerName: "GEICO",
  label: "Best Overall",
  rating: "4.4",
  reviews: "22K+",
  status: "Great",

  // Hero
  detailSummary:
    "GEICO offers affordable rates, a smooth digital experience, and reliable coverage options trusted by millions of drivers.",

  // Quote card
  priceValue: "$89",
  priceSuffix: "/ mo",
  subtitle: "Rates vary based on driving history, location, and vehicle type.",
  availability: "Available in all 50 states",
  callToAction: "Call Now",
  phoneNumber: "(800) 947-8282",
  phoneHours: "Available 7 AM – 10 PM (EST)",
  websiteUrl:
    "https://www.figma.com/design/4MbBwYGtvs9vppyuKabrdz/Alt-f-redesign-Final?node-id=3108-5&p=f&t=jUfElKbpFL7MDwDk-0",

  // Quick Facts
  quickFacts: [
    { label: "AM Best Rating", value: "A++ (Superior)", icon: "shield" },
    { label: "Quote Speed", value: "2 mins", icon: "timer" },
    { label: "Claims Satisfaction", value: "4.4 / 5 (22K+)", icon: "badge" },
    { label: "Discounts", value: "13+ Available", icon: "coins" },
  ],

  // Trust pills (hero)
  trustBadges: [
    { label: "A++ AM Best Rating" },
    { label: "Licensed in all 50 states" },
    { label: "24/7 Customer Support" },
  ],

  // Why ANSI Recommends
  features: [
    {
      title: "Affordable Rates",
      description: "Some of the lowest average rates in the industry.",
      icon: BadgeDollarSign,
    },
    {
      title: "High Satisfaction",
      description: "High customer satisfaction and claims experience.",
      icon: Shield,
    },
    {
      title: "Easy & Fast",
      description: "Quick quotes, easy online process, and mobile app.",
      icon: Smartphone,
    },
    {
      title: "Great Discounts",
      description: "Multiple discount opportunities to help you save more.",
      icon: Coins,
    },
  ],

  // Coverage options
  coverageOptions: [
    { label: "Auto", value: "Protect your car and yourself on the road.", icon: CarFront },
    { label: "Homeowners", value: "Protect your home and personal belongings.", icon: House },
    { label: "Renters", value: "Affordable coverage for your apartment or rental.", icon: Store },
    { label: "Motorcycle / Off-Road", value: "Coverage for bikes, ATVs, and more.", icon: Gauge },
    { label: "Boat", value: "Protection for your boat and water adventures.", icon: Ship },
    { label: "Commercial Auto", value: "Coverage for your business vehicles.", icon: ShieldCheck },
  ],

  // Discounts
  discountItems: [
    { label: "Safe Driver", value: "Up to 25%", icon: ShieldCheck },
    { label: "Multi-Policy", value: "Up to 25%", icon: House },
    { label: "Good Student", value: "Up to 15%", icon: GraduationCap },
    { label: "Military", value: "Up to 15%", icon: Star },
    { label: "Low Mileage", value: "Up to 20%", icon: Gauge },
  ],

  // Reviews
  customerReviews: [
    {
      name: "Michelle R.",
      rating: 4,
      date: "2 days ago",
      text: "Easy to get a quote and great rates. The app makes managing my policy so convenient!",
    },
    {
      name: "James T.",
      rating: 5,
      date: "1 week ago",
      text: "Excellent customer service and fast claims process. Highly recommend GEICO.",
    },
    {
      name: "Sarah K.",
      rating: 4,
      date: "2 weeks ago",
      text: "Saved a lot by switching to GEICO. Very happy with the experience!",
    },
  ],
};
export const services = [
  {
    id: "body-wash",
    title: "Body Washing",
    description:
      "Quick and efficient exterior wash to maintain vehicle cleanliness.",
    price: {
      sedan: "AED 20",
      suv: "AED 25",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "A fast yet thorough exterior cleaning service using premium shampoos and safe washing techniques, ideal for regular vehicle upkeep.",
    process: [
      "Pre-rinse to remove dust and dirt",
      "Foam application using high-pressure cannon",
      "Hand wash with microfiber mitts",
      "Wheel and tire cleaning",
      "Final rinse and towel drying",
    ],
    duration: "15-20 minutes",
    category: "wash",
  },
  {
    id: "steam-wash",
    title: "Steam Washing",
    description:
      "High-temperature steam cleaning for deep exterior and underbody hygiene.",
    price: {
      sedan: "AED 40",
      suv: "AED 50",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Steam wash removes stubborn dirt, grime, and bacteria without damaging paint, ideal for eco-conscious deep cleaning.",
    process: [
      "Pre-rinse",
      "Steam cleaning of body panels and underbody",
      "High-pressure rinse",
      "Wipe down with microfiber cloth",
    ],
    duration: "30-40 minutes",
    category: "wash",
  },
  {
    id: "full-wash",
    title: "Full Washing",
    description:
      "Complete interior and exterior wash for overall vehicle cleanliness.",
    price: {
      sedan: "AED 35",
      suv: "AED 45",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Comprehensive service covering both inside and outside of your car, ensuring a fresh and clean vehicle experience.",
    process: [
      "Exterior pre-rinse and foam wash",
      "Hand wash and drying",
      "Interior vacuuming and dusting",
      "Glass cleaning and wipe down",
    ],
    duration: "30-45 minutes",
    category: "wash",
  },
  {
    id: "body-polish",
    title: "Body Polishing / Exterior Detailing",
    description: "Restores paint gloss and removes minor imperfections.",
    price: {
      sedan: "AED 300",
      suv: "AED 350",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Removes swirl marks, light scratches, and oxidation through professional polishing techniques, restoring paint clarity and depth.",
    process: [
      "Paint surface inspection",
      "Clay bar treatment",
      "Machine polishing with compounds",
      "Buffing and surface sealing",
    ],
    duration: "2-3 hours",
    category: "detailing",
  },
  {
    id: "interior-detail",
    title: "Interior Cleaning / Interior Detailing",
    description: "Deep cleaning of seats, carpets, dashboard, and more.",
    price: {
      sedan: "AED 300",
      suv: "AED 350",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Thorough interior detailing to remove stains, odors, and dust from all surfaces, providing a refreshed cabin environment.",
    process: [
      "Vacuuming seats, floors, and trunk",
      "Steam cleaning carpets and upholstery",
      "Dashboard and console detailing",
      "Leather treatment or fabric protection",
    ],
    duration: "2-3 hours",
    category: "detailing",
  },
  {
    id: "car-painting",
    title: "Car Painting",
    description:
      "High-quality paint services for full-body repaint or touch-up.",
    price: {
      sedan: "AED 300",
      suv: "AED 350",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Professional-grade paint application for damage repair or complete vehicle refresh. Color matching and finish guaranteed.",
    process: [
      "Surface preparation and sanding",
      "Priming and masking",
      "Spray painting",
      "Clear coat application and drying",
      "Polishing and finishing",
    ],
    duration: "1-2 days",
    category: "paint",
  },
  {
    id: "ceramic-coating",
    title: "Ceramic Coating",
    description: "Advanced protection with long-lasting ceramic finish.",
    price: {
      sedan: "AED 800",
      suv: "AED 900",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "Durable ceramic coating that bonds with paint to offer hydrophobic and scratch-resistant properties for years.",
    process: [
      "Surface prep and decontamination",
      "Paint correction if needed",
      "Ceramic application in layers",
      "Curing and inspection",
    ],
    duration: "8-12 hours",
    category: "protection",
  },
  {
    id: "ppf",
    title: "Paint Protection Film (PPF)",
    description:
      "Invisible film layer to protect your car from scratches and chips.",
    price: {
      sedan: "AED 5500",
      suv: "AED 6500",
    },
    image: "/placeholder.svg?height=250&width=400",
    detailedDescription:
      "High-quality, self-healing PPF provides superior protection against stone chips, scratches, and UV damage.",
    process: [
      "Wash and paint surface prep",
      "Panel-by-panel film application",
      "Bubble removal and alignment",
      "Curing and final inspection",
    ],
    duration: "2-3 days",
    category: "protection",
  },
];

export const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    rating: 5,
    review:
      "Exceptional service! My Mercedes looks brand new after their premium detailing. The attention to every detail is remarkable. Worth every dirham!",
    image: "/placeholder.svg?height=60&width=60",
    service: "Premium Detailing",
    date: "2 weeks ago",
  },
  {
    name: "Sarah Johnson",
    rating: 5,
    review:
      "Best car wash in the area! Been coming here with my BMW for 2 years. Consistently excellent results every time. The team is professional and friendly.",
    image: "/placeholder.svg?height=60&width=60",
    service: "Express Car Wash",
    date: "1 month ago",
  },
  {
    name: "Mohammed Khalil",
    rating: 5,
    review:
      "Professional team and premium products. My Audi has never looked better. Highly recommend their ceramic coating service! Long-lasting protection.",
    image: "/placeholder.svg?height=60&width=60",
    service: "Ceramic Coating",
    date: "3 weeks ago",
  },
  {
    name: "Lisa Chen",
    rating: 5,
    review:
      "Amazing interior detailing service! They transformed my car's interior completely. Very thorough work and reasonable pricing. Will definitely return.",
    image: "/placeholder.svg?height=60&width=60",
    service: "Interior Detailing",
    date: "1 week ago",
  },
  {
    name: "Omar Hassan",
    rating: 5,
    review:
      "Fast and efficient service without compromising quality. The express wash is perfect for my busy schedule. Great value for money!",
    image: "/placeholder.svg?height=60&width=60",
    service: "Express Car Wash",
    date: "4 days ago",
  },
  {
    name: "Jennifer Martinez",
    rating: 5,
    review:
      "The full detailing package exceeded my expectations. My car looks showroom ready! Professional staff and excellent customer service throughout.",
    image: "/placeholder.svg?height=60&width=60",
    service: "Full Detailing Package",
    date: "2 weeks ago",
  },
];

export const galleryImages = [
  {
    id: 1,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "Luxury Car Exterior Transformation",
  },
  {
    id: 2,
    src: "/placeholder.svg?height=400&width=600",
    category: "shop",
    title: "Professional Car Wash Facility",
  },
  {
    id: 3,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "Ceramic Coating Application",
  },
  {
    id: 4,
    src: "/placeholder.svg?height=400&width=600",
    category: "warehouse",
    title: "Professional Equipment Storage",
  },
  {
    id: 5,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "BMW Interior Detailing",
  },
  {
    id: 6,
    src: "/placeholder.svg?height=400&width=600",
    category: "shop",
    title: "Expert Team at Work",
  },
  {
    id: 7,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "Mercedes Premium Wax & Polish",
  },
  {
    id: 8,
    src: "/placeholder.svg?height=400&width=600",
    category: "warehouse",
    title: "Premium Car Care Products",
  },
  {
    id: 9,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "Audi Engine Bay Detailing",
  },
  {
    id: 10,
    src: "/placeholder.svg?height=400&width=600",
    category: "shop",
    title: "Modern Wash Bay Facility",
  },
  {
    id: 11,
    src: "/placeholder.svg?height=400&width=600",
    category: "warehouse",
    title: "Professional Detailing Tools",
  },
  {
    id: 12,
    src: "/placeholder.svg?height=400&width=600",
    category: "cars",
    title: "Luxury SUV Complete Transformation",
  },
];

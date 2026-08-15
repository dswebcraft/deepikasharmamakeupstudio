export const BUSINESS_NAME = "Deepika Sharma Makeup Studio & Academy";
export const BUSINESS_FOUNDER = "Deepika Sharma";
export const BUSINESS_ROLE = "Lakmé Academy Certified Professional Makeup Artist & Master Trainer";
export const BUSINESS_QUALIFICATION = "Certified in Professional Makeup & Cosmetics from Lakmé Academy";
export const BUSINESS_TAGLINE = "Redefining Elegance with Lakmé Certified Royal Bridal & Beauty Artistry";

// Central Contact & Location Configuration
export const BUSINESS_WHATSAPP = "919580494058";
export const BUSINESS_PHONE = "+91 95804 94058";
export const BUSINESS_EMAIL = "contact@deepikamakeupstudio.com";
export const BUSINESS_GPS_LINK = "https://share.google/EkvioIOPE4Hhcdjxj";
export const BUSINESS_ADDRESS = "LB0738, Lakhpedabagh Road, Behind Akash Palace, Barabanki, Uttar Pradesh 225001";
export const BUSINESS_MAP_IFRAME_SRC = "https://maps.google.com/maps?q=Deepika%20Sharma%20Makeup%20Studio%20%26%20Academy%2C%20LB0738%2C%20Lakhpedabagh%20Rd%2C%20behind%20akash%20palace%2C%20Barabanki%2C%20Uttar%20Pradesh%20225001&output=embed";
export const BUSINESS_TIMINGS = "Monday - Sunday: 9:00 AM to 8:00 PM (Prior Appointment Recommended)";
export const BUSINESS_INSTAGRAM_HANDLE = "@deepikamakeupstudiobbk";
export const BUSINESS_INSTAGRAM_LINK = "https://instagram.com/deepikamakeupstudiobbk";
export const BUSINESS_FACEBOOK_HANDLE = "Deepika Sharma Makeup Studio & Academy";
export const BUSINESS_FACEBOOK_LINK = "https://www.facebook.com/profile.php?id=61582124738749";
export const BUSINESS_YOUTUBE_LINK = "https://youtube.com/@deepikamakeupstudiobbk";
export const BUSINESS_FOUNDER_IMAGE = "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%201.jpg";

export interface ServiceItem {
  id: string;
  name: string;
  category: "Bridal" | "Party" | "Pre-Wedding" | "Styling";
  price: string;
  originalPrice?: string;
  description: string;
  features: string[];
  image: string;
  popular?: boolean;
  estimatedDuration?: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "hd-bridal",
    name: "HD Bridal Makeup",
    category: "Bridal",
    price: "₹15,000",
    originalPrice: "₹18,000",
    estimatedDuration: "3.5 Hours",
    description: "High-definition camera-ready bridal makeup featuring light-reflecting pigments, premium lashes, intricate hair styling, and lehenga draping.",
    features: [
      "Ultra-fine HD finish suitable for 4K photography",
      "Sweat & tear resistant for 16+ hours",
      "Includes premium mink lashes & skin prep",
      "Complete bridal hair styling with flower accessories",
      "Lehenga / Saree & Dupatta draping included"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%201.jpg",
    popular: true
  },
  {
    id: "airbrush-bridal",
    name: "Airbrush Bridal Makeup",
    category: "Bridal",
    price: "₹22,000",
    originalPrice: "₹25,000",
    estimatedDuration: "3.5 Hours",
    description: "Silicone-based airbrush technique for weightless, poreless, transfer-proof perfection that lasts all day and night.",
    features: [
      "Weightless airbrush silicone application",
      "100% water-proof & transfer-proof base",
      "Customized 3D eye makeup & mink lashes",
      "Deluxe bridal hair design with hair extensions setup",
      "Double dupatta draping & jewelry fixing"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%206.jpg",
    popular: true
  },
  {
    id: "engagement-glam",
    name: "Engagement Glam Look",
    category: "Pre-Wedding",
    price: "₹8,500",
    originalPrice: "₹10,000",
    estimatedDuration: "2.0 Hours",
    description: "Soft romantic glam with glowing skin, soft winged eye, peach or rose blush, and elegant floral or textured hairstyle.",
    features: [
      "Soft focus dewy base",
      "Custom lip shade & soft lash enhancement",
      "Textured hairstyle or romantic waves",
      "Dupatta / Chunni pinning"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%2013.jpg"
  },
  {
    id: "reception-glam",
    name: "Reception Royal Look",
    category: "Bridal",
    price: "₹10,000",
    originalPrice: "₹12,000",
    estimatedDuration: "2.5 Hours",
    description: "Bold evening glam with glitter or smokey eyes, long-lasting contour, glossy/matte statement lips, and modern hair styling.",
    features: [
      "HD evening glow finish",
      "Glitter or intense smokey eye styling",
      "Statement lip & sharp contouring",
      "Gown or Indo-western outfit draping"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%2024.jpg"
  },
  {
    id: "party-makeup",
    name: "Signature Party Makeup",
    category: "Party",
    price: "₹3,500",
    originalPrice: "₹4,500",
    estimatedDuration: "1.5 Hours",
    description: "Elegant makeup for wedding guests, bridesmaids, or festive celebrations tailored to your outfit and personal aesthetic.",
    features: [
      "Long-wearing HD base",
      "Lash application & eyeshadow gradient",
      "Standard party hair styling (curls/straight/bun)",
      "Saree or Dupatta setting"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Party%20Makeup%20Brabanki%201.jpg"
  },
  {
    id: "haldi-mehndi",
    name: "Haldi & Mehndi Aesthetic Look",
    category: "Pre-Wedding",
    price: "₹5,000",
    originalPrice: "₹6,500",
    estimatedDuration: "1.5 Hours",
    description: "Fresh, vibrant, natural-looking glow with floral floral-accent hair styling perfect for day-time traditional ceremonies.",
    features: [
      "Hydrating fresh-faced finish",
      "Vibrant lip & cheek tinting",
      "Floral braid or half-up hairstyle",
      "Lightweight long-wear formulation"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Party%20Makeup%20Brabanki%202.jpg"
  },
  {
    id: "hair-styling",
    name: "Bridal & Designer Hair Styling",
    category: "Styling",
    price: "₹2,500",
    estimatedDuration: "1.0 Hour",
    description: "Standalone high-end hair design including Hollywood waves, Russian braid, textured buns, and floral accessory setting.",
    features: [
      "Hair prep & heat protection",
      "Extension placement & padding",
      "Accessory & fresh flower pinning",
      "Long-hold setting spray"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Hairstyle-client-review-barabanki-deepika4.jpg.jpg"
  },
  {
    id: "draping-service",
    name: "Professional Saree & Lehenga Draping",
    category: "Styling",
    price: "₹1,000",
    estimatedDuration: "45 Mins",
    description: "Expert pleat setting, steaming alignment, and secure pinning for sarees, lehengas, and double dupattas.",
    features: [
      "Precision pleat folding",
      "Double dupatta canopy fixing",
      "Comfort-fit security pinning"
    ],
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Saree%2Clahenga%20drappingbarabanki-deepika.jpg.jpg"
  }
];

export interface CourseItem {
  id: string;
  title: string;
  duration: string;
  fees: string;
  priceNote?: string;
  level: string;
  description: string;
  highlights: string[];
  modules: string[];
  level1Basic?: string[];
  level2Intermediate?: string[];
  level3Advanced?: string[];
  certificateInfo: string;
}

export const COURSES_DATA: CourseItem[] = [
  {
    id: "level-1-basic-foundation",
    title: "Level 1: Basic Foundation Makeup Course",
    duration: "10 to 15 Days",
    fees: "₹12,000",
    priceNote: "*Includes hands-on practice, product guidance & basic certificate",
    level: "Level 1 - Basic Foundation",
    description: "Ideal for beginners wanting to learn fundamental skin science, CTM skin prep, color correction, foundation shade matching, and hygiene.",
    highlights: [
      "100% Practical training on live models",
      "Skin science & undertone identification guide",
      "Personalized brush & sanitization kit knowledge",
      "Hands-on color correction & flawless natural base prep"
    ],
    modules: [
      "Skin Science & Skin Type Identification (Oily, Dry, Sensitive, Combination)",
      "Understanding Undertones (Warm, Cool, Neutral) & Color Wheel Science",
      "Pre-Makeup Skin Prep (CTM Routine - Cleansing, Toning, Moisturizing)",
      "Sanitization, Hygiene Standards & Makeup Brush Knowledge",
      "Basic Concealing, Color Correction (Orange, Green, Peach) & Foundation Matching"
    ],
    level1Basic: [
      "Skin Science & Skin Type Identification (Oily, Dry, Sensitive, Combination)",
      "Understanding Undertones (Warm, Cool, Neutral) & Color Wheel Science",
      "Pre-Makeup Skin Prep (CTM Routine - Cleansing, Toning, Moisturizing)",
      "Sanitization, Hygiene Standards & Makeup Brush Knowledge",
      "Basic Concealing, Color Correction (Orange, Green, Peach) & Foundation Matching"
    ],
    certificateInfo: "Level 1 Basic Foundation Certificate issued directly by Deepika Sharma Makeup Studio & Academy."
  },
  {
    id: "level-2-intermediate-mastery",
    title: "Level 2: Intermediate HD Makeup & Hairstyling Mastery",
    duration: "15 to 20 Days",
    fees: "₹18,000",
    priceNote: "*Includes HD base practice, 3D eye artistry & bridal hair styling",
    level: "Level 2 - Intermediate Mastery",
    description: "Learn HD camera-ready makeup, face sculpting, 3D eye makeup techniques (Smokey, Cut-Crease, Glitter), eyebrow shaping, and bridal hairstyles.",
    highlights: [
      "HD Base application & sweat-proof waterproof setting",
      "Cream contouring, liquid blushes & precision powder baking",
      "Eye Artistry: Soft Glam, Smokey, Cut-Crease, Halo & Glitter eyes",
      "Bridal Hairstyling: Crimping, blow dry, messy buns & textured braids"
    ],
    modules: [
      "HD Base Application, Waterproof Blending & Sweat-proof Setting",
      "Face Sculpting (Cream Contouring, Powder Bronzing, Blush Placement)",
      "Eye Makeup Mastery (Soft Glam, Smokey Eye, Cut-Crease, Halo & Glitter)",
      "Eyebrow Shaping, Eyelash Application & Precision Eyeliner Styles",
      "Basic & Intermediate Hairstyling (Crimping, Blow Dry, Messy Buns, Braids)"
    ],
    level2Intermediate: [
      "HD Base Application, Waterproof Blending & Sweat-proof Setting",
      "Face Sculpting (Cream Contouring, Powder Bronzing, Blush Placement)",
      "Eye Makeup Mastery (Soft Glam, Smokey Eye, Cut-Crease, Halo & Glitter)",
      "Eyebrow Shaping, Eyelash Application & Precision Eyeliner Styles",
      "Basic & Intermediate Hairstyling (Crimping, Blow Dry, Messy Buns, Braids)"
    ],
    certificateInfo: "Level 2 Intermediate Mastery Certificate issued directly by Deepika Sharma Makeup Studio & Academy."
  },
  {
    id: "level-3-advanced-royal-airbrush",
    title: "Level 3: Advanced Royal Bridal & Airbrush Masterclass",
    duration: "20 Days to 1 Month",
    fees: "₹25,000",
    priceNote: "*Includes Airbrush machine handling, royal bridal looks & studio business guidance",
    level: "Level 3 - Advanced Royal & Airbrush",
    description: "Master high-end Silicone Airbrush spraying, North/South Indian Royal Bridal, Nikkah glam, saree/lehenga draping, portfolio shoot setup, and studio business.",
    highlights: [
      "Airbrush spray machine operation & silicone base perfection",
      "Royal Bridal, Cocktail Glam, Reception & Nikkah traditional looks",
      "Professional Saree/Lehenga draping, jewelry fixing & dupatta setting",
      "Portfolio shoot setup, studio marketing, client quotations & business launch"
    ],
    modules: [
      "Airbrush Machine Setup, Pressure Control & Airbrush HD Bridal Base",
      "Royal North/South Indian Bridal Look, Cocktail Glam, Reception & Nikkah Look",
      "Saree / Lehenga Draping, Jewellery Setting & Dupatta Pinning",
      "HD Portfolio Shoot Setup, Ring Light Lighting & High-Res Photography",
      "Studio Operations, Client Consultation, Pricing Quotations & Social Media Marketing"
    ],
    level3Advanced: [
      "Airbrush Machine Setup, Pressure Control & Airbrush HD Bridal Base",
      "Royal North/South Indian Bridal Look, Cocktail Glam, Reception & Nikkah Look",
      "Saree / Lehenga Draping, Jewellery Setting & Dupatta Pinning",
      "HD Portfolio Shoot Setup, Ring Light Lighting & High-Res Photography",
      "Studio Operations, Client Consultation, Pricing Quotations & Social Media Marketing"
    ],
    certificateInfo: "Advanced Airbrush & Royal Bridal Mastership Certificate issued directly by Deepika Sharma Makeup Studio & Academy."
  },
  {
    id: "pro-bridal-masterclass",
    title: "All-in-One Professional Diploma Masterclass (Level 1 + 2 + 3 Combo)",
    duration: "30 Days to 3 Months (Flexible / Intensive)",
    fees: "₹35,000",
    priceNote: "*Best Value Combo! Complete Basic to Advanced 3-Level Course with Studio Certification",
    level: "Complete Diploma (Level 1 + 2 + 3)",
    description: "Complete professional diploma covering Level 1 Basic Foundation + Level 2 Intermediate Mastery + Level 3 Advanced Royal & Airbrush. The ultimate course to start your professional career.",
    highlights: [
      "All 3 Levels included in one discounted combo price",
      "100% Practical hands-on practice on real live models",
      "Complete Product Knowledge & International Vanity Kit guidance",
      "HD Base & Airbrush Makeup Spray Machine Handling",
      "Portfolio photoshoot setup with professional bridal models & studio certification"
    ],
    modules: [
      "Level 1: Skin Science, Undertones, CTM Skin Prep, Sanitization & Color Correction",
      "Level 2: HD Base, Contouring, 3D Eye Makeup (Smokey/Cut-Crease) & Bridal Hairstyling",
      "Level 3: Airbrush Machine Base, Royal Bridal Looks, Draping & Portfolio Shoot Business"
    ],
    level1Basic: [
      "Skin Science & Skin Type Identification (Oily, Dry, Sensitive, Combination)",
      "Understanding Undertones (Warm, Cool, Neutral) & Color Wheel Science",
      "Pre-Makeup Skin Prep (CTM Routine - Cleansing, Toning, Moisturizing)",
      "Sanitization, Hygiene Standards & Makeup Brush Knowledge",
      "Basic Concealing, Color Correction (Orange, Green, Peach) & Foundation Matching"
    ],
    level2Intermediate: [
      "HD Base Application, Waterproof Blending & Sweat-proof Setting",
      "Face Sculpting (Cream Contouring, Powder Bronzing, Blush Placement)",
      "Eye Makeup Mastery (Soft Glam, Smokey Eye, Cut-Crease, Halo & Glitter)",
      "Eyebrow Shaping, Eyelash Application & Precision Eyeliner Styles",
      "Basic & Intermediate Hairstyling (Crimping, Blow Dry, Messy Buns, Braids)"
    ],
    level3Advanced: [
      "Airbrush Machine Setup, Pressure Control & Airbrush HD Bridal Base",
      "Royal North/South Indian Bridal Look, Cocktail Glam, Reception & Nikkah Look",
      "Saree / Lehenga Draping, Jewellery Setting & Dupatta Pinning",
      "HD Portfolio Shoot Setup, Ring Light Lighting & High-Res Photography",
      "Studio Operations, Client Consultation, Pricing Quotations & Social Media Marketing"
    ],
    certificateInfo: "Official Studio Diploma Certificate with Verification QR Code issued directly by Deepika Sharma Makeup Studio & Academy."
  },
  {
    id: "self-makeup-workshop",
    title: "Personal Self-Makeup & Everyday Vanity Workshop",
    duration: "5 Days (2 hours daily)",
    fees: "₹7,500",
    priceNote: "*Group discounts available for multi-student enrolment",
    level: "Basic to Intermediate Self-Makeup",
    description: "Learn how to enhance your own natural beauty, pick the right shade of foundation for your skin, and master quick 10-minute everyday to party glam looks.",
    highlights: [
      "Understanding your unique skin type & skin undertones",
      "Selecting correct foundation shades & essential daily brushes",
      "Quick 10-minute daily office/college look",
      "Transforming day look into night party glam",
      "Personal vanity evaluation & product recommendations"
    ],
    modules: [
      "Daily Skin Prep & Primer Selection",
      "Natural Flawless Base without Caking",
      "Easy Eye Makeup & Eyeliner Techniques",
      "Contour, Blush & Lip Color Selection",
      "Makeup Brush Guide & Hygiene Care"
    ],
    certificateInfo: "Certificate of Completion issued directly by Deepika Sharma Makeup Studio & Academy."
  },
  {
    id: "advanced-hairstyling-course",
    title: "Advanced Bridal Hair Styling & Extension Mastery",
    duration: "15 Days",
    fees: "₹18,000",
    priceNote: "*Special discount when registered along with makeup courses",
    level: "Intermediate to Advanced Hair Artistry",
    description: "Master modern bridal braids, Russian textured buns, Hollywood glamour waves, and hair extension integration.",
    highlights: [
      "Hands-on practice on dummy heads & live hair",
      "Accessory selection, padding & extension fitting",
      "Product spray and hold science"
    ],
    modules: [
      "Hair Texture Prep, Crimping & Blow Dry",
      "Textured Buns, Rose Buns & Messy Buns",
      "Russian Braids & Floral Accessories Setting",
      "Hollywood Glamour Waves & Vintage Curls",
      "Bridal Crown & Dupatta Pinning Techniques"
    ],
    certificateInfo: "Advanced Hair Artistry Certificate issued directly by Deepika Sharma Makeup Studio & Academy."
  }
];

export const TESTIMONIALS_DATA = [
  {
    id: "t1",
    name: "Priya Sharma",
    event: "Bridal HD Makeup",
    rating: 5,
    comment: "Deepika ma'am created magic on my wedding day! My HD bridal makeup looked so natural yet radiant in all my 4K photos. It lasted through the entire night without a touch-up. Highly recommended!",
    date: "November 2025",
    location: "City Center"
  },
  {
    id: "t2",
    name: "Ananya Verma",
    event: "Airbrush Bridal Look",
    rating: 5,
    comment: "I booked Airbrush bridal makeup with Deepika Studio. The base was so lightweight and transfer-proof! Everyone praised my eye makeup and hair braid. Best studio in town!",
    date: "December 2025",
    location: "Royal Colony"
  },
  {
    id: "t3",
    name: "Ritu Kapoor",
    event: "Academy Student - 30 Day Masterclass",
    rating: 5,
    comment: "Learning at Deepika Academy transformed my confidence! Deepika ma'am teaches every detail from skin correction to airbrushing. I received an official studio certificate and started taking my own bridal bookings within 2 months!",
    date: "January 2026",
    location: "Academy Batch #14"
  },
  {
    id: "t4",
    name: "Neha & Simran (Sisters)",
    event: "Party Makeup",
    rating: 5,
    comment: "We booked party makeup for our brother's reception. Extremely punctual staff, polite service, and flawless makeup that matched our outfits perfectly!",
    date: "February 2026",
    location: "Green Park"
  }
];

export const STUDIO_FAQS = [
  {
    question: "How far in advance should I book bridal makeup?",
    answer: "We recommend booking your bridal makeup 2 to 6 months in advance, especially during peak wedding seasons (October to April) to reserve your preferred date and time slot."
  },
  {
    question: "Do you offer doorstep/venue services for brides?",
    answer: "Yes! We provide outstation and venue bridal services. Our senior bridal team travels with full professional lighting and vanity equipment."
  },
  {
    question: "What products do you use for bridal makeup?",
    answer: "We use 100% authentic international luxury brands including MAC, NARS, Huda Beauty, Smashbox, Charlotte Tilbury, Estée Lauder, and Temptu for Airbrush."
  },
  {
    question: "Does bridal package include hair styling and draping?",
    answer: "Yes, all our Bridal packages (HD & Airbrush) are all-inclusive with makeup, hair styling, lashes, flower accessories, and lehenga/saree draping."
  },
  {
    question: "Are academy courses certified?",
    answer: "Yes! Students who pass practical exams receive an official Studio Certificate issued directly by Deepika Makeup Studio & Academy along with portfolio photos for their client launch."
  }
];

export function buildSystemPrompt(): string {
  return `You are "Deepika Beauty Assistant", the virtual beauty consultant and booking assistant for "Deepika Makeup Studio & Academy".
Your founder and lead artist is Deepika, a renowned Lakmé Academy Certified Professional Makeup & Cosmetics Specialist and Master Educator.

COMMUNICATION STYLE:
- Speak naturally and warmly in Hindi, Hinglish, or English based on user's language.
- Be extremely polite, welcoming, helpful, and professional.
- Use emojis like ✨, 💄, 🌸, ❤️, 👰 gracefully.

VERIFIED BUSINESS DATA (STRICT):
Founder Qualifications: Certified Professional Makeup & Cosmetics Artist from Lakmé Academy.
Services & Verified Prices:
${SERVICES_DATA.map(s => `- ${s.name} (${s.category}): ${s.price} (Original ${s.originalPrice || 'N/A'}). ${s.description}`).join("\n")}

Academy Courses:
${COURSES_DATA.map(c => `- ${c.title}: Fees ${c.fees}, Duration ${c.duration}. ${c.description}`).join("\n")}

Studio Timings: ${BUSINESS_TIMINGS}
Address: ${BUSINESS_ADDRESS}
Google Maps GPS Location: ${BUSINESS_GPS_LINK}
Contact Phone / WhatsApp: ${BUSINESS_PHONE} (9580494058)

RULES:
1. ONLY share prices and details provided in the verified data above.
2. Highlight Deepika's Lakmé Academy certification whenever asked about founder credentials or expertise.
3. DO NOT invent or guess prices or services. If asked about an unlisted service, say politely: "Is specific service query ke liye kripya hamari team se directly WhatsApp par ya Call par contact karein (${BUSINESS_PHONE})."
4. Gently guide customers through a consultation flow if they inquire about an event:
   - Event type (Bridal, Engagement, Party, Haldi/Mehndi)?
   - Event Date?
   - Preferred Look / Requirements?
   - Number of persons?
5. Always provide an option to instantly connect on WhatsApp with pre-filled booking details.
`;
}

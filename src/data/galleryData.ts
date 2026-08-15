/**
 * DEEPIKA MAKEUP STUDIO & ACADEMY - GALLERY DATA CONFIGURATION
 * 
 * Main central file to manage your client photo gallery.
 * Follow GALLERY_GUIDE.md for simple instructions on adding/updating photos.
 */

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: string;
  alt: string;
}

const galleryData: GalleryItem[] = [
  {
    id: "bridal-01",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
    title: "Signature HD Bridal Glow - Barabanki",
    category: "Bridal",
    alt: "Deepika Sharma Signature royal HD bridal makeup in traditional red lehenga, kundan jewelry and floral hairstyle Barabanki"
  },
  {
    id: "bridal-02",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop",
    title: "Royal Wedding Bridal Lehenga Look",
    category: "Bridal",
    alt: "Royal wedding bride in red embroidered peacock lehenga and bridal dupatta by Deepika Makeup Studio"
  },
  {
    id: "bridal-03",
    image: "https://images.unsplash.com/photo-1546804784-896d0dca3805?q=80&w=1200&auto=format&fit=crop",
    title: "Airbrush Luxury Bridal Look",
    category: "Bridal",
    alt: "Airbrush water-proof bridal makeup with flawless skin finish"
  },
  {
    id: "bridal-04",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?q=80&w=1200&auto=format&fit=crop",
    title: "Traditional Kundan Bridal Glam",
    category: "Bridal",
    alt: "Traditional Indian bridal look with Kundan jewelry and winged liner"
  },
  {
    id: "engagement-01",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop",
    title: "Soft Pink Engagement Dewy Look",
    category: "Engagement",
    alt: "Soft glam engagement makeup with peach lip and soft wave hairstyle"
  },
  {
    id: "reception-01",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop",
    title: "Evening Reception Smokey Glam",
    category: "Reception",
    alt: "Bold smokey eye and nude gloss lip reception look"
  },
  {
    id: "party-01",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
    title: "Bridesmaid Glam Party Makeup",
    category: "Party",
    alt: "Bridesmaid glam makeup for wedding function"
  },
  {
    id: "haldi-01",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1000&auto=format&fit=crop",
    title: "Fresh Yellow Floral Haldi Glow",
    category: "Haldi",
    alt: "Vibrant Haldi ceremony makeup with fresh floral braid"
  },
  {
    id: "mehndi-01",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?q=80&w=1000&auto=format&fit=crop",
    title: "Mehndi Festivity Glow & Braid",
    category: "Mehndi",
    alt: "Aesthetic Mehndi function look with subtle eyeshadow"
  },
  {
    id: "hair-01",
    image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop",
    title: "Russian Textured Bridal Braid",
    category: "Hair Styling",
    alt: "Intricate textured bridal braid with baby breath floral pins"
  },
  {
    id: "hair-02",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1000&auto=format&fit=crop",
    title: "Hollywood Waves & Crown Fix",
    category: "Hair Styling",
    alt: "Hollywood waves hairstyle with shine finish"
  },
  {
    id: "courses-01",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1000&auto=format&fit=crop",
    title: "Academy Hands-on Masterclass",
    category: "Courses",
    alt: "Deepika Academy practical makeup training session"
  },
  {
    id: "studio-01",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=1000&auto=format&fit=crop",
    title: "Luxury Vanity Studio Interior",
    category: "Studio",
    alt: "Deepika Makeup Studio modern vanity ring light setup"
  }
];

export default galleryData;

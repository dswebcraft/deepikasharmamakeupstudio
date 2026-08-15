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
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%201.jpg",
    title: "Signature HD Bridal Glow - Barabanki",
    category: "Bridal",
    alt: "Deepika Sharma Signature royal HD bridal makeup in traditional red lehenga, kundan jewelry and floral hairstyle Barabanki"
  },
  {
    id: "bridal-02",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%206.jpg",
    title: "Royal Wedding Bridal Lehenga Look",
    category: "Bridal",
    alt: "Royal wedding bride in red embroidered peacock lehenga and bridal dupatta by Deepika Makeup Studio"
  },
  {
    id: "bridal-03",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%2013.jpg",
    title: "Airbrush Luxury Bridal Look",
    category: "Bridal",
    alt: "Airbrush water-proof bridal makeup with flawless skin finish"
  },
  {
    id: "bridal-04",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%2024.jpg",
    title: "Traditional Kundan Bridal Glam",
    category: "Bridal",
    alt: "Traditional Indian bridal look with Kundan jewelry and winged liner"
  },
  {
    id: "engagement-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Bridal%20Makeup%20Brabanki%202.jpg",
    title: "Soft Pink Engagement Dewy Look",
    category: "Engagement",
    alt: "Soft glam engagement makeup with peach lip and soft wave hairstyle"
  },
  {
    id: "reception-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/bridal-makeup-client-review-barabanki-deepika.jp.jpg",
    title: "Evening Reception Smokey Glam",
    category: "Reception",
    alt: "Bold smokey eye and nude gloss lip reception look"
  },
  {
    id: "party-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Deepikamakeupstudiobbk%20Party%20Makeup%20Brabanki%201.jpg",
    title: "Bridesmaid Glam Party Makeup",
    category: "Party",
    alt: "Bridesmaid glam makeup for wedding function"
  },
  {
    id: "haldi-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/party-makeup-client-review-barabanki-deepika2.jpg.jpg",
    title: "Fresh Yellow Floral Haldi Glow",
    category: "Haldi",
    alt: "Vibrant Haldi ceremony makeup with fresh floral braid"
  },
  {
    id: "mehndi-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/party-makeup-client-review-barabanki-deepika4.jpg.jpg",
    title: "Mehndi Festivity Glow & Braid",
    category: "Mehndi",
    alt: "Aesthetic Mehndi function look with subtle eyeshadow"
  },
  {
    id: "hair-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Hairstyle-client-review-barabanki-deepika4.jpg.jpg",
    title: "Russian Textured Bridal Braid",
    category: "Hair Styling",
    alt: "Intricate textured bridal braid with baby breath floral pins"
  },
  {
    id: "hair-02",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/Hairstyle-client-review-barabanki-deepika5.jpg.jpg",
    title: "Hollywood Waves & Crown Fix",
    category: "Hair Styling",
    alt: "Hollywood waves hairstyle with shine finish"
  },
  {
    id: "courses-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/IMG_20260603_112018_148.jpg",
    title: "Academy Hands-on Masterclass",
    category: "Courses",
    alt: "Deepika Academy practical makeup training session"
  },
  {
    id: "studio-01",
    image: "https://raw.githubusercontent.com/dswebcraft/deepikasharmamakeupstudio/main/public/images/IMG_20260814_233049_065.jpg",
    title: "Luxury Vanity Studio Interior",
    category: "Studio",
    alt: "Deepika Makeup Studio modern vanity ring light setup"
  }
];

export default galleryData;

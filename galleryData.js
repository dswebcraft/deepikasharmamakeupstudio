/**
 * DEEPIKA MAKEUP STUDIO & ACADEMY - GALLERY DATA CONFIGURATION
 * 
 * Main central file to manage your client photo gallery.
 * Follow GALLERY_GUIDE.md for simple instructions on adding/updating photos.
 * All images are placed in public/images/ folder.
 */

const galleryData = [
  {
    id: "bridal-01",
    image: "./images/bridal-1.jpg",
    title: "Signature HD Bridal Glow - Barabanki",
    category: "Bridal",
    alt: "Deepika Sharma Signature royal HD bridal makeup in traditional red lehenga, kundan jewelry and floral hairstyle Barabanki"
  },
  {
    id: "bridal-02",
    image: "./images/bridal-2.jpg",
    title: "Royal Wedding Bridal Lehenga Look",
    category: "Bridal",
    alt: "Royal wedding bride in red embroidered peacock lehenga and bridal dupatta by Deepika Makeup Studio"
  },
  {
    id: "bridal-03",
    image: "./images/bridal-3.jpg",
    title: "Airbrush Luxury Bridal Look",
    category: "Bridal",
    alt: "Airbrush water-proof bridal makeup with flawless skin finish"
  },
  {
    id: "bridal-04",
    image: "./images/bridal-4.jpg",
    title: "Traditional Kundan Bridal Glam",
    category: "Bridal",
    alt: "Traditional Indian bridal look with Kundan jewelry and winged liner"
  },
  {
    id: "engagement-01",
    image: "./images/bridal-6.jpg",
    title: "Soft Pink Engagement Dewy Look",
    category: "Engagement",
    alt: "Soft glam engagement makeup with peach lip and soft wave hairstyle"
  },
  {
    id: "reception-01",
    image: "./images/bridal-5.jpg",
    title: "Evening Reception Smokey Glam",
    category: "Reception",
    alt: "Bold smokey eye and nude gloss lip reception look"
  },
  {
    id: "party-01",
    image: "./images/party-1.jpg",
    title: "Bridesmaid Glam Party Makeup",
    category: "Party",
    alt: "Bridesmaid glam makeup for wedding function"
  },
  {
    id: "haldi-01",
    image: "./images/party-2.jpg",
    title: "Fresh Yellow Floral Haldi Glow",
    category: "Haldi",
    alt: "Vibrant Haldi ceremony makeup with fresh floral braid"
  },
  {
    id: "mehndi-01",
    image: "./images/party-3.jpg",
    title: "Mehndi Festivity Glow & Braid",
    category: "Mehndi",
    alt: "Aesthetic Mehndi function look with subtle eyeshadow"
  },
  {
    id: "hair-01",
    image: "./images/hair-1.jpg",
    title: "Russian Textured Bridal Braid",
    category: "Hair Styling",
    alt: "Intricate textured bridal braid with baby breath floral pins"
  },
  {
    id: "hair-02",
    image: "./images/hair-2.jpg",
    title: "Hollywood Waves & Crown Fix",
    category: "Hair Styling",
    alt: "Hollywood waves hairstyle with shine finish"
  },
  {
    id: "courses-01",
    image: "./images/academy-1.jpg",
    title: "Academy Hands-on Masterclass",
    category: "Courses",
    alt: "Deepika Academy practical makeup training session"
  },
  {
    id: "studio-01",
    image: "./images/studio-1.jpg",
    title: "Luxury Vanity Studio Interior",
    category: "Studio",
    alt: "Deepika Makeup Studio modern vanity ring light setup"
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = galleryData;
}

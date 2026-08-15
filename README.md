# 👑 DEEPIKA MAKEUP STUDIO & ACADEMY - WEBSITE GUIDE

Welcome to the official, high-performance website source code for **Deepika Makeup Studio & Academy**.

---

## 📘 BEGINNER GUIDE (HINGLISH INSTRUCTIONS)

### 1. Real Client Photo Kaise Add Karein?
* Apni client photo ko `public/assets/gallery/` folder me upload karein (e.g. `bridal-05.jpg`).
* `src/data/galleryData.ts` (ya `galleryData.js`) open karein.
* Nayi entry add karein:
  ```javascript
  {
    id: "bridal-05",
    image: "assets/gallery/bridal-05.jpg",
    title: "HD Royal Bridal Look",
    category: "Bridal",
    alt: "HD Royal bridal makeup by Deepika Makeup Studio"
  }
  ```

---

### 2. Photo Kaise Replace Karein?
* Nayi image ko purani image ke naam se hi `public/assets/gallery/` me overwrite kar dein.
* Ya `src/data/galleryData.ts` me `image` field me nayi photo ka file path update kar dein.

---

### 3. Photo Kaise Delete Karein?
* `src/data/galleryData.ts` me se us image wali `{ ... }` line delete karke file save kar dein.

---

### 4. New Gallery Category Kaise Add Karein?
* `src/data/galleryData.ts` me `category` field me nayi category ka naam likhein (e.g. `"Cocktail"`).
* Gallery component automatically nayi category ka filter button create kar dega!

---

### 5. Service Ka Price Kaise Change Karein?
* `src/config/businessData.ts` file open karein.
* `SERVICES_DATA` list me jayein.
* Jis service ka price update karna hai, uska `price: "₹18,000"` change karke file save kar dein.

---

### 6. New Service Kaise Add Karein?
* `src/config/businessData.ts` me `SERVICES_DATA` array me naya object paste karein:
  ```typescript
  {
    id: "hair-spa",
    name: "Luxury Hair Spa & Therapy",
    category: "Styling",
    price: "₹2,000",
    description: "Deep conditioning treatment for shiny smooth hair.",
    features: ["Steam treatment", "Scalp massage", "Blow dry"],
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1200&auto=format&fit=crop"
  }
  ```

---

### 7. WhatsApp Number Kaise Change Karein?
* `src/config/businessData.ts` me sabse uper:
  ```typescript
  export const BUSINESS_WHATSAPP = "919876543210";
  ```
  Yahan apna 10-digit mobile number country code ke saath (bina '+' sign ke) update karein! Poori website par saare WhatsApp buttons automatically updated number use karenge.

---

### 8. AI Business Information Kaise Update Karein?
* AI Beauty Assistant (`Deepika AI`) saari information `src/config/businessData.ts` se real-time me read karta hai.
* Jab bhi aap `businessData.ts` me service, price, studio timing, ya address update karenge, AI turant naye verified data ke mutabiq answer karega!

---

### 9. GitHub Par Changes Kaise Upload Karein?
Command line / terminal me ye 3 steps run karein:
```bash
git add .
git commit -m "Updated prices and added new client gallery photos"
git push origin main
```

---

### 10. GitHub Pages Par Website Kaise Update Hogi?
* `git push` karne ke baad GitHub Actions automatically aapki live website ko build aur deploy kar deta hai.
* 1-2 minutes me aapki updated website live address par dekhi ja sakti hai!

---

## 🛠️ LOCAL DEVELOPMENT
To run locally:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in browser.

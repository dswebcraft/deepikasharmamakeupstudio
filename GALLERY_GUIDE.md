# 📸 EASY GALLERY PHOTO GUIDE - DEEPIKA MAKEUP STUDIO

Aapki website par real client photos add karna, replace karna ya remove karna bahut easy hai! Niche diye gaye simple steps follow karein.

---

## 🚀 NEW PHOTO ADD KARNE KE STEPS

### Step 1: Photo Prepare Karein
1. Apni real client photo ko **WebP ya JPG** format me save karein.
2. File ka naam simple aur relatable rakhein (e.g. `bridal-01.jpg`, `party-engagement.webp`).
3. Photo ka size **300KB - 800KB** ke bich me rakhein taaki website super fast load ho.

---

### Step 2: Photo Upload Karein
1. Apne project folder me `public/assets/gallery/` folder open karein.
2. Apni nayi photo ko `public/assets/gallery/` folder me paste / upload karein.

Example Path:
`public/assets/gallery/bridal-05.jpg`

---

### Step 3: Data File Update Karein (`galleryData.js` ya `src/data/galleryData.ts`)
`src/data/galleryData.ts` ya `galleryData.js` file ko code editor me open karein aur list ke aakhri item ke baad naya entry copy-paste karein:

```javascript
{
  id: "bridal-05",
  image: "assets/gallery/bridal-05.jpg", // Yahan photo ka relative path ya image URL likhein
  title: "Royal Crimson Bridal Look",
  category: "Bridal",
  alt: "Royal crimson bridal makeup by Deepika Makeup Studio"
}
```

---

## 🏷️ AVAILABLE CATEGORIES (Yahi spelling use karein)
* `Bridal`
* `Party`
* `Engagement`
* `Reception`
* `Haldi`
* `Mehndi`
* `Hair Styling`
* `Courses`
* `Studio`

---

## 🗑️ PHOTO REMOVE/DELETE KARNE KA TARIKA
1. `src/data/galleryData.ts` / `galleryData.js` file open karein.
2. Jis photo ko hatana hai, uski poori `{ ... }` block entry ko delete kar dein aur save karein.
3. `public/assets/gallery/` se woh image file bhi delete kar sakte hain.

---

## 🔒 REAL CLIENT PRIVACY MANDATE
* Gallery me sirf wahi photos upload karein jinki permission client ne di ho.
* Client ka phone number, address ya secret info caption me mat likhein.

---

## 📤 GITHUB PAGES UPDATE
1. Sabhi changes save karein.
2. GitHub par commit & push karein:
   ```bash
   git add .
   git commit -m "Added new bridal client photo"
   git push origin main
   ```
3. Website 1-2 minutes me GitHub Pages par automatically live update ho jayegi! ✨

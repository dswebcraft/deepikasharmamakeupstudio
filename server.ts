import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { buildSystemPrompt, SERVICES_DATA, COURSES_DATA, BUSINESS_WHATSAPP, BUSINESS_PHONE, BUSINESS_TIMINGS, BUSINESS_ADDRESS } from "./src/config/businessData.js";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // File persistence for cross-device synchronization
  const DATA_DIR = path.join(process.cwd(), "data");
  const IMAGES_FILE = path.join(DATA_DIR, "saved-images.json");

  let serverImagesCache: Record<string, string> = {};

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(IMAGES_FILE)) {
      const raw = fs.readFileSync(IMAGES_FILE, "utf-8");
      serverImagesCache = JSON.parse(raw);
    }
  } catch (err) {
    console.error("Error initializing saved-images cache:", err);
  }

  function persistImagesToFile() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      fs.writeFileSync(IMAGES_FILE, JSON.stringify(serverImagesCache, null, 2), "utf-8");
    } catch (err) {
      console.error("Error writing saved-images.json:", err);
    }
  }

  // API Health Check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "Deepika Makeup Studio API" });
  });

  // Cross-Device Image Sync Endpoints
  app.get("/api/images", (req, res) => {
    res.json({
      success: true,
      images: serverImagesCache,
      count: Object.keys(serverImagesCache).length,
      timestamp: Date.now()
    });
  });

  app.post("/api/images", (req, res) => {
    try {
      const { key, dataUrl } = req.body;
      if (!key || typeof key !== "string" || !dataUrl) {
        return res.status(400).json({ error: "Valid 'key' and 'dataUrl' are required." });
      }
      serverImagesCache[key] = dataUrl;
      persistImagesToFile();
      console.log(`[Cross-Device Sync] Saved image for key: ${key}`);
      res.json({ success: true, key, timestamp: Date.now() });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to save image" });
    }
  });

  app.post("/api/images/batch", (req, res) => {
    try {
      const { images } = req.body;
      if (images && typeof images === "object") {
        Object.assign(serverImagesCache, images);
        persistImagesToFile();
        return res.json({ success: true, count: Object.keys(serverImagesCache).length });
      }
      res.status(400).json({ error: "Invalid images object" });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to batch save images" });
    }
  });

  app.delete("/api/images/:key", (req, res) => {
    try {
      const { key } = req.params;
      if (key && serverImagesCache[key]) {
        delete serverImagesCache[key];
        persistImagesToFile();
      }
      res.json({ success: true, key });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to delete image" });
    }
  });

  app.post("/api/images/reset", (req, res) => {
    try {
      serverImagesCache = {};
      persistImagesToFile();
      res.json({ success: true, message: "All overrides reset" });
    } catch (err: any) {
      res.status(500).json({ error: err?.message || "Failed to reset overrides" });
    }
  });

  // XML Sitemap Endpoint for Search Engine Crawlers
  app.get("/sitemap.xml", (req, res) => {
    const publicSitemap = path.join(process.cwd(), "public", "sitemap.xml");
    const distSitemap = path.join(process.cwd(), "dist", "sitemap.xml");
    
    if (fs.existsSync(publicSitemap)) {
      res.header("Content-Type", "application/xml");
      return res.sendFile(publicSitemap);
    } else if (fs.existsSync(distSitemap)) {
      res.header("Content-Type", "application/xml");
      return res.sendFile(distSitemap);
    }
    res.status(404).send("Sitemap not generated yet.");
  });

  // AI Chat Endpoint powered by Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const apiKey = process.env.GEMINI_API_KEY;

      // Smart Fallback if Gemini API Key is missing or empty
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        console.warn("GEMINI_API_KEY not configured. Using local knowledge fallback.");
        const fallbackReply = generateFallbackReply(message);
        return res.json({ reply: fallbackReply, isFallback: true });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = buildSystemPrompt();

      // Format previous messages into contents structure
      const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

      // Add recent context history if available
      if (Array.isArray(conversationHistory)) {
        conversationHistory.slice(-6).forEach((msg) => {
          if (msg.role === "user" || msg.role === "model") {
            contents.push({
              role: msg.role,
              parts: [{ text: msg.text }],
            });
          }
        });
      }

      // Add current user prompt
      contents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const reply = response.text || "Main aapki kaise sahayata kar sakti hoon? Kripya apna prashna batayein.";
      res.json({ reply });
    } catch (error: any) {
      console.error("Gemini API Error:", error?.message || error);
      // Fall back gracefully so user never experiences an error screen
      const fallbackReply = generateFallbackReply(req.body.message || "");
      res.json({ reply: fallbackReply, isFallback: true });
    }
  });

  // Vite Middleware for Development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Static Files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Deepika Makeup Studio Server running on http://0.0.0.0:${PORT}`);
  });
}

// Rule-based fallback response for offline or missing API key execution
function generateFallbackReply(userMessage: string): string {
  const msg = userMessage.toLowerCase();

  if (msg.includes("hi") || msg.includes("hello") || msg.includes("namaste") || msg.includes("kaise")) {
    return `Namaste! ❤️ Welcome to Deepika Makeup Studio & Academy. Main Deepika Beauty Assistant hoon. Aap kis service ke baare me janna chahte hain? (Bridal Makeup, Party Makeup, Hair Styling ya Academy Courses?) ✨`;
  }

  if (msg.includes("shaadi") || msg.includes("bridal") || msg.includes("wedding") || msg.includes("bride")) {
    const hd = SERVICES_DATA.find((s) => s.id === "hd-bridal");
    const airbrush = SERVICES_DATA.find((s) => s.id === "airbrush-bridal");
    return `Congratulations for your upcoming wedding! 👰✨\n\nHamare pas 2 main popular Bridal Packages hain:\n1. **HD Bridal Makeup**: ${hd?.price || "₹15,000"} (Includes 4K HD finish, lashes, hair styling, lehenga draping).\n2. **Airbrush Bridal Makeup**: ${airbrush?.price || "₹22,000"} (100% water-proof, silicone base, deluxe hair design).\n\nAapki wedding date kya hai? Direct WhatsApp booking ke liye yahan click karein: https://wa.me/${BUSINESS_WHATSAPP}`;
  }

  if (msg.includes("party") || msg.includes("guest") || msg.includes("sisters")) {
    const party = SERVICES_DATA.find((s) => s.id === "party-makeup");
    return `Hamara **Signature Party Makeup** package ${party?.price || "₹3,500"} ka hai. Isme long-lasting HD base, lashes, standard hair styling aur draping included hota hai! ✨\n\nAap kitne persons ke liye booking karwana chahte hain?`;
  }

  if (msg.includes("course") || msg.includes("academy") || msg.includes("class") || msg.includes("fees")) {
    const pro = COURSES_DATA.find((c) => c.id === "pro-bridal-masterclass");
    return `Deepika Academy me hamare pass popular **${pro?.title}** course hai:\n- **Duration**: ${pro?.duration}\n- **Fees**: ${pro?.fees}\n- **Certificate**: ISO-Certified Diploma Certificate\n\nIsme 100% practical training, model practice aur HD/Airbrush technique sikhayi jaati hai. WhatsApp par detail brochure ke liye call karein: ${BUSINESS_PHONE}`;
  }

  if (msg.includes("address") || msg.includes("location") || msg.includes("kahan")) {
    return `Hamara studio address hai:\n📍 **${BUSINESS_ADDRESS}**\nTimings: ${BUSINESS_TIMINGS}. Prior appointment required hai!`;
  }

  return `Deepika Makeup Studio me aapka swagat hai! ✨\n\nAap **HD Bridal Makeup (₹15,000)**, **Airbrush Bridal (₹22,000)**, **Party Makeup (₹3,500)** ya **30-Day Masterclass Course (₹35,000)** ke baare me pooch sakte hain.\n\nKisi bhi direct enquiry ke liye hamare WhatsApp link par click karein ya call karein (${BUSINESS_PHONE}).`;
}

startServer();

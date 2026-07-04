import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (e) {
      console.error("Failed to initialize GoogleGenAI:", e);
    }
  }
  return aiClient;
}

// Fallback pre-curated itineraries in case Gemini key is missing or query fails
const FALLBACK_ITINERARIES: Record<string, any> = {
  bangladesh: {
    title: "Golden Trails of Bangladesh",
    summary: "Discover the longest unbroken sandy beach, tea country, and misty hills of beautiful Bangladesh.",
    estimatedCost: "$150 - $350 USD total",
    highlights: ["Relax on Cox's Bazar unbroken beach", "Trek above the clouds in Sajek Valley", "Taste standard 7-layer tea in Sreemangal"],
    days: [
      {
        day: 1,
        theme: "Arrival and Ocean Sunset",
        activities: [
          { time: "09:00 AM", title: "Arrival in Cox's Bazar", description: "Check in to Sayeman Beach Resort and relax with ocean breeze.", location: "Cox's Bazar" },
          { time: "04:30 PM", title: "Marine Drive Scenic Drive", description: "Cruise along the coastal highway with hills on one side and blue ocean on other.", location: "Marine Drive" },
          { time: "05:45 PM", title: "Inani Sunset Watch", description: "Watch a breathtaking golden hour on coral beach.", location: "Inani Beach" }
        ]
      },
      {
        day: 2,
        theme: "Hills of Sajek and Indigenous Culture",
        activities: [
          { time: "08:00 AM", title: "Drive to Sajek Valley", description: "Scenic mountain drive cutting through green valleys and local villages.", location: "Rangamati" },
          { time: "04:00 PM", title: "Kanglak Para Trek", description: "Hike to the highest peak of Sajek Valley to watch cloud clusters.", location: "Kanglak" },
          { time: "06:30 PM", title: "Traditional Bamboo Dinner", description: "Enjoy authentic tribal bamboo chicken and local spices.", location: "Sajek Resort" }
        ]
      },
      {
        day: 3,
        theme: "Green Tea Sanctuaries",
        activities: [
          { time: "09:00 AM", title: "Finlay Tea Garden Trails", description: "Bicycle or walk through rolling hills covered in vibrant green tea leaves.", location: "Sreemangal" },
          { time: "02:00 PM", title: "Lawachara Rain Forest Hike", description: "Spot endangered Hoolock Gibbons in a beautiful tropical reserve.", location: "Sylhet" }
        ]
      }
    ],
    hotelSuggestions: [
      { name: "Sayeman Beach Resort", priceRange: "$100 - $140 / night", whyRecommend: "Outstanding coastal hospitality with infinity sunset view." },
      { name: "Sajek Cloud Cottage", priceRange: "$60 - $80 / night", whyRecommend: "Literally wake up surrounded by clouds." }
    ],
    tips: ["Carry cash since mobile networks can be spotty in Sajek", "Try local sweet pineapples and Nilgiri tea"]
  },
  international: {
    title: "Celestial Escape (Maldives & Bali)",
    summary: "An ultra-luxurious curated tropical voyage covering crystal clear waters, beach temples, and serene cloud forests.",
    estimatedCost: "$1500 - $3000 USD",
    highlights: ["Overwater luxury sliding in Maldives", "Zen meditation and jungle trails in Ubud", "Michelin starred sunset dining"],
    days: [
      {
        day: 1,
        theme: "Turquoise Overwater Welcome",
        activities: [
          { time: "02:00 PM", title: "Seaplane Arrival", description: "Arrive via a stunning scenic seaplane flight looking at coral atolls.", location: "Maldives" },
          { time: "04:00 PM", title: "Overwater Villa Slide", description: "Slide directly from your private terrace into the crystal lagoon.", location: "Soneva Jani" }
        ]
      },
      {
        day: 2,
        theme: "Spiritual Ubud Sanctuary",
        activities: [
          { time: "08:30 AM", title: "Rooftop Yoga Lesson", description: "Morning meditation looking at organic rice terraces and mist.", location: "Ubud, Bali" },
          { time: "02:00 PM", title: "Ayung River Valley Hike", description: "Scenic lush rainforest trail along the sacred river banks.", location: "Ayung River" }
        ]
      }
    ],
    hotelSuggestions: [
      { name: "Soneva Jani Maldives", priceRange: "$800+ / night", whyRecommend: "The ultimate peak of overwater luxury with retractable stars roof." },
      { name: "Four Seasons Bali at Sayan", priceRange: "$300 - $500 / night", whyRecommend: "Unmatched tropical forest architectural luxury." }
    ],
    tips: ["Pre-book spa sessions at Soneva Jani", "Dress modestly when entering traditional Balinese temples"]
  }
};

// API: Curate custom travel itineraries using Gemini AI
app.post("/api/gemini/curate", async (req, res) => {
  const { destination, days = 3, budget = "moderate", style = "relaxation", notes = "" } = req.body;

  const client = getGeminiClient();

  if (!client) {
    console.log("Gemini API Key missing, returning curated high-quality fallback...");
    const isBangladesh = destination?.toLowerCase().includes("bangladesh") || 
                         destination?.toLowerCase().includes("cox") || 
                         destination?.toLowerCase().includes("sajek") || 
                         destination?.toLowerCase().includes("sylhet") ||
                         destination?.toLowerCase().includes("dhaka");
    const fallback = isBangladesh ? FALLBACK_ITINERARIES.bangladesh : FALLBACK_ITINERARIES.international;
    return res.json({ 
      data: { ...fallback, title: `${fallback.title} (Pre-Curated)` },
      source: "fallback" 
    });
  }

  try {
    const prompt = `You are an elite, Michelin-guide style travel curator. Produce an extremely professional, luxury, realistic travel itinerary based on the following:
Destination: ${destination}
Duration: ${days} days
Budget Tier: ${budget}
Style: ${style}
Extra Wishes: ${notes}

Your output MUST be in high-end, detailed, inspiring prose. Suggest actual matching names of hotels, roads, local dishes, and realistic timeframes.
Ensure that if the destination is in Bangladesh, you highly emphasize the beautiful spots like Cox's Bazar, Sajek, Sylhet tea trails, Sreemangal, Sundarbans, or historic Dhaka, and use local cultural elements correctly.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional luxury travel planner. You only speak in highly polished, concise, inspiring travel language. You output perfectly structured JSON following the requested schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A creative, high-end title for the itinerary." },
            summary: { type: Type.STRING, description: "An inspiring overview summarizing the vibes and destinations of the trip." },
            estimatedCost: { type: Type.STRING, description: "An estimate of flight/hotel/activities cost (e.g., '$500 USD per person')." },
            highlights: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Top 3 memorable highlights of this trip."
            },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.INTEGER, description: "Day number (1, 2, etc.)" },
                  theme: { type: Type.STRING, description: "Theme/focus of this day." },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING, description: "Time of day (e.g. '08:00 AM' or 'Afternoon')" },
                        title: { type: Type.STRING, description: "Name of activity" },
                        description: { type: Type.STRING, description: "Inspiring, detailed description of what they will see and do." },
                        location: { type: Type.STRING, description: "Specific location name." }
                      },
                      required: ["time", "title", "description"]
                    }
                  }
                },
                required: ["day", "theme", "activities"]
              }
            },
            hotelSuggestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Name of hotel" },
                  priceRange: { type: Type.STRING, description: "Price bracket (e.g., '$100-$150/night')" },
                  whyRecommend: { type: Type.STRING, description: "Tailored reason why this matches their travel style and budget." }
                },
                required: ["name", "priceRange", "whyRecommend"]
              }
            },
            tips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Elite tips: local etiquette, safety, packing, or best hidden secrets."
            }
          },
          required: ["title", "summary", "estimatedCost", "highlights", "days", "hotelSuggestions", "tips"]
        }
      }
    });

    const itineraryJson = JSON.parse(response.text || "{}");
    res.json({ data: itineraryJson, source: "gemini" });
  } catch (error) {
    console.error("Gemini curate error:", error);
    // Return high quality fallback instead of crashing
    const isBangladesh = destination?.toLowerCase().includes("bangladesh") || 
                         destination?.toLowerCase().includes("cox") || 
                         destination?.toLowerCase().includes("sajek") || 
                         destination?.toLowerCase().includes("sylhet") ||
                         destination?.toLowerCase().includes("dhaka");
    const fallback = isBangladesh ? FALLBACK_ITINERARIES.bangladesh : FALLBACK_ITINERARIES.international;
    res.json({ 
      data: { ...fallback, title: `${fallback.title} (Pre-Curated Fallback)` },
      source: "error-fallback",
      error: error instanceof Error ? error.message : "Generation failed"
    });
  }
});

// Serve static build or set up Vite dev server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

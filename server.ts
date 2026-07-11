import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route for health
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // API route for generating HIMS modules document
  app.post("/api/generate-modules", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured." });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are a healthcare software expert. Generate a detailed, structured document listing 150+ modules and features for a comprehensive "All in one Smart Hospital Information Management System (HIMS) with LIS and ERP" software. 
      
      Format the output cleanly in Markdown, categorizing the modules logically (e.g., Patient Management, Laboratory Information System, Radiology, Pharmacy, Billing, ERP, Security, Portals, etc.).
      Do not include intro/outro fluff, just the Markdown document.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      res.json({ document: response.text });
    } catch (error: any) {
      console.error("Error generating modules:", error);
      res.status(500).json({ error: "Failed to generate document.", details: error.message });
    }
  });

  // API route for AI Diagnostic Assistant
  app.post("/api/diagnostic-ai", async (req, res) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "Gemini API key is not configured." });
      }

      const { symptoms, history, labResults } = req.body;

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `You are an AI-powered diagnostic assistant for physicians. Analyze the following anonymized patient data to suggest potential diagnoses and relevant further tests.
      
      Provide the output in JSON format exactly like this:
      {
        "diagnoses": [
          { "condition": "Name of condition", "confidence": 85, "reasoning": "Why this is suspected", "literatureLink": "https://pubmed.ncbi.nlm.nih.gov/..." }
        ],
        "recommendedTests": ["Test 1", "Test 2"]
      }

      Patient Symptoms: ${symptoms}
      Medical History: ${history}
      LIS/RIS Lab Results: ${labResults}
      
      Ensure you act strictly as an assistant, noting that final diagnosis must be made by the physician. DO NOT include any markdown formatting around the JSON string. Return only valid JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        }
      });

      const jsonStr = response.text || "{}";
      const parsed = JSON.parse(jsonStr);

      res.json(parsed);
    } catch (error: any) {
      console.error("Error in diagnostic AI:", error);
      res.status(500).json({ error: "Failed to analyze data.", details: error.message });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

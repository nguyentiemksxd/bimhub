import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY || "";
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Endpoint for Revit Assistant & BIM Parameter AI Suggestions
app.post("/api/gemini/revit-assistant", async (req, res) => {
  try {
    const { prompt, context } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Thiếu câu hỏi (prompt)" });
    }

    const ai = getGeminiClient();
    const systemInstruction = `Bạn là chuyên gia tư vấn thiết kế BIM & Revit hàng đầu Việt Nam.
Bạn am hiểu sâu sắc về:
1. Revit Family creation (.rfa), Shared Parameters, Type vs Instance parameters, formulas, LOD 200-400.
2. Tiêu chuẩn thiết kế TCVN, ISO 19650, OmniClass, Uniclass, MasterFormat.
3. Giải pháp mô hình hóa Kiến trúc, Kết cấu, MEP (Cơ Điện), Cửa, Nội thất.
4. Hướng dẫn sửa lỗi Revit, tương thích phiên bản Revit (2020 - 2025), xuất IFC và CAD.

Hãy trả lời bằng tiếng Việt một cách chuyên nghiệp, dễ hiểu, trình bày có cấu trúc rõ ràng với Markdown.
Nếu người dùng yêu cầu tạo bảng thông số Shared Parameters, hãy đưa ra danh sách các tham số gồm: Name, DataType, Group, Description và ví dụ Formula.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: context ? `Context về file Revit/Bản vẽ: ${JSON.stringify(context)}\n\nCâu hỏi: ${prompt}` : prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return res.json({ answer: response.text });
  } catch (err: any) {
    console.error("Lỗi Gemini API:", err);
    return res.status(500).json({
      error: "Không thể xử lý yêu cầu AI lúc này. " + (err.message || ""),
    });
  }
});

// Endpoint for auto-generating Shared Parameter Text File (*GROUP / *PARAM)
app.post("/api/gemini/generate-shared-params", async (req, res) => {
  try {
    const { category, familyName } = req.body;
    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Hãy tạo file Shared Parameters định dạng chuẩn Revit (.txt) cho đối tượng: ${familyName || category}.
Cấu trúc file Revit Shared Parameter gồm:
# This is a Revit shared parameter file.
*META ...
*GROUP ...
*PARAM ...

Hãy chỉ trả về duy nhất nội dung file văn bản dạng Shared Parameters .txt không kèm theo lời thoại dư thừa.`,
      config: {
        temperature: 0.2,
      },
    });

    return res.json({ txtContent: response.text });
  } catch (err: any) {
    console.error("Lỗi tạo Shared Parameters:", err);
    return res.status(500).json({ error: err.message || "Lỗi tạo file" });
  }
});

// Vite Development or Static Production middleware
async function setupApp() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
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
    console.log(`BIMHub Server đang chạy tại http://localhost:${PORT}`);
  });
}

setupApp();

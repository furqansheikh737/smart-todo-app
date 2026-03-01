import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let originalText = "New Task";

  try {
    const apiKey = process.env.GOOGLE_API_KEY;
    const body = await req.json();
    originalText = body.text || "New Task";

    if (!apiKey) throw new Error("API_KEY_MISSING");

    // FIX: Using v1beta with gemini-1.5-flash (Standard for New Keys)
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `Act as a professional productivity assistant. 
              Rewrite this task title to be professional and clear. 
              Suggest a priority (Low, Medium, or High).
              Task: "${originalText}"
              Respond strictly in JSON format: {"title": "...", "priority": "..."}`
            }]
          }]
        })
      }
    );

    const data = await response.json();

    if (data.error) {
      // Agar ab bhi 404 aaye, toh humein error detail dekhni hogi
      console.error("Google Error Detail:", data.error);
      throw new Error(data.error.message);
    }

    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      const aiText = data.candidates[0].content.parts[0].text;
      const jsonMatch = aiText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch && jsonMatch[0]) {
        return NextResponse.json(JSON.parse(jsonMatch[0]));
      }
    }
    
    throw new Error("Invalid Format");

  } catch (error: any) {
    console.error("Final AI Attempt Error:", error.message);
    
    // Fallback: Agar Google phir bhi fail ho, toh application na ruke
    return NextResponse.json({ 
      title: originalText.charAt(0).toUpperCase() + originalText.slice(1), 
      priority: "Medium",
      status: "simple_mode"
    });
  }
}
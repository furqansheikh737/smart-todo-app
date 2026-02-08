import { NextResponse } from "next/server";

export async function POST(req: Request) {
  let originalText = "New Task";

  try {
    const body = await req.json();
    originalText = body.text || "New Task";

    // AI logic ko simulate karne ke liye rules
    const lowerText = originalText.toLowerCase();
    let refinedTitle = originalText;
    let priority = "Medium";

    // Smart Priority Logic
    if (lowerText.match(/urgent|asap|important|today|now|immediately/)) {
      priority = "High";
    } else if (lowerText.match(/later|maybe|sometime|low/)) {
      priority = "Low";
    }

    // Smart Title Refinement (Simple Logic)
    if (lowerText.includes("milk")) {
      refinedTitle = "Purchase fresh milk from store";
    } else if (lowerText.includes("market")) {
      refinedTitle = "Visit market for essential supplies";
    } else if (lowerText.includes("call")) {
      refinedTitle = "Initiate professional call with contact";
    } else {
      // General professional formatting
      refinedTitle = originalText.charAt(0).toUpperCase() + originalText.slice(1);
    }

    // AI ki tarah thoda delay dena taake user ko lage AI kaam kar raha hai
    await new Promise(resolve => setTimeout(resolve, 800));

    return NextResponse.json({
      title: refinedTitle,
      priority: priority,
      status: "smart_mode"
    });

  } catch (error: any) {
    return NextResponse.json({ 
      title: originalText, 
      priority: "Medium" 
    });
  }
}
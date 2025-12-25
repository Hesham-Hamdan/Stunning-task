import { NextResponse } from "next/server";
import OpenAI from "openai";

// Configure for Groq
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export async function POST(req: Request) {
  try {
    const { idea } = await req.json();

    if (!idea)
      return NextResponse.json({ error: "Idea is required" }, { status: 400 });

    const completion = await openai.chat.completions.create({
      model: "llama-3.3-70b-versatile", // a free Groq model
      messages: [
        {
          role: "system",
          content:
            "You are an expert product manager. Refine this rough website idea into a professional prompt.",
        },
        { role: "user", content: idea },
      ],
    });

    return NextResponse.json({
      enhanced: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}

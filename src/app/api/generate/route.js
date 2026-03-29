import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
console.log("KEY:", process.env.GEMINI_API_KEY);
export async function POST(req) {
  try {
    const { prompt } = await req.json();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(prompt);
    const response = result.response.text();
    console.log("RESULT:", result);
    return NextResponse.json({ response: response });
  } catch (error) {
    console.error("FULL ERROR:", error);
    return NextResponse.json(
      {
        error: error.message,
        full: error,
      },
      { status: 500 },
    );
  }
}
//prefer gemini-2.5-flash for best performance

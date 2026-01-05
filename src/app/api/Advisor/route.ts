import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);

export async function POST(req: Request) {
  try {
    const { metrics, topEndpoints } = await req.json();

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    // Construct a specific prompt for the AI
    const prompt = `
      You are a Senior GreenOps Engineer specializing in sustainable software architecture.
      
      Analyze the following server telemetry data:
      - Total Carbon Emission: ${metrics.carbonGrams}g CO2
      - Average Latency: ${metrics.avgLatency}ms
      - Slowest/Heaviest Endpoints: ${JSON.stringify(topEndpoints)}
      
      Provide 3 specific, technical, and actionable recommendations to reduce the carbon footprint of this application.
      Focus on caching, database optimization, or code splitting. Keep answers concise (under 50 words per point).
    `;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const advice = response.text();

    return NextResponse.json({ advice });
    
  } catch (error) {
    console.error('AI Error:', error);
    return NextResponse.json({ advice: "AI is currently offline. Try optimizing your database queries manually." });
  }
}
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: "https://api.deepseek.com/v1" });
}

const PROMPT = `You are a professional sommelier and wine/spirits critic. Write detailed, evocative tasting notes and a review for the following product.

Product: {product}
Type: {type}
Varietal/Grain: {varietal}
Vintage/Age: {vintage}
Region: {region}
Additional Observations: {notes}

Please provide:
1. Visual appearance (color, clarity, viscosity)
2. Nose/Aroma profile (primary, secondary, tertiary aromas)
3. Palate (flavors, body, tannins, acidity, alcohol)
4. Finish (length, character)
5. Overall score (100-point scale) with price/value assessment
6. Food pairing recommendations
7. Drinking window / when to peak

Write in an engaging, professional wine critic style.`;

export async function POST(req: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 500 });
    const { product, type, varietal, vintage, region, notes } = await req.json();
    if (!product?.trim()) return NextResponse.json({ error: "Product name is required" }, { status: 400 });
    const prompt = PROMPT.replace("{product}", product).replace("{type}", type).replace("{varietal}", varietal || "N/A").replace("{vintage}", vintage || "N/A").replace("{region}", region || "N/A").replace("{notes}", notes || "None provided");
    const completion = await getClient().chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.75, max_tokens: 1200 });
    return NextResponse.json({ result: completion.choices[0]?.message?.content || "No content generated." });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Generation failed" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const idea = body.idea;

    const prompt = `
You are a movie writer AI.
From this idea: "${idea}"

Create:
1. A short movie story (5-6 lines)
2. 5 cinematic scene descriptions

Return JSON like:
{
  "story": "...",
  "scenes": ["...", "...", "...", "...", "..."]
}
`;

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],                                   
      }),
    });

    const raw = await res.text();

    if (!res.ok) {
      return NextResponse.json(
        { error: "OpenAI Error", details: raw },
        { status: 500 }
      );
    }

    let parsed;
    try {
      const data = JSON.parse(raw);
      const text = data.choices[0].message.content;
      parsed = JSON.parse(text);
    } catch {
      parsed = { story: raw, scenes: [] };
    }

    return NextResponse.json(parsed);
  } catch (e: any) {
    return NextResponse.json(
      { error: "Server Error", message: e.message },
      { status: 500 }
    );
  }
}

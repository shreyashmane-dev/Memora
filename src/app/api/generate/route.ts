import { NextResponse } from "next/server";
import OpenAI from "openai";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { recipientName, nickname, age, relationship, theme, memories, ownerId } = body;

    const prompt = `
      Create an emotional and highly personalized birthday story for ${recipientName} (nickname: ${nickname || recipientName}), who is turning ${age}.
      My relationship to them is: ${relationship}.
      A core memory or inside joke we share is: "${memories}".
      The vibe of the birthday experience should be: ${theme}.

      Please return a JSON object with the following structure exactly (no markdown formatting, just pure JSON):
      {
        "heading": "An emotional or catchy main heading",
        "introText": "A warm introductory paragraph",
        "storySections": [
          { "title": "A short section title", "text": "Paragraph text incorporating memories/feelings" },
          { "title": "Another short section title", "text": "Another paragraph text" }
        ],
        "endingMessage": "A strong, loving, or exciting concluding sentence"
      }
    `;

    // Attempt OpenAI generation if key exists, otherwise fallback to mock
    let aiGeneratedContent;
    if (process.env.OPENAI_API_KEY) {
      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" }
      });

      const content = response.choices[0].message.content;
      aiGeneratedContent = content ? JSON.parse(content) : null;
    }

    if (!aiGeneratedContent) {
      aiGeneratedContent = {
        heading: `Happy ${age}th Birthday, ${nickname || recipientName}!`,
        introText: `To my amazing ${relationship}...`,
        storySections: [
          { title: "The Memories", text: `I'll never forget ${memories || 'all the good times we shared.'}` }
        ],
        endingMessage: "Here's to many more years of magic!"
      };
    }

    const docRef = await addDoc(collection(db, "projects"), {
      ownerId,
      recipientName,
      theme,
      aiGeneratedContent,
      createdAt: new Date().toISOString(),
      views: 0
    });

    return NextResponse.json({ projectId: docRef.id, success: true });
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json({ error: "Failed to generate project" }, { status: 500 });
  }
}
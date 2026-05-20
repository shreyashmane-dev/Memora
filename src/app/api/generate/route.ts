import { NextResponse } from "next/server";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { recipientName, nickname, age, relationship, theme, memories, ownerId, unlockTime } = body;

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

    // 1. Emotion and Theme Analysis using Gemini
    let emotionAnalysis = "Joyful and celebratory";
    if (process.env.GEMINI_API_KEY) {
      try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const analysisPrompt = `Analyze the sentiment and emotions behind these birthday memories and suggest a core vibe. Memories: "${memories}". Relationship: "${relationship}". Turning: ${age}. Return a short sentence summarizing the emotional tone.`;
        const result = await model.generateContent(analysisPrompt);
        const response = await result.response;
        emotionAnalysis = response.text();
      } catch (err) {
        console.error("Gemini API error:", err);
      }
    }

    // 2. Attempt OpenAI generation if key exists, otherwise fallback to mock
    let aiGeneratedContent;
    if (process.env.OPENAI_API_KEY) {
      try {
        const fullPrompt = `${prompt}\n\nNote: Make sure the tone matches this emotion analysis: ${emotionAnalysis}`;
        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: fullPrompt }],
          response_format: { type: "json_object" }
        });

        const content = response.choices[0].message.content;
        aiGeneratedContent = content ? JSON.parse(content) : null;
      } catch(err) {
        console.error("OpenAI error:", err);
      }
    }

    if (!aiGeneratedContent) {
      aiGeneratedContent = {
        heading: `Happy ${age}th Birthday, ${nickname || recipientName}!`,
        introText: `To my amazing ${relationship}...`,
        storySections: [
          { title: "The Memories", text: `I'll never forget ${memories || 'all the good times we shared.'}` },
          { title: "The Vibe", text: emotionAnalysis }
        ],
        endingMessage: "Here's to many more years of magic!"
      };
    }

    // Generate Share Slug
    const baseSlug = `for-${recipientName.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    let shareSlug = baseSlug;

    // Check if slug exists
    const projectsRef = collection(db, "projects");
    const q = query(projectsRef, where("shareSlug", "==", shareSlug));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      // Collision handling - append random characters
      const randomSuffix = Math.random().toString(36).substring(2, 6);
      shareSlug = `${baseSlug}-${randomSuffix}`;
    }

    const docRef = await addDoc(collection(db, "projects"), {
      ownerId,
      recipientName,
      theme,
      aiGeneratedContent,
      emotionAnalysis,
      shareSlug,
      unlockTime: unlockTime || null,
      createdAt: new Date().toISOString(),
      views: 0
    });

    return NextResponse.json({ projectId: docRef.id, shareSlug, success: true });
  } catch (error) {
    console.error("Generate API error:", error);
    return NextResponse.json({ error: "Failed to generate project" }, { status: 500 });
  }
}
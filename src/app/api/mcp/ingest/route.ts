import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase/client";
import { generateGeminiEmbedding } from "@/lib/gemini/embedding";

// Pillar 1: Model Context Protocol (MCP) Ingestion Route
export async function POST(req: Request) {
  try {
    const payload = await req.json();
    const { source, event_type, content, metadata } = payload;

    if (!source || !content) {
      return NextResponse.json({ error: "Missing required MCP payload fields" }, { status: 400 });
    }

    // 1. Log Raw Event
    const { data: rawEvent, error: insertError } = await supabase.from("raw_events").insert({
      event_type: `${source}_${event_type}`,
      payload: payload,
    }).select().single();

    if (insertError || !rawEvent) {
      throw new Error(`Failed to insert raw event: ${insertError?.message}`);
    }

    // 2. Generate Semantic Embedding using Gemini 1.5 Pro
    const embedding = await generateGeminiEmbedding(content);

    // 3. Upsert to Vector Knowledge Graph
    await supabase.from("knowledge_graph").insert({
      raw_event_id: rawEvent.id,
      content: content,
      embedding: embedding,
      metadata: metadata || {},
    });

    return NextResponse.json({ 
      status: "success", 
      message: "Event ingested and mapped to Knowledge Graph",
      vector_dimensions: embedding.length
    });

  } catch (error) {
    console.error("[MCP Ingestion Error]:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

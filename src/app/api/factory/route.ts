import { NextResponse } from "next/server";
import { executeSoftwareFactory } from "@/lib/agents/software-factory";

export async function POST(req: Request) {
  try {
    const { interventionSpec } = await req.json();

    if (!interventionSpec) {
      return NextResponse.json({ error: "Missing interventionSpec" }, { status: 400 });
    }

    const result = await executeSoftwareFactory(interventionSpec);

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("[Software Factory Error]:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { getTrendingCompanies } from "@/services/ai";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role");

  if (!role) {
    return NextResponse.json({ error: "Role is required" }, { status: 400 });
  }

  try {
    const companies = await getTrendingCompanies(role);
    return NextResponse.json({ companies });
  } catch (error) {
    console.error("API Error fetching trending companies:", error);
    return NextResponse.json({ error: "Failed to fetch companies" }, { status: 500 });
  }
}

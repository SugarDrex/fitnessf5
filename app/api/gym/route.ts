import { NextResponse } from "next/server";

export async function GET() {
  const API_KEY = process.env.PIXABAY_API_KEY;

  if (!API_KEY) {
    return NextResponse.json(
      { error: "PIXABAY_API_KEY missing" },
      { status: 500 }
    );
  }

  const params = new URLSearchParams({
    key: API_KEY,
    q: "workout gym fitness workout groupdance",
    category: "gym  ",
    safesearch: "true",
  });

  const url = `https://pixabay.com/api/videos/?${params.toString()}`;

  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Accept: "application/json",
    },
    cache: "no-store",
  });

  const data = await res.json();

  const videos = (data.hits || [])
    .map((hit: any) => hit.videos?.medium?.url || hit.videos?.large?.url)
    .filter(Boolean);

  return NextResponse.json({ videos });
}

import { NextResponse } from "next/server";

const services = [
  "1-on-1 Personal Training",
  "Group Fitness Classes",
  "Dance Fitness Sessions",
  "Yoga & Mindfulness Training",
  "High-Energy Zumba Workouts",
  "Aerobic Conditioning Programs",
  "Certified Personal Gym Trainers",
  "Women’s Pilates Studio",
  "Recovery & Rehabilitation Programs",
];

// better search terms so Pixabay always returns results
const queryMap: Record<string, string> = {
  "1-on-1 Personal Training": "personal trainer gym coaching",
  "Group Fitness Classes": "group fitness workout class",
  "Dance Fitness Sessions": "dance fitness workout",
  "Yoga & Mindfulness Training": "yoga meditation class",
  "High-Energy Zumba Workouts": "zumba dance workout",
  "Aerobic Conditioning Programs": "aerobics cardio workout",
  "Certified Personal Gym Trainers": "gym personal trainer",
  "Women’s Pilates Studio": "pilates women class",
  "Recovery & Rehabilitation Programs": "physical therapy rehab",
};

export async function GET() {
  const API_KEY = process.env.PIXABAY_API_KEY;

  if (!API_KEY) {
    return NextResponse.json(
      { error: "PIXABAY_API_KEY missing" },
      { status: 500 }
    );
  }

  try {
    const results = await Promise.all(
      services.map(async (title) => {
        const q = queryMap[title] || title + " fitness gym";

        const params = new URLSearchParams({
          key: API_KEY,
          q,
          image_type: "photo",
          safesearch: "true",
          category: "sports",
          per_page: "5",
        });

        const res = await fetch(
          `https://pixabay.com/api/?${params.toString()}`,
          { cache: "no-store" }
        );

        const data = await res.json();

        const image =
          data?.hits?.[0]?.webformatURL ||
          data?.hits?.[0]?.largeImageURL ||
          data?.hits?.[0]?.previewURL ||
          null;

        return { title, image };
      })
    );

    return NextResponse.json({ services: results });
  } catch (e) {
    return NextResponse.json(
      { error: "Pixabay fetch failed" },
      { status: 500 }
    );
  }
}

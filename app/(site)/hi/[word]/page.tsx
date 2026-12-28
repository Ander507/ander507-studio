import Home from "@/components/Home";
import { GREETINGS } from "@/lib/greeting";

// Copies of the home page that differ in one word. Visitors see them at "/" (see lib/greeting.ts),
// and the canonical address stays "/".
export const dynamicParams = false;

export function generateStaticParams() {
  return GREETINGS.map((g) => ({ word: g.slug }));
}

export default async function GreetedHomePage({ params }: { params: Promise<{ word: string }> }) {
  const { word } = await params;
  return <Home greeting={GREETINGS.find((g) => g.slug === word)} />;
}

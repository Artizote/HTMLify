import { Hero } from "@/components/home/hero";
import { Quote } from "@/components/home/quote";
import { Features } from "@/components/home/features";

export default function Home() {
  return (
    <div className="mb-20">
      <Hero />
      <Quote />
      <Features />
    </div>
  );
}


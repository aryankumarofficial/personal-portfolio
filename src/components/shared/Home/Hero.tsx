import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { HeroData } from "@/lib/data/profile/hero";

export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-28 md:grid-cols-2"
    >
      <div>
        <p className="mb-3 font-mono text-sm text-muted-foreground">
          {HeroData.role}
        </p>
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
          {HeroData.name}
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {HeroData.description}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="#projects">View selected work</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="/resume.pdf">View résumé</a>
          </Button>
        </div>
      </div>
      <Image
        src="/images/aryan.jpg"
        preload
        sizes="(min-width: 640px) 288px, 256px"
        width={320}
        height={320}
        alt="Aryan Kumar"
        className="mx-auto aspect-square w-64 rounded-2xl border object-cover sm:w-72 md:mr-0"
      />
    </section>
  );
}

import Image from "next/image";
import { about } from "@/lib/data/profile/about";

export default function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* background glow */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-primary/5 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* IMAGE SIDE */}
          <div className="relative w-full max-w-sm mx-auto">
            {/* glow */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <Image
              src="/images/aryan.jpg"
              alt="Aryan Kumar"
              width={420}
              height={420}
              className="relative w-full h-auto max-w-105 rounded-2xl border object-cover shadow-lg mx-auto"
            />
          </div>

          {/* TEXT SIDE */}
          <div>
            <h2 className="text-3xl font-bold">{about.title}</h2>

            {/* paragraphs sequential */}
            <div className="mt-6 space-y-4">
              {about.description.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-muted-foreground leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* stats */}
            <div className="flex flex-wrap gap-6 sm:gap-10 mt-10">
              {about.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-primary">
                    {stat.value}+
                  </div>

                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

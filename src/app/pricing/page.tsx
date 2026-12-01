import { plans } from "@/lib/data/plans";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = pageMetadata({
  title: "Website Packages and Prices",
  description:
    "Compare website development, hosting and care packages for local businesses in Bhopal.",
  path: "/pricing",
  image: "/images/aryan.jpg",
});

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const work = [
  {
    name: "Kanha Organics",
    url: "https://www.kanhaorganics.com/",
    text: "Online ghee store. Developed with a teammate.",
  },
  {
    name: "Agrilearn Nexus",
    url: "https://agrilearnnexus.com/",
    text: "Agriculture education website. Backend, in a two-person team at Arks Labs.",
  },
];

const terms = [
  "The final price is quoted after we agree on your requirements.",
  "50% is paid in advance and 50% before the website goes live.",
  "Two rounds of design changes are included.",
  "Your quote lists the hosting provider, included usage and the price of any higher-capacity plan.",
  "Domain and payment gateway fees are charged at actual cost. The domain is registered in your name.",
  "Hosting and care are paid yearly, in advance.",
  "No search ranking position is guaranteed.",
  "A small update replaces supplied text or images on an existing page. New pages, workflows and redesigns are quoted separately.",
  "The store quote specifies the number of products entered for launch and the payment gateway to be connected.",
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      <h1 className="text-center text-3xl font-bold sm:text-4xl">
        Website packages
      </h1>
      <p className="mt-3 text-center text-muted-foreground">
        Design, development, basic Google SEO and hosting for local businesses.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className="grid row-span-5 grid-rows-subgrid gap-y-3 bg-card/60 p-6"
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {plan.audience}
            </p>
            <div className="mt-6">
              <p className="text-sm text-muted-foreground">
                {plan.price ? "Build fee from" : "Project fee"}
              </p>
              <p className="text-3xl font-bold">
                {plan.price ? rupees.format(plan.price) : "Custom quote"}
              </p>
              {plan.price && plan.care ? (
                <>
                  <p className="mt-1 text-sm text-muted-foreground">
                    + {rupees.format(plan.care)} per year for hosting and care
                  </p>
                  <p className="mt-2 text-sm font-semibold">
                    First year from {rupees.format(plan.price + plan.care)}
                  </p>
                </>
              ) : (
                <p className="mt-1 text-sm text-muted-foreground">
                  Hosting and care quoted for your project.
                </p>
              )}
            </div>
            <ul className="mt-6 flex-1 space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span aria-hidden="true" className="text-primary">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 w-full">
              <Link href={`/?package=${plan.id}#contact`}>
                {plan.price ? "Enquire now" : "Request a custom quote"}
              </Link>
            </Button>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Optional monthly local SEO: ₹2,999 per month for Google Business Profile
        updates, small on-page improvements and a report.
      </p>
      <h2 className="mt-16 text-2xl font-semibold">Client work</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {work.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border bg-card/60 p-5 hover:border-primary"
          >
            <h3 className="font-semibold">{item.name} ↗</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
          </a>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-semibold">Terms</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {terms.map((term) => (
          <li key={term}>{term}</li>
        ))}
      </ul>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Website Packages and Prices",
  description: "Website design, development, basic SEO and hosting for local businesses in Bhopal.",
};

const plans = [
  { name: "Starter", audience: "Shop, clinic or coaching information site", price: "₹8,999", care: "₹2,999", features: ["Static website, up to 5 pages", "Mobile-friendly design", "Basic Google SEO setup", "2 small updates per year"] },
  { name: "Business", audience: "Bookings or enquiries with an admin panel", price: "₹19,999", care: "₹5,999", features: ["Dynamic website with database", "Mobile-friendly design", "Basic Google SEO setup", "1 small update per month"] },
  { name: "Online store", audience: "Selling products online", price: "₹34,999", care: "₹7,999", features: ["Catalogue, cart and online payment", "Mobile-friendly design", "Basic Google SEO setup", "1 small update per month"] },
  { name: "Custom project", audience: "For businesses that need features beyond the standard packages.", features: ["Choose the features your team needs", "Connect existing tools or services", "Agree on scope, cost and timeline before work starts"] },
];

const work = [
  { name: "Kanha Organics", url: "https://www.kanhaorganics.com/", text: "Online ghee store. Developed with a teammate." },
  { name: "Agrilearn Nexus", url: "https://agrilearnnexus.com/", text: "Agriculture education website. Backend, in a two-person team at Arks Labs." },
];

const terms = [
  "The final price is quoted after we agree on your requirements.",
  "50% is paid in advance and 50% before the website goes live.",
  "Two rounds of design changes are included.",
  "Hosting can be on the platform you prefer. Any cost above standard hosting is charged.",
  "Domain and payment gateway fees are charged at actual cost. The domain is registered in your name.",
  "Hosting and care are paid yearly, in advance.",
  "No search ranking position is guaranteed.",
  "Extra edits, new features and heavy-traffic upgrades are charged separately.",
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-32">
      <h1 className="text-center text-3xl font-bold sm:text-4xl">Website packages</h1>
      <p className="mt-3 text-center text-muted-foreground">Design, development, basic Google SEO and hosting for local businesses.</p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <Card key={plan.name} className="flex flex-col gap-0 bg-card/60 p-6">
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{plan.audience}</p>
            <div className="mt-6">
              {plan.price && <p className="text-sm text-muted-foreground">Starts at</p>}
              <p className="text-3xl font-bold">{plan.price ?? "Custom quote"}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.care ? `+ ${plan.care} per year for hosting and care` : "Hosting and care quoted for your project."}
              </p>
            </div>
            <ul className="mt-6 flex-1 space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2"><span aria-hidden="true" className="text-primary">✓</span>{feature}</li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8 w-full">
              <Link href="/#contact">{plan.price ? "Enquire now" : "Request a custom quote"}</Link>
            </Button>
          </Card>
        ))}
      </div>
      <p className="mt-6 text-center text-sm text-muted-foreground">
        Optional monthly local SEO: ₹2,999 per month for Google Business Profile updates, small on-page improvements and a report.
      </p>
      <h2 className="mt-16 text-2xl font-semibold">Client work</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {work.map((item) => (
          <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border bg-card/60 p-5 hover:border-primary">
            <h3 className="font-semibold">{item.name} ↗</h3>
            <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
          </a>
        ))}
      </div>
      <h2 className="mt-16 text-2xl font-semibold">Terms</h2>
      <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
        {terms.map((term) => <li key={term}>{term}</li>)}
      </ul>
    </div>
  );
}

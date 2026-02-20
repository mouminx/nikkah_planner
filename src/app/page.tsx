import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Calendar, Users, ListChecks, Globe } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Multi-Day Events",
    description:
      "Plan nikkah, mehndi, shaadi, walima, and more. Not just one day -- your entire wedding journey.",
  },
  {
    icon: Users,
    title: "Family Collaboration",
    description:
      "Both families plan together. Parents, siblings, and coordinators all get access with appropriate permissions.",
  },
  {
    icon: ListChecks,
    title: "Smart Timeline",
    description:
      "Culturally-aware checklists and milestones that understand what needs to happen and when.",
  },
  {
    icon: Globe,
    title: "Cultural Awareness",
    description:
      "From Kashmiri to Punjabi, Hyderabadi to Somali -- your traditions are understood, not afterthoughts.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">
                N
              </span>
            </div>
            <span className="text-xl font-bold">Nikah Planner</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "ghost" }))}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants())}
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          Wedding planning that
          <br />
          <span className="text-primary">understands your culture</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          The first wedding planning platform built for Muslim and desi families.
          Multi-day events, family collaboration, and cultural awareness --
          not as an afterthought, but as the foundation.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link
            href="/register"
            className={cn(buttonVariants({ size: "lg" }))}
          >
            Start Planning Free
          </Link>
          <Link
            href="/login"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Sign In
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">
          Built for how your family actually plans
        </h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border bg-card p-6 text-card-foreground"
            >
              <feature.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Problem statement */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Zola and The Knot were not built for us
          </h2>
          <p className="text-muted-foreground mb-4">
            Western wedding apps assume one day, one couple making all decisions,
            and one cultural framework. That does not work when you have a
            mehndi on Thursday, nikkah on Friday, shaadi on Saturday, and walima
            on Sunday -- with both families deeply involved in every decision.
          </p>
          <p className="text-muted-foreground">
            Nikah Planner was built by someone who went through it. Every feature
            exists because a real family needed it.
          </p>
        </div>
      </section>

      {/* Cultures supported */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Your traditions, understood
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Select your cultural background and get events, timelines, and
          checklists tailored to your specific traditions.
        </p>
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
          {[
            "Kashmiri", "Pakistani Punjabi", "Pakistani Sindhi",
            "Pakistani Pashtun", "North Indian", "South Indian",
            "Hyderabadi", "Bangladeshi", "Afghan", "Arab",
            "Somali", "Turkish", "Malaysian", "Convert / Western",
          ].map((culture) => (
            <span
              key={culture}
              className="inline-flex items-center rounded-full border px-3 py-1 text-sm"
            >
              {culture}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Ready to plan your wedding?
        </h2>
        <p className="text-muted-foreground mb-8">
          Create your account and set up your wedding in under 2 minutes.
        </p>
        <Link
          href="/register"
          className={cn(buttonVariants({ size: "lg" }))}
        >
          Get Started Free
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Nikah Planner -- Built with love for the ummah.
        </div>
      </footer>
    </div>
  );
}

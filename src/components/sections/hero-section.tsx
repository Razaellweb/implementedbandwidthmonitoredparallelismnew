"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ServerCog, BarChart4, ShieldCheck, Rocket, ArrowRight, Cpu } from "lucide-react";

interface Slide {
  image: string;
  alt: string;
  title: string;
}

interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
}

const slidesData: Slide[] = [
  {
    image: "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'>\
  <defs>\
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>\
      <stop offset='0%' stop-color='%23f5f1ec'/>\
      <stop offset='100%' stop-color='%23ffffff'/>\
    </linearGradient>\
    <pattern id='grid' width='48' height='48' patternUnits='userSpaceOnUse'>\
      <path d='M 48 0 L 0 0 0 48' fill='none' stroke='%23e5e5e5' stroke-width='1'/>\
    </pattern>\
  </defs>\
  <rect width='100%' height='100%' fill='url(%23g)'/>\
  <rect width='100%' height='100%' fill='url(%23grid)' opacity='0.6'/>\
  <g transform='translate(120,90)'>\
    <rect x='0' y='0' rx='14' ry='14' width='1360' height='720' fill='white' stroke='%23e5e5e5'/>\
    <rect x='40' y='40' width='1280' height='56' rx='10' fill='%23f5f5f5'/>\
    <rect x='40' y='120' width='820' height='520' rx='12' fill='%23fafafa'/>\
    <rect x='880' y='120' width='440' height='520' rx='12' fill='%23fafafa'/>\
    <g fill='%23000' opacity='0.75'>\
      <text x='60' y='78' font-size='20' font-family='Inter, sans-serif'>Realtime Usage Graph</text>\
      <text x='900' y='78' font-size='20' font-family='Inter, sans-serif'>Entitlements</text>\
    </g>\
    <g stroke='%23000' stroke-opacity='0.15'>\
      <polyline points='60,600 200,420 320,500 460,340 600,380 720,240 860,280' fill='none' stroke='%23000' stroke-width='3'/>\
      <polyline points='60,560 200,460 320,520 460,360 600,420 720,300 860,360' fill='none' stroke='%23000' stroke-dasharray='6 6' stroke-width='2'/>\
    </g>\
    <g>\
      <rect x='900' y='160' width='360' height='60' rx='8' fill='%23e5e5e5'/>\
      <rect x='900' y='240' width='360' height='60' rx='8' fill='%23e5e55'/>\
      <rect x='900' y='320' width='360' height='60' rx='8' fill='%23e5e5e5'/>\
      <rect x='900' y='400' width='360' height='60' rx='8' fill='%23e5e5e5'/>\
    </g>\
  </g>\
</svg>",
    alt: "Dashboard overview with usage charts and entitlement panel",
    title: "Dashboard",
  },
  {
    image: "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'>\
  <rect width='100%' height='100%' fill='%23ffffff'/>\
  <g transform='translate(120,90)'>\
    <rect x='0' y='0' rx='14' ry='14' width='1360' height='720' fill='white' stroke='%23e5e5e5'/>\
    <text x='60' y='78' font-size='20' font-family='Inter, sans-serif' fill='%23000' opacity='0.75'>Stripe-ready dynamic pricing</text>\
    <rect x='40' y='120' width='680' height='520' rx='12' fill='%23fafafa'/>\
    <rect x='760' y='120' width='560' height='520' rx='12' fill='%23fafafa'/>\
    <g fill='%23000' opacity='0.7'>\
      <text x='80' y='170' font-size='16'>Price per token</text>\
      <text x='80' y='210' font-size='28'>$0.0004</text>\
      <text x='800' y='170' font-size='16'>Preview invoice</text>\
    </g>\
  </g>\
</svg>",
    alt: "Dynamic pricing and invoice preview",
    title: "Pricing",
  },
  {
    image: `data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900'>\
  <rect width='100%' height='100%' fill='%23ffffff'/>\
  <g transform='translate(120,90)'>\
    <rect x='0' y='0' rx='14' ry='14' width='1360' height='720' fill='white' stroke='%23e5e5e5'/>\
    <text x='60' y='78' font-size='20' font-family='Inter, sans-serif' fill='%23000' opacity='0.75'>SDKs for Node.js and Python</text>\
    <rect x='40' y='120' width='1280' height='520' rx='12' fill='%230b0b0b'/>\
    <g font-family='monospace' font-size='16' fill='%23e5e5e5'>\
      <text x='80' y='180'>import metrixx from "metrixx"</text>\
      <text x='80' y='210'>const client = metrixx({ apiKey: process.env.METRIXX_KEY })</text>\
      <text x='80' y='240'>await client.meter("tokens", { value: 214 })</text>\
      <text x='80' y='270'>const allowed = await client.entitlements.check("gpt-4o-mini")</text>\
    </g>\
  </g>\
</svg>`,
    alt: "Developer SDK code sample",
    title: "Developer SDKs",
  },
];

const featuresData: Feature[] = [
  {
    icon: ServerCog,
    title: "Real-time metering",
    description: "Idempotent, scalable ingestion with threshold alerts.",
  },
  {
    icon: ShieldCheck,
    title: "Entitlements",
    description: "Cached checks under 50ms to gate features reliably.",
  },
  {
    icon: BarChart4,
    title: "Dynamic pricing",
    description: "Tiered usage, proration, and multi-currency Stripe billing.",
  },
  {
    icon: Cpu,
    title: "Developer-first",
    description: "SDKs, webhooks, and Next.js dashboards to ship fast.",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const Pagination = ({ className }: { className?: string }) => (
    <div className={`flex flex-col items-center font-medium ${className}`}>
      <div>
        <span className="text-sand-700">{currentSlide + 1} of {slidesData.length} — </span>
        <span className="text-primary">{slidesData[currentSlide]?.title}</span>
      </div>
      <div className="flex gap-2">
        {slidesData.map((_, index) => (
          <button
            key={index}
            aria-label={`Go to slide ${index + 1}`}
            className="py-2"
            onClick={() => setCurrentSlide(index)}
          >
            <div
              className={`h-0.5 w-6 rounded-full transition-colors ${
                currentSlide === index
                  ? "bg-primary"
                  : "bg-primary/20 hover:bg-primary/40"
              }`}
            ></div>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <section className="bg-sand-100 relative overflow-hidden pt-16 md:pt-24 lg:pt-32">
      <div className="relative container grid gap-12 lg:grid-cols-[1fr_0.68fr]">
        <div className="to-foreground/27 absolute inset-x-0 bottom-0 z-10 -mr-[max(5rem,calc((100vw-80rem)/2+5rem))] h-px bg-gradient-to-r from-transparent" />
        <div className="space-y-8 lg:space-y-12">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              metrixx: precise usage-based billing
            </h1>
            <p className="font-inter-tight text-sand-700 mt-3 text-2xl md:text-3xl lg:text-4xl font-medium leading-[1.3]">
              real-time metering, dynamic pricing, and entitlement checks for saas, ai, and api businesses.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {featuresData.map((feature, index) => (
              <div key={index} className="flex max-w-[300px] gap-2.5 lg:gap-5">
                <feature.icon className="mt-1 size-4 shrink-0 lg:size-5" />
                <div>
                  <h2 className="font-inter font-semibold">{feature.title}</h2>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/signup"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 h-9 px-4 py-2"
              aria-label="Get started free"
            >
              get started free
              <ArrowRight className="size-4" />
            </a>
            <a
              href="/docs"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2 max-sm:hidden"
            >
              read the docs
              <ArrowRight className="size-4" />
            </a>
          </div>
          <Pagination className="!mb-4 max-lg:hidden" />
        </div>

        <div className="relative -mr-[max(5rem,calc((100vw-80rem)/2+5rem))] shadow-xl max-lg:translate-x-10 lg:shadow-2xl">
          <div className="relative size-full" role="region">
            <div className="overflow-hidden rounded-t-xl">
              <div
                className="flex size-full transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {slidesData.map((slide, index) => (
                  <div key={index} role="group" className="min-w-0 shrink-0 grow-0 basis-full">
                    <div className="relative size-full min-h-[30rem]">
                       <Image
                          src={slide.image}
                          alt={slide.alt}
                          fill
                          className="object-cover object-left-top"
                          priority={index <= 1}
                        />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Pagination className="mt-6 mb-8 lg:hidden" />
    </section>
  );
};

export default HeroSection;
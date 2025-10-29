import Image from "next/image";

const features = [
  {
    title: "Meter anything",
    description: "Tokens, requests, seats, storage — idempotent and reliable.",
    image:
      "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='1200' height='600'>\
  <rect width='100%' height='100%' fill='%23fff'/>\
  <g transform='translate(40,40)'>\
    <rect x='0' y='0' width='1120' height='520' rx='14' fill='%23fafafa' stroke='%23e5e5e5'/>\
    <g font-family='Inter, sans-serif' fill='%23000' opacity='0.7'>\
      <text x='40' y='60' font-size='18'>POST /v1/meter</text>\
      <text x='40' y='100' font-size='14'>{"metric":"tokens","value":214,"idempotencyKey":"evt_123"}</text>\
    </g>\
  </g>\
</svg>",
    className: "md:col-span-2 lg:col-span-2",
  },
  {
    title: "Dynamic pricing",
    description: "Tiered rates, discounts, and proration at scale.",
    image:
      "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>\
  <rect width='100%' height='100%' fill='%23fff'/>\
  <g transform='translate(40,40)'>\
    <rect x='0' y='0' width='720' height='520' rx='14' fill='%23fafafa' stroke='%23e5e5e5'/>\
    <g font-family='Inter, sans-serif' fill='%23000' opacity='0.7'>\
      <text x='40' y='60' font-size='18'>Pricing tiers</text>\
      <text x='40' y='100' font-size='14'>0-1M tokens: $0.4/M</text>\
      <text x='40' y='130' font-size='14'>1M-10M: $0.3/M</text>\
      <text x='40' y='160' font-size='14'>10M+: custom</text>\
    </g>\
  </g>\
</svg>",
    className: "",
  },
  {
    title: "Entitlements",
    description: "Cache-backed checks under 50ms to gate features.",
    image:
      "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>\
  <rect width='100%' height='100%' fill='%23fff'/>\
  <g transform='translate(40,40)'>\
    <rect x='0' y='0' width='720' height='520' rx='14' fill='%23fafafa' stroke='%23e5e5e5'/>\
    <g font-family='Inter, sans-serif' fill='%23000' opacity='0.7'>\
      <text x='40' y='60' font-size='18'>GET /v1/entitlements/check</text>\
      <text x='40' y='100' font-size='14'>{"feature":"gpt-4o-mini","allowed":true}</text>\
    </g>\
  </g>\
</svg>",
    className: "",
  },
  {
    title: "Stripe billing",
    description: "Invoices, webhooks, retries, and failed payment handling.",
    image:
      "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>\
  <rect width='100%' height='100%' fill='%23fff'/>\
  <g transform='translate(40,40)'>\
    <rect x='0' y='0' width='720' height='520' rx='14' fill='%23fafafa' stroke='%23e5e5e5'/>\
    <g font-family='Inter, sans-serif' fill='%23000' opacity='0.7'>\
      <text x='40' y='60' font-size='18'>Stripe integration</text>\
      <text x='40' y='100' font-size='14'>Subscription + usage add-ons</text>\
      <text x='40' y='130' font-size='14'>VAT/GST basics</text>\
    </g>\
  </g>\
</svg>",
    className: "",
  },
  {
    title: "SDKs",
    description: "Node.js and Python clients to integrate in minutes.",
    image:
      "data:image/svg+xml;utf8,\
<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>\
  <rect width='100%' height='100%' fill='%23fff'/>\
  <g transform='translate(40,40)'>\
    <rect x='0' y='0' width='720' height='520' rx='14' fill='%230b0b0b' stroke='%230b0b0b'/>\
    <g font-family='monospace' fill='%23e5e5e5'>\
      <text x='40' y='80'>pip install metrixx</text>\
      <text x='40' y='120'>npm i metrixx</text>\
      <text x='40' y='160'>import metrixx from "metrixx"</text>\
    </g>\
  </g>\
</svg>",
    className: "",
  },
];

const FeatureCard = ({
  title,
  description,
  image,
  className,
}: {
  title: string;
  description: string;
  image: string;
  className?: string;
}) => {
  const isWide = className?.includes("lg:col-span-2");

  if (isWide) {
    return (
      <div
        className={`bg-card rounded-[24px] p-6 shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 group ${
          className ?? ""
        }`}
      >
        <div className="md:grid md:grid-cols-2 md:gap-8 items-center h-full">
          <div className="max-md:mb-6">
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-card rounded-[24px] p-6 shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 group ${
        className ?? ""
      }`}
    >
      <div className="flex flex-col justify-between h-full">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="relative mt-6 aspect-[16/10] overflow-hidden rounded-xl border">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      </div>
    </div>
  );
};

const BentoGridFeatures = () => {
  return (
    <section id="feature2" className="py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl lg:text-5xl">
            Everything you need to monetize usage
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <FeatureCard
              key={i}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              className={feature.className}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BentoGridFeatures;
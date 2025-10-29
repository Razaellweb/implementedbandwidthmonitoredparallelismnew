import Image from 'next/image';

const testimonialsData = [
  {
    quote: "Integrating metrixx took days, not weeks. Our AI usage is priced fairly and billed automatically.",
    author: {
      name: "Amy Chase",
      role: "Product Manager, Retool",
      avatar: "https://i.pravatar.cc/96?img=12",
    },
  },
  {
    quote: "Entitlements with Redis cache brought feature-gating down to sub-50ms. Exactly what we needed.",
    author: {
      name: "Victoria Smith",
      role: "Head of Design, Perplexity",
      avatar: "https://i.pravatar.cc/96?img=32",
    },
  },
  {
    quote: "Stripe reconciliation used to be tedious. Now plan changes and proration just work.",
    author: {
      name: "Kevin Yam",
      role: "Engineering Lead, Watershed",
      avatar: "https://i.pravatar.cc/96?img=22",
    },
  },
  {
    quote: "We were live with usage-based billing in under a week. The SDKs are solid.",
    author: {
      name: "Kundo Marta",
      role: "CEO, Monzo",
      avatar: "https://i.pravatar.cc/96?img=45",
    },
  },
  {
    quote: "The dashboards feel like Vercel: clean and fast. Our team finally trusts the numbers.",
    author: {
      name: "Jonas Kotara",
      role: "Founder, Arc",
      avatar: "https://i.pravatar.cc/96?img=7",
    },
  },
  {
    quote: "Multi-currency billing plus VAT basics got us into the EU market without heavy lifting.",
    author: {
      name: "Sarah Johnson",
      role: "CTO, Ramp",
      avatar: "https://i.pravatar.cc/96?img=14",
    },
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="bg-background py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl">
            Trusted by product builders
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-muted-foreground">
            Designed for SaaS and AI teams who need accurate, real-time usage and predictable billing.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col rounded-[24px] border bg-card p-6 text-card-foreground shadow-sm transition-shadow hover:shadow-lg"
            >
              <blockquote className="flex-1 text-base">“{testimonial.quote}”</blockquote>
              <footer className="mt-6 flex items-center gap-4">
                <Image
                  src={testimonial.author.avatar}
                  alt={`Avatar of ${testimonial.author.name}`}
                  width={48}
                  height={48}
                  className="size-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold">{testimonial.author.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.author.role}</div>
                </div>
              </footer>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
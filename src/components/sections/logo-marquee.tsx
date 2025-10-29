import Image from "next/image";

const logos = [
  {
    href: "https://stripe.com",
    src: "https://api.iconify.design/mdi:stripe.svg?color=%23000",
    alt: "Stripe",
    width: 120,
    height: 28,
  },
  {
    href: "https://vercel.com",
    src: "https://api.iconify.design/simple-icons:vercel.svg?color=%23000",
    alt: "Vercel",
    width: 120,
    height: 28,
  },
  {
    href: "https://redis.io",
    src: "https://api.iconify.design/simple-icons:redis.svg?color=%23000",
    alt: "Redis",
    width: 120,
    height: 28,
  },
  {
    href: "https://nextjs.org",
    src: "https://api.iconify.design/simple-icons:nextdotjs.svg?color=%23000",
    alt: "Next.js",
    width: 120,
    height: 28,
  },
  {
    href: "https://kafka.apache.org",
    src: "https://api.iconify.design/simple-icons:apachekafka.svg?color=%23000",
    alt: "Kafka",
    width: 120,
    height: 28,
  },
  {
    href: "https://postgresql.org",
    src: "https://api.iconify.design/simple-icons:postgresql.svg?color=%23000",
    alt: "PostgreSQL",
    width: 120,
    height: 28,
  },
];

const LogoMarquee = () => {
  return (
    <section className="bg-sand-100 overflow-hidden py-12 md:py-20 lg:py-24">
      <div className="container text-center">
        <h2 className="text-xl font-semibold tracking-tight text-balance lg:text-3xl">
          Built for modern SaaS, AI, and API platforms
          <br />
          <span className="text-muted-foreground">with integrations you already use</span>
        </h2>
      </div>
      <div className="relative mt-10">
        <div className="flex w-full">
          <div className="animate-marquee flex shrink-0 items-center gap-12">
            {logos.map((logo) => (
              <a key={logo.alt} href={logo.href} className="p-6">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain opacity-90 transition-opacity hover:opacity-70"
                />
              </a>
            ))}
          </div>
          <div className="animate-marquee flex shrink-0 items-center gap-12" aria-hidden="true">
            {logos.map((logo) => (
              <a key={`${logo.alt}-duplicate`} href={logo.href} className="p-6">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="object-contain opacity-90 transition-opacity hover:opacity-70"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
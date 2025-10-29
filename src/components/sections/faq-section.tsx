"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqData = [
  {
    question: "What is metrixx?",
    answer:
      "metrixx is a modern usage-based billing and entitlement management platform. It provides real-time metering, dynamic pricing, Stripe billing, and developer SDKs.",
  },
  {
    question: "How fast are entitlement checks?",
    answer:
      "Entitlement checks are cache-backed and typically respond in under 50ms.",
  },
  {
    question: "Do you support Stripe?",
    answer:
      "Yes. We integrate with Stripe for subscriptions, usage add-ons, plan migration with proration, and failed payment handling.",
  },
  {
    question: "Which SDKs are available?",
    answer:
      "Node.js and Python to start. More languages to follow based on demand.",
  },
  {
    question: "How do you handle idempotency?",
    answer:
      "Every metering event accepts an idempotency key. Replays are safely ignored while counters remain consistent.",
  },
];

const FaqSection = () => {
  return (
    <section className="py-16 md:py-28 lg:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="mt-12 w-full">
            {faqData.map((faq, index) => (
              <AccordionItem value={`item-${index + 1}`} key={index}>
                <AccordionTrigger className="py-6 text-left text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
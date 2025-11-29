import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What does 'sovereign, non-custodial' mean for my assets?",
    answer: "A non-custodial wallet means you, and only you, possess the cryptographic keys to your digital assets. Centi architecture ensures we never have access to or control over your funds, granting you absolute sovereignty and the highest level of security available. This is the cornerstone of our user empowerment philosophy."
  },
  {
    question: "How does Centi guarantee compliance with Swiss financial law?",
    answer: "Centi is a proud member of the VQF (Financial Services Standards Association), a self-regulatory organization officially recognized by FINMA, the Swiss Financial Market Supervisory Authority. We rigorously adhere to all Swiss anti-money laundering (AML) and counter-terrorist financing (CTF) regulations, ensuring our platform operates at the apex of legal and ethical compliance."
  },
  {
    question: "What are the most powerful applications for your white-label solutions?",
    answer: "Our white-label solutions are engineered for maximum versatility. Enterprises leverage them to deploy sophisticated branded loyalty programs with tokenized rewards, issue programmable digital vouchers for complex promotional campaigns, launch exclusive NFT collections to cultivate community, and even construct their own specialized payment applications for niche markets. The strategic possibilities are immense."
  },
  {
    question: "How seamless is the conversion between digital and traditional currencies?",
    answer: "Our platform features highly efficient, low-friction on- and off-ramps. You can effortlessly convert digital currencies and stablecoins back into major fiat currencies (like CHF, EUR, USD) and securely transfer them to your designated bank accounts, often faster and cheaper than traditional methods."
  },
  {
    question: "What level of support can our enterprise expect?",
    answer: "Our enterprise clients receive a dedicated, named strategic account manager, access to our 24/7/365 technical support for any critical issues, and proactive strategic guidance to ensure they maximize the platform's potential and achieve their core business objectives."
  },
  {
    question: "How does Centi's infrastructure handle scalability and high-volume transactions?",
    answer: "Our infrastructure is built on a highly-available, distributed ledger technology designed for massive scale. We have stress-tested the system to handle thousands of transactions per second, ensuring reliability and performance for our enterprise clients, even during peak demand."
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground">
            Clear, concise answers to your most critical questions about the CentiVerse ecosystem.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-base text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
        </div>
      </div>
    </section>
  );
}

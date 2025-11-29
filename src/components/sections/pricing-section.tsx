import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingTiers = [
  {
    title: "Personal Wallet",
    price: "Free",
    period: "for savvy individuals",
    features: [
      "Sovereign non-custodial wallet",
      "Instant, global peer-to-peer payments",
      "Seamless cash-to-digital conversion",
      "Advanced stablecoin and digital asset management",
      "Biometric security features"
    ],
    cta: "Download the Wallet App",
    isFeatured: false,
  },
  {
    title: "Business & Enterprise",
    price: "Custom",
    period: "for ambitious organizations",
    features: [
      "All features from the Personal plan",
      "Global merchant payment processing APIs",
      "Ultra low-cost cross-border payments",
      "Full white-label infrastructure access",
      "Dedicated 24/7 technical and strategic support",
      "Volume-based fee structuring"
    ],
    cta: "Contact Enterprise Sales",
    isFeatured: true,
  },
  {
    title: "Developer & Partner",
    price: "API Access",
    period: "for technology pioneers",
    features: [
      "Comprehensive access to all Centi APIs",
      "Fully isolated, feature-rich sandbox environment",
      "Extensive, detailed developer documentation",
      "Direct line to our core developer community",
      "Co-marketing and partnership opportunities"
    ],
    cta: "Request API Credentials",
    isFeatured: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Radically Fair & Transparent Pricing</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Select the plan that aligns with your mission. Powerful, straightforward, and engineered for growth, with absolutely no hidden fees.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {pricingTiers.map((tier) => (
            <Card key={tier.title} className={tier.isFeatured ? "border-primary shadow-2xl scale-105" : ""}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{tier.title}</CardTitle>
                <CardDescription className="text-4xl font-bold text-foreground">{tier.price}</CardDescription>
                <p className="text-sm text-muted-foreground">{tier.period}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-accent-foreground fill-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.isFeatured ? "default" : "outline"}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

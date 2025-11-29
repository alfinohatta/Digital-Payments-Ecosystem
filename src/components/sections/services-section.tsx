import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Users, Globe, Building, Wallet } from "lucide-react";

const services = [
  {
    icon: <Wallet className="h-10 w-10 text-primary" />,
    title: "Sovereign Digital Cash Wallet",
    description: "Our state-of-the-art non-custodial wallet grants users absolute sovereignty over their digital assets. Instantly convert cash to digital currency, manage a diverse portfolio of stablecoins, and transact with unparalleled, military-grade security.",
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: "Global Merchant Processing",
    description: "Empower your business to accept digital payments from a truly global customer base. Our robust, highly secure, and infinitely scalable solutions are engineered to cater to enterprises of all sizes, from startups to multinational corporations.",
  },
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: "Frictionless Global Payments",
    description: "Harness the power of advanced blockchain technology to execute international transactions that are exceptionally fast, remarkably low-cost, and unfailingly reliable, completely bypassing the complexities and delays of legacy banking systems.",
  },
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: "Enterprise White-Label Solutions",
    description: "Rapidly launch your own branded digital vouchers, sophisticated loyalty programs, or exclusive NFT collections with our fully customizable, plug-and-play white-label infrastructure. Go to market faster and with more power.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Our Suite of Core Services</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A comprehensive and integrated suite of financial instruments, meticulously designed to empower both individuals and businesses in the rapidly evolving digital economy.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                    {service.icon}
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

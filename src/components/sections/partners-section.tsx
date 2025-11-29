const partners = [
  { name: "Fintech Suisse", description: "Switzerland's premier fintech accelerator and national innovation hub, fostering deep industry collaboration." },
  { name: "Block Ventures", description: "A leading-edge venture capital firm with a strategic focus on investing in foundational blockchain technologies." },
  { name: "Digital Trust AG", description: "Globally recognized experts in institutional-grade digital asset custody, security, and compliance protocols." },
  { name: "SecurePay Inc.", description: "A dominant global leader in secure, high-volume online payment processing and fraud prevention technologies." },
  { name: "Global Ledger Alliance", description: "Key providers of enterprise-grade distributed ledger technology and core blockchain infrastructure." },
  { name: "Crypto Bank International", description: "A fully regulated, pioneering crypto bank offering comprehensive digital financial services for institutions." },
];

export function PartnersSection() {
  return (
    <section id="partners" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Our Strategic Alliance Partners</h2>
          <p className="text-lg text-muted-foreground">
            We are proud to forge powerful collaborations with a network of industry titans to redefine the boundaries of financial technology.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner) => (
            <div key={partner.name} className="flex justify-center group">
              <div className="h-[120px] w-[150px] bg-muted rounded-lg flex flex-col items-center justify-center p-4 text-center transition-shadow hover:shadow-md">
                <span className="font-semibold text-sm text-foreground">{partner.name}</span>
                <span className="text-xs text-muted-foreground mt-2">{partner.description}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

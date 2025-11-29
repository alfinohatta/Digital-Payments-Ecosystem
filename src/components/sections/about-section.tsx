
import { CheckCircle } from 'lucide-react';

const features = [
  "Pioneering Swiss Regulation & Unwavering FINMA Compliance",
  "Absolute User Sovereignty with Advanced Non-Custodial Wallets",
  "Infinitely Scalable, Enterprise-Grade Global Payment Infrastructure",
  "Seamless & Instantaneous Integration Between Fiat and Digital Assets"
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Engineering the Global Standard for Value Exchange</h2>
            <p className="text-lg text-muted-foreground">
              Centi was born from a vision to redefine the very fabric of finance. We are a Swiss-regulated fintech powerhouse, meticulously constructing an enterprise-grade ecosystem that harmonizes the reliability of traditional finance with the boundless potential of blockchain. Our core mission is to democratize digital payments, making them universally accessible, impenetrably secure, and profoundly efficient for every person and every business.
            </p>
            <p className="text-lg text-muted-foreground">
              Operating under the strict supervision of VQF and rigorously adhering to FINMA's stringent anti-money laundering standards, we have built a fortress of compliance and security. This foundation empowers our users to innovate, transact, and manage their digital assets with an unprecedented level of control and unwavering confidence, knowing they are protected by world-class regulatory oversight.
            </p>
            <ul className="space-y-3">
              {features.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent-foreground fill-accent" />
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative w-full h-96 md:h-[500px] rounded-lg overflow-hidden shadow-xl bg-muted flex items-center justify-center">
            <p className="text-muted-foreground p-8 text-center">An ultra-photorealistic 3D rendering of a multi-layered, semi-translucent data monolith, crafted from a material resembling synthetic quartz. As it slowly rotates, internal laser-etched data pathways refract and scatter a complex array of light, projecting holographic representations of encrypted financial ledgers onto the surrounding space. The scene's lighting is meticulously designed to simulate a museum-quality installation, with soft, volumetric spotlights that cast caustics and physically-accurate soft shadows, creating a tangible sense of depth, precision, and institutional-grade security.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

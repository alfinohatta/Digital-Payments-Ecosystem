
import { Card, CardContent } from "@/components/ui/card";

const collections = [
  {
    title: "Dynamic Digital Vouchers & Gift Cards",
    description: "Design, mint, and deploy highly customizable, branded digital vouchers for targeted promotional campaigns, corporate gifting, or streamlined customer refunds. Boost sales, track engagement in real-time, and acquire new customers with a flexible, secure, and API-driven solution.",
  },
  {
    title: "Next-Generation Tokenized Loyalty Programs",
    description: "Completely revolutionize customer retention and brand affinity by launching cutting-edge loyalty programs. Utilize the power of tokenized rewards to create a dynamic, tradable, and value-driven ecosystem that fosters a true sense of community and shared ownership.",
  },
  {
    title: "Curated Digital Collectibles (NFTs)",
    description: "Forge a deeper connection with your community and build lasting brand equity with unique, verifiable digital collectibles (NFTs). From exclusive digital art and event tickets to interactive memorabilia, create scarce, valuable assets that resonate profoundly with your audience and unlock new revenue streams.",
  },
];

export function CollectionsSection() {
  return (
    <section id="collections" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Deploy Your Bespoke Digital Asset Collections</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Unlock unprecedented customer engagement models with our enterprise-grade, market-ready, white-label infrastructure. We provide the robust, secure, and scalable foundation; you bring the creative vision.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((item, index) => (
            <Card key={item.title} className="overflow-hidden group">
              <div className="relative h-60 bg-muted flex items-center justify-center">
                 <p className="text-muted-foreground p-8 text-center">{
                    index === 0 ? "An ultra-photorealistic 3D render of a digital voucher, composed of a smart-material that mimics brushed titanium with polished, chamfered edges. Intricate, laser-etched micro-patterns catch a dynamic light source, revealing a subtle, iridescent sheen that ripples across its surface. The lighting simulates a professional product shot, with soft key and fill lights that emphasize the material's texture and weight." :
                    index === 1 ? "An ultra-photorealistic 3D animation of loyalty tokens. Each token possesses the tangible weight and feel of a precious metal, with a high-gloss, multi-layered enamel finish. They emit a soft, pulsating internal light source that creates volumetric light rays. The surface perfectly reflects a high-dynamic-range environment, showing subtle imperfections like microscopic scratches and fingerprints for an uncanny level of realism." :
                    "An ultra-photorealistic 3D digital collectible, a complex, algorithmically generated sculpture crafted from a material resembling black obsidian with veins of molten gold. Its surface has a deep, liquid-like polish that distorts reflections in a physically accurate manner. It features fine, glowing inlays that cast intricate, volumetric light shafts and caustics into the surrounding atmosphere, creating a sense of immense value and rarity."
                 }</p>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

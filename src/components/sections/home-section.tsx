
import { Button } from '@/components/ui/button';

export function HomeSection() {
  return (
    <section id="home" className="relative w-full h-screen min-h-[700px] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-background z-0"></div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="flex flex-col items-start text-left space-y-6">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
                  The Operating System for the New Digital Economy.
                </h1>
                <p className="max-w-[600px] text-lg md:text-xl text-muted-foreground">
                  CentiVerse is your gateway to a new era of finance. We provide a secure, Swiss-regulated ecosystem for digital assets, enabling instant global transactions and powerful, market-ready white-label solutions for visionary businesses.
                </p>
                <div className="flex gap-4">
                <Button size="lg" asChild>
                    <a href="#about">Explore Our Ecosystem</a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                    <a href="#contact">Engage with Sales</a>
                </Button>
                </div>
            </div>
            <div className="relative w-full h-96 md:h-[500px] bg-muted flex items-center justify-center rounded-lg">
              <p className="text-muted-foreground p-8 text-center">A breathtakingly hyper-realistic, real-time 3D rendering of an immense, cavernous data vault. The vault's architecture is a fusion of organic, crystalline structures and precision-machined monolithic slabs, composed of a proprietary, nano-laminated smart material that has the appearance of polished black marble infused with liquid-metal circuitry. This material exhibits physically accurate subsurface scattering, where the internal circuitry emits a soft, pulsating cyan light that appears to flow and breathe beneath the surface. The lighting is driven by a path-traced global illumination engine, simulating a central, suspended singularity of pure energy that casts volumetric light shafts and god rays. These rays interact with a physically-based atmospheric simulation, revealing microscopic, floating data particles that glint and refract light with chromatic aberration. The scene is rendered with an extreme depth of field, creating a tangible, almost holographic, sense of a vast, living, and impenetrably secure financial core.</p>
            </div>
        </div>
      </div>
    </section>
  );
}

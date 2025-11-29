
import { Button } from '@/components/ui/button';

const values = [
  { title: "Radical Innovation", description: "We are not just participants in the financial revolution; we are its architects. We relentlessly pursue groundbreaking solutions that redefine what's possible." },
  { title: "Unyielding Integrity", description: "In the world of finance, trust is the ultimate currency. We operate with radical transparency and are bound by the highest ethical and regulatory standards." },
  { title: "Extreme Ownership", description: "We empower our team to take bold initiatives, assume full accountability for their actions, and consistently deliver excellence on our commitments." },
  { title: "Collaborative Genius", description: "We believe the most brilliant solutions emerge from the collision of diverse perspectives. Our culture fosters open collaboration and mutual respect." },
];

export function CareersSection() {
  return (
    <section id="careers" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center md:text-left mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Architect the New Financial World With Us</h2>
          <p className="text-lg text-muted-foreground mt-4 max-w-3xl mx-auto md:mx-0">
            We are a collective of visionary innovators, deep thinkers, and master builders, united by a singular mission: to construct a more open, equitable, and accessible financial universe. If this resonates with your ambition, we invite you to join our quest.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              {values.map((value) => (
                <div key={value.title}>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground mt-2">{value.description}</p>
                </div>
              ))}
              <Button size="lg" className="mt-4">Explore Open Roles</Button>
            </div>
            <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl bg-muted flex items-center justify-center">
              <p className="text-muted-foreground p-8 text-center">An ultra-photorealistic 3D holographic interface depicting a globally distributed team. Each member is represented by a stunningly lifelike avatar, interacting with a complex, floating financial model composed of translucent, self-illuminated data cubes. The lighting model accurately simulates global illumination, casting soft, diffuse shadows from the holographic elements onto the participants. Subtle atmospheric effects, like motes of dust catching the light and faint heat distortion from the data cubes, create a palpable sense of a shared, tangible, and futuristic virtual workspace.</p>
            </div>
        </div>
      </div>
    </section>
  );
}

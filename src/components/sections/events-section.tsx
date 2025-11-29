import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";

const events = [
  {
    title: "Executive Deep Dive: Asset Tokenization & The Future of Corporate Finance",
    date: "October 28, 2024",
    time: "3:00 PM CET",
    location: "Exclusive Online Webinar",
    description: "Join our CEO, Bernhard Müller, alongside global finance leaders for a strategic, in-depth discussion on asset tokenization and its transformative potential for corporate treasuries and investment strategies.",
  },
  {
    title: "CentiVerse Showcase at the Global Fintech Summit Zurich",
    date: "November 15-17, 2024",
    time: "9:00 AM - 5:00 PM Daily",
    location: "Zurich Convention Center, Switzerland",
    description: "Meet the core Centi team at the most prestigious fintech summit in Europe. Visit our interactive booth (#A12) for exclusive live demonstrations of our groundbreaking white-label solutions and API capabilities.",
  },
  {
    title: "Advanced Developer Workshop: Building Resilient dApps on Centi",
    date: "December 05, 2024",
    time: "6:00 PM CET",
    location: "Fully Interactive Virtual Lab",
    description: "A hands-on, intensive technical workshop for experienced developers. Dive deep into our architecture, explore advanced API endpoints, and learn to build next-generation decentralized applications with the CentiVerse stack.",
  },
];

export function EventsSection() {
  return (
    <section id="events" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Exclusive Upcoming Engagements</h2>
          <p className="text-lg text-muted-foreground">
            Connect with our leadership, learn from our top engineers, and witness the future of finance unfold.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col">
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" /> <span>{event.date}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" /> <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" /> <span>{event.location}</span>
                </div>
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">Secure Your Invitation</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

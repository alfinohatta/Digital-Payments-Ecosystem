import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Let's Co-Create the Future of Finance</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Whether you are exploring enterprise-grade solutions, have a media inquiry, or wish to understand our vision for a decentralized future, our dedicated team is eager to engage with you.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
                <h3 className="text-2xl font-semibold">Direct Contact Channels</h3>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary" />
                        <a href="mailto:hello@centiverse.com" className="hover:text-primary transition-colors">hello@centiverse.com</a>
                    </div>
                    <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary" />
                        <span>+41 44 123 45 67 (Enterprise Sales)</span>
                    </div>
                    <div className="flex items-start gap-4">
                        <MapPin className="h-6 w-6 text-primary mt-1" />
                        <span>CentiVerse Headquarters,<br />Bahnhofstrasse 100, 8001 Zurich,<br />Switzerland</span>
                    </div>
                </div>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Initiate a Conversation</CardTitle>
                    <CardDescription>Please provide some details, and a dedicated team member will respond promptly.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input placeholder="First Name" aria-label="First Name" />
                            <Input placeholder="Last Name" aria-label="Last Name" />
                        </div>
                        <Input type="email" placeholder="Corporate Email Address" aria-label="Email Address" />
                        <Input placeholder="Inquiry Subject" aria-label="Subject" />
                        <Textarea placeholder="Please describe your inquiry in detail..." rows={5} aria-label="Your message" />
                        <Button type="submit" className="w-full">Submit Securely</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}

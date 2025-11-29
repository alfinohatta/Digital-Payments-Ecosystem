import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Centi's white-label solution was the critical infrastructure that allowed us to launch a highly successful loyalty program in record time. The platform's security and the sovereignty of their non-custodial wallets give us and our customers complete peace of mind. It's truly a game-changer.",
    name: "Elena Petrova",
    title: "Founder & CEO, Innovate Retail Dynamics",
    avatar: "EP",
  },
  {
    quote: "As a global commodity exporter, the sheer efficiency and cost-effectiveness of Centi's cross-border payment system is revolutionary. We've slashed our average transaction times from days to seconds and cut costs by over 60%. It is now an indispensable tool for our international operations.",
    name: "Marcus Chen",
    title: "Chief Financial Officer, Global Trade Co.",
    avatar: "MC",
  },
  {
    quote: "The developer support and the meticulously documented API from Centi are unparalleled in the industry. We were able to seamlessly integrate their advanced payment processing into our core application, and their dedicated engineering support team was an invaluable partner at every stage.",
    name: "Aisha Khan",
    title: "Principal Engineer, TechStart Solutions",
    avatar: "AK",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Trusted by Visionary Industry Leaders</h2>
          <p className="text-lg text-muted-foreground">
            Hear directly from the pioneering businesses and individuals who are building the future of finance with Centi.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                       <p className="text-lg italic mb-6">"{testimonial.quote}"</p>
                       <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarFallback>{testimonial.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                       </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}

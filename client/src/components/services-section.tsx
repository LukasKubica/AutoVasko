import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { services, getFeaturedServices } from "@/data/services";

// Helper function to get icon component by name
export const getIconComponent = (iconName: string) => {
  const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Wrench;
  return IconComponent;
};

export default function ServicesSection() {
  const featuredServices = getFeaturedServices();
  const mainServices = [
    {
      title: "DIAGNOSTIKA",
      description: "Využíváme nejmodernější autodiagnostiku. Stačí jen pár minut, servisní specialisté díky ní přesně zjistí, co trápí vaše auto a najdou to nejlepší řešení.",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      icon: "Search"
    },
    {
      title: "AUTOSERVIS", 
      description: "Výměna oleje, filtrů, servis brzd a náprav jsou nevyhnutné, aby vám auto spolehlivě sloužilo. Používáme ty nejkvalitnější díly a na ničem nešetříme.",
      image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      icon: "Wrench"
    },
    {
      title: "PNEUSERVIS",
      description: "Správné obuti auta je základním předpokladem pro bezpečnou jízdu. Využijte pneuservis, kterému můžete plně důvěřovat – včetně správného uskladnění.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      icon: "Circle"
    }
  ];

  return (
    <section id="sluzby" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            NAŠE SLUŽBY
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Využijte některou z následujících nabídek a zaměření našeho autoservisu
          </p>
        </div>

        {/* Main Service Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {mainServices.map((service, index) => {
            const IconComponent = getIconComponent(service.icon);
            return (
              <Card key={index} className="service-card hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                <CardContent className="p-8">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover rounded-lg mb-6"
                  />
                  <div className="text-center mb-4">
                    <IconComponent className="w-8 h-8 text-primary mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-4">{service.title}</h3>
                  </div>
                  <p className="text-gray-600 text-center leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Detailed Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => {
            const IconComponent = getIconComponent(service.icon);
            return (
              <Link key={service.id} href={`/sluzby/${service.id}`}>
                <Card className={`service-card cursor-pointer hover:shadow-lg transition-all duration-300 h-full ${
                  service.featured ? 'border-2 border-accent shadow-md' : 'border shadow-sm'
                }`}>
                  <CardContent className="p-6 text-center h-full flex flex-col">
                    {service.featured && (
                      <Badge className="bg-accent text-accent-foreground mb-3 self-center">
                        <Star className="w-3 h-3 mr-1" />
                        Doporučeno
                      </Badge>
                    )}
                    <IconComponent className={`w-8 h-8 mx-auto mb-3 ${
                      service.featured ? 'text-accent' : 'text-primary'
                    }`} />
                    <h4 className="font-semibold text-gray-800 mb-2">{service.title}</h4>
                    <p className={`text-sm flex-1 ${
                      service.featured ? 'text-accent font-medium' : 'text-gray-600'
                    }`}>
                      {service.description}
                    </p>
                    {service.price && (
                      <div className="mt-2 text-xs font-medium text-accent">
                        {service.price}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <Link href="/#kontakt">
              Rezervovat termín
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

import { useParams, Link } from "wouter";
import { ArrowLeft, Clock, Euro, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { getServiceById } from "@/data/services";
import { getIconComponent } from "@/components/services-section";

export default function ServiceDetail() {
  const params = useParams();
  const serviceId = params.serviceId;
  const service = serviceId ? getServiceById(serviceId) : undefined;

  if (!service) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-20">
          <Card className="max-w-md mx-auto">
            <CardContent className="pt-6 text-center">
              <h1 className="text-2xl font-bold mb-4">Služba nebyla nalezena</h1>
              <p className="text-muted-foreground mb-6">
                Požadovaná služba neexistuje nebo byla odstraněna.
              </p>
              <Link href="/">
                <Button>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Zpět na hlavní stránku
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  const IconComponent = getIconComponent(service.icon);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary/80 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link href="/">
              <Button variant="outline" size="sm" className="mb-6 text-white border-white hover:bg-white hover:text-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Zpět na hlavní stránku
              </Button>
            </Link>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-white/20 rounded-lg">
                <IconComponent className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{service.title}</h1>
                <p className="text-xl text-white/90">{service.description}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 items-center">
              {service.featured && (
                <Badge className="bg-accent text-accent-foreground">
                  <Star className="w-3 h-3 mr-1" />
                  Doporučená služba
                </Badge>
              )}
              {service.price && (
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  <Euro className="w-3 h-3 mr-1" />
                  {service.price}
                </Badge>
              )}
              {service.duration && (
                <Badge variant="secondary" className="bg-white/20 text-white border-0">
                  <Clock className="w-3 h-3 mr-1" />
                  {service.duration}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Description */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-primary" />
                      Popis služby
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.details.fullDescription}
                    </p>
                  </CardContent>
                </Card>

                {/* Features */}
                <Card>
                  <CardHeader>
                    <CardTitle>Co zahrnuje</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.details.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* Process */}
                <Card>
                  <CardHeader>
                    <CardTitle>Postup práce</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {service.details.process.map((step, index) => (
                        <div key={index} className="flex gap-4">
                          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                            {index + 1}
                          </div>
                          <div className="flex-1">
                            <p>{step}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Service Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Informace o službě</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="font-semibold mb-1">Kategorie</div>
                      <Badge variant="outline">{service.category}</Badge>
                    </div>
                    
                    {service.duration && (
                      <>
                        <Separator />
                        <div>
                          <div className="font-semibold mb-1">Doba trvání</div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            {service.duration}
                          </div>
                        </div>
                      </>
                    )}
                    
                    {service.price && (
                      <>
                        <Separator />
                        <div>
                          <div className="font-semibold mb-1">Cena</div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Euro className="w-4 h-4" />
                            {service.price}
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                {/* Benefits */}
                <Card>
                  <CardHeader>
                    <CardTitle>Výhody služby</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.details.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {/* CTA */}
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="pt-6">
                    <h3 className="font-bold text-lg mb-2">Potřebujete tuto službu?</h3>
                    <p className="text-primary-foreground/90 mb-4 text-sm">
                      Kontaktujte nás pro rezervaci termínu nebo získání více informací.
                    </p>
                    <div className="space-y-2">
                      <Button asChild variant="secondary" className="w-full">
                        <a href="tel:+420123456789">
                          <span>Zavolat: +420 123 456 789</span>
                        </a>
                      </Button>
                      <Button asChild variant="outline" className="w-full border-white text-white hover:bg-white hover:text-primary">
                        <Link href="/#kontakt">
                          Rezervovat termín
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

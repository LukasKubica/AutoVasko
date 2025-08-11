import { useState } from "react";
import { MapPin, Phone, Mail, Clock, AlertTriangle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    carBrand: '',
    carModel: '',
    serviceType: '',
    message: '',
    privacy: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Formulář byl odeslán!",
        description: "Budeme vás brzy kontaktovat.",
      });
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        carBrand: '',
        carModel: '',
        serviceType: '',
        message: '',
        privacy: false
      });
    } catch (error) {
      toast({
        title: "Chyba při odesílání",
        description: "Zkuste to prosím znovu nebo nás kontaktujte telefonicky.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="kontakt" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            KONTAKT
          </h2>
          <p className="text-lg text-gray-600">
            Neváhejte nás kontaktovat pro rezervaci termínu nebo dotazy
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Kontaktní údaje</h3>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="text-primary text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Adresa</h4>
                  <p className="text-gray-600">
                    Jednostranná 1<br />
                    198 00 Praha 14
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-primary text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Telefon</h4>
                  <a href="tel:+420777030387" className="text-gray-600 hover:text-primary transition-colors">
                    +420 777 030 387
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="text-primary text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Email</h4>
                  <a href="mailto:info@autoservis-vasko.cz" className="text-gray-600 hover:text-primary transition-colors">
                    info@autoservis-vasko.cz
                  </a>
                  <p className="text-sm text-gray-500 mt-1">
                    Web: <a href="http://www.autoservis-vasko.cz" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">autoservis-vasko.cz</a>
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <Clock className="text-primary text-xl mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-gray-800 mb-1">Otevírací doba</h4>
                  <div className="text-gray-600 space-y-1">
                    <p>Po-Pá: 7:00 - 17:00</p>
                    <p>So: 8:00 - 12:00</p>
                    <p>Ne: Zavřeno</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <Card className="mt-8 bg-accent/10 border-accent/20">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                  <AlertTriangle className="text-accent mr-2" />
                  Nouzový kontakt
                </h4>
                <p className="text-gray-700 text-sm">
                  Pro urgentní případy mimo otevírací dobu volejte:{" "}
                  <a href="tel:+420777030387" className="font-semibold hover:text-primary transition-colors">
                    +420 777 030 387
                  </a>
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Rezervace termínu</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Jméno *</Label>
                      <Input
                        id="firstName"
                        required
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Příjmení *</Label>
                      <Input
                        id="lastName"
                        required
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Telefon *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="carBrand">Značka vozidla</Label>
                      <Input
                        id="carBrand"
                        value={formData.carBrand}
                        onChange={(e) => handleInputChange('carBrand', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="carModel">Model vozidla</Label>
                      <Input
                        id="carModel"
                        value={formData.carModel}
                        onChange={(e) => handleInputChange('carModel', e.target.value)}
                        className="mt-2"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="serviceType">Typ služby</Label>
                    <Select value={formData.serviceType} onValueChange={(value) => handleInputChange('serviceType', value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Vyberte službu" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="diagnostika">Diagnostika</SelectItem>
                        <SelectItem value="olej">Výměna oleje</SelectItem>
                        <SelectItem value="brzdy">Servis brzd</SelectItem>
                        <SelectItem value="pneu">Pneuservis</SelectItem>
                        <SelectItem value="geometrie">Geometrie</SelectItem>
                        <SelectItem value="ostatni">Ostatní</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="message">Zpráva</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Popište požadovanou službu nebo problém s vozidlem..."
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      className="mt-2"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="privacy"
                      required
                      checked={formData.privacy}
                      onCheckedChange={(checked) => handleInputChange('privacy', checked as boolean)}
                    />
                    <Label htmlFor="privacy" className="text-sm">
                      Souhlasím se zpracováním osobních údajů *
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Odesílání...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Odeslat požadavek
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

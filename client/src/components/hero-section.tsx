import { Calendar, Star, Award, Shield, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  const handleBookingClick = () => {
    // Smooth scroll to contact section
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="domov" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&h=1333')] bg-cover bg-center opacity-25"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badges */}
            <div className="flex justify-center lg:justify-start gap-3 mb-8">
              <Badge className="bg-accent/20 text-accent border-accent/30 backdrop-blur-sm">
                <Star className="w-3 h-3 mr-1 fill-current" />
                4.9/5 Google
              </Badge>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 backdrop-blur-sm">
                <Award className="w-3 h-3 mr-1" />
                20+ let zkušeností
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 backdrop-blur-sm">
                <Shield className="w-3 h-3 mr-1" />
                Certifikované
              </Badge>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-none">
              <span className="block text-white">Jsme připraveni</span>
              <span className="block bg-gradient-to-r from-accent to-yellow-400 bg-clip-text text-transparent">
                pomoci
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl lg:text-2xl text-gray-300 mb-8 max-w-2xl">
              Profesionální autoservis, který vašemu vozu poskytne tu nejlepší péči
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold py-4 px-8 text-lg shadow-2xl hover:shadow-accent/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                onClick={handleBookingClick}
              >
                <Calendar className="w-5 h-5 mr-2" />
                Rezervujte si termín
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-accent/50 text-accent hover:bg-accent hover:text-white font-semibold py-4 px-8 text-lg backdrop-blur-sm transition-all duration-300 bg-white/10"
                onClick={() => document.getElementById('sluzby')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Settings className="w-5 h-5 mr-2 transition-colors duration-300" />
                Naše služby
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">158+</div>
                <div className="text-sm text-gray-400">Spokojených zákazníků</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">20+</div>
                <div className="text-sm text-gray-400">Let zkušeností</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">24/7</div>
                <div className="text-sm text-gray-400">Pohotovost</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative lg:block hidden">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-3xl blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Moderní autoservis"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover border border-white/10"
              />
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground px-6 py-3 rounded-2xl shadow-xl">
                <div className="text-sm font-semibold">Geometrie 3D od</div>
                <div className="text-xl font-bold">990 Kč</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

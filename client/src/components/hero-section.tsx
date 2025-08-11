import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const handleBookingClick = () => {
    // Smooth scroll to contact section
    const contactSection = document.getElementById('kontakt');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="domov" className="relative hero-bg text-white py-20 lg:py-32 overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white/20 rounded-full" />
        <div className="absolute top-40 right-20 w-20 h-20 border border-white/20 rounded-full" />
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border border-white/20 rounded-full" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
          Jsme připraveni pomoci
        </h1>
        <p className="text-xl lg:text-2xl mb-8 max-w-3xl mx-auto font-medium">
          Hledáte autoservis, ze kterého budete mít radost?
        </p>
        <p className="text-lg mb-10 max-w-4xl mx-auto opacity-90 leading-relaxed">
          Jste na správném místě, čekáme jen na Vás s výměnou olejů, filtrů, brzd a kompletním pneuservisem. 
          Pokud chcete zažít prvotřídní servis pro vaše auto, rezervujte si termín níže.
        </p>
        <Button 
          size="lg"
          className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold py-6 px-8 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
          onClick={handleBookingClick}
        >
          <Calendar className="w-5 h-5 mr-2" />
          Rezervujte si termín
        </Button>
      </div>
    </section>
  );
}

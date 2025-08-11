import { CheckCircle, Award, Users, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <div className="order-2 lg:order-1 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1632823471565-1ecdf2ec5be4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt="Moderní autoservis s profesionálním vybavením"
                className="w-full h-[500px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              
              {/* Quality badge */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-gray-800">ISO 9001</span>
                </div>
              </div>
              
              {/* Stats overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">158+</div>
                    <div className="text-xs text-gray-600">Spokojených zákazníků</div>
                  </div>
                  <div className="bg-white/95 backdrop-blur-sm rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-accent">20+</div>
                    <div className="text-xs text-gray-600">Let zkušeností</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2">
            <div className="mb-6">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                AUTOSERVIS
                <span className="block text-primary">VAŠKO</span>
              </h2>
              <div className="w-20 h-1 bg-accent rounded-full"></div>
            </div>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Autoservis, do kterého se budete rádi vracet
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-700 leading-relaxed">
                  Spojujeme služby té nejvyšší kvality s příjemným prostředím a profesionálním přístupem
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-700 leading-relaxed">
                  <strong className="text-primary">Nejmodernější diagnostika</strong> odhalí vše, co trápí vaše auto
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <p className="text-gray-700 leading-relaxed">
                  Kompletní péče od výměny olejů až po složité opravy motorů
                </p>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border-0 shadow-md bg-gradient-to-br from-primary/5 to-primary/10">
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="font-semibold text-gray-800 text-sm">Profesionální tým</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md bg-gradient-to-br from-accent/5 to-accent/10">
                <CardContent className="p-4 text-center">
                  <Award className="w-8 h-8 text-accent mx-auto mb-2" />
                  <div className="font-semibold text-gray-800 text-sm">Certifikované postupy</div>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-md bg-gradient-to-br from-green-500/5 to-green-500/10">
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 text-green-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-800 text-sm">Rychlé termíny</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

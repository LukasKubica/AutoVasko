import { Badge } from "@/components/ui/badge";

export default function OwnerSection() {
  return (
    <section id="o-nas" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            POZNEJTE NAŠEHO MAJITELE
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Uvědomujeme si, že pro úspěšnou spolupráci je klíčová důvěra a jsme hrdí, 
            že vám můžeme představit našeho majitele a hlavního mechanika
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-50 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="text-center lg:text-left order-2 lg:order-1">
                <img
                  src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"
                  alt="Vaško - majitel autoservisu"
                  className="w-64 h-64 rounded-full mx-auto lg:mx-0 object-cover shadow-lg mb-6"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">VAŠKO</h3>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Vaško je náš hlavní mechanik a majitel servisu. S více než 20 lety zkušeností v automobilovém průmyslu 
                  se specializuje na diagnostiku a opravy všech typů vozidel. Kromě toho, že se rád "vrta" v autech, 
                  tak se nebojí ani chopit volant do rukou.
                </p>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  Jeho přístup k práci je založen na preciznosti, spolehlivosti a především na spokojenosti zákazníků. 
                  Věří, že každé auto si zaslouží tu nejlepší péči a právě proto neustále investuje do nejmodernějších 
                  technologií a školení.
                </p>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  Ve volném čase se Vaško věnuje svým koníčkům a rád sdílí své zkušenosti s ostatními automobilovými nadšenci.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary text-primary-foreground">
                    20+ let zkušeností
                  </Badge>
                  <Badge className="bg-accent text-accent-foreground">
                    Certifikované školení
                  </Badge>
                  <Badge className="bg-green-500 text-white">
                    Spokojenost zákazníků
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

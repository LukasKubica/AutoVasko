export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
              alt="Profesionální mechanik pracující na motoru"
              className="rounded-xl shadow-lg w-full h-auto object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
              AUTOSERVIS VAŠKO
            </h2>
            <p className="text-lg text-gray-600 mb-6 font-medium">
              Autoservis, do kterého se budete rádi vracet...
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Jsme vám k dispozici při řešení starostlivosti a servisu o vaše auto. Spojujeme služby té nejvyšší kvality 
              s příjemným prostředím a ochotným personálem připraveným splnit všechny vaše požadavky.
            </p>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Rovněž jako vy, aj my jsme přesvědčeni, že vaše auto si zaslouží tu <strong className="text-primary">nejlepší starostlivost</strong>. 
              Poskytujeme autoservis na prémiové úrovni – výměnu oleje, filtrů, brzd aj náprav. Spolehnout se můžete 
              aj na naši <strong className="text-primary">nejmodernější autodiagnostiku</strong>, díky které odhalíme všechno, co trápí vaše auto 
              a navrhneme to nejvhodnější řešení.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Nabízíme aj pneuservis spolu s uskladněním pneumatik, přičemž naší absolutní prioritou je skvěle odvedená práce 
              a vaše spokojenost. Důkazem, že nejde pouze o prázdné sliby jsou recenze našich skutečných zákazníků.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

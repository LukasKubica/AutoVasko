import { Link } from "wouter";
import { Car, Facebook, Instagram } from "lucide-react";
import { FaGoogle } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-4">
              <Car className="text-primary text-2xl mr-3" />
              <span className="text-xl font-bold">Autoservis Vaško</span>
            </div>
            <p className="text-gray-300 mb-4">
              Váš spolehlivý partner pro kompletní péči o automobily. 
              Profesionální servis s více než 20 lety zkušeností.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://maps.app.goo.gl/Tnv6MdQXt9GoVAtz9" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-colors">
                <FaGoogle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Rychlé odkazy</h4>
            <ul className="space-y-2">
              <li><a href="#domov" className="text-gray-300 hover:text-primary transition-colors">Domů</a></li>
              <li><a href="#sluzby" className="text-gray-300 hover:text-primary transition-colors">Služby</a></li>
              <li><a href="#o-nas" className="text-gray-300 hover:text-primary transition-colors">O nás</a></li>
              <li><a href="#recenze" className="text-gray-300 hover:text-primary transition-colors">Recenze</a></li>
              <li><a href="#kontakt" className="text-gray-300 hover:text-primary transition-colors">Kontakt</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hlavní služby</h4>
            <ul className="space-y-2">
              <li><Link href="/sluzby/diagnostika-elektro"><a className="text-gray-300 hover:text-primary transition-colors">Diagnostika</a></Link></li>
              <li><Link href="/sluzby/vymeny-olej"><a className="text-gray-300 hover:text-primary transition-colors">Výměna olejů</a></Link></li>
              <li><Link href="/sluzby/pneuservis-detail"><a className="text-gray-300 hover:text-primary transition-colors">Pneuservis</a></Link></li>
              <li><Link href="/sluzby/geometrie"><a className="text-gray-300 hover:text-primary transition-colors">Geometrie 3D</a></Link></li>
              <li><Link href="/sluzby/stk-kontrola"><a className="text-gray-300 hover:text-primary transition-colors">STK příprava</a></Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <span className="mr-2">📍</span>
                Průmyslová 123, Praha 5
              </p>
              <p className="flex items-center">
                <span className="mr-2">📞</span>
                <a href="tel:+420123456789" className="hover:text-primary transition-colors">
                  +420 123 456 789
                </a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">✉️</span>
                <a href="mailto:info@autoservis-vasko.cz" className="hover:text-primary transition-colors">
                  info@autoservis-vasko.cz
                </a>
              </p>
              <p className="flex items-center">
                <span className="mr-2">🕐</span>
                Po-Pá: 7:00-17:00
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 Autoservis Vaško. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  );
}

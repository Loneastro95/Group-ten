import { Instagram, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="col-span-1 lg:col-span-1">
            <span className="text-2xl font-bold tracking-tighter text-white">
              GROUP<span className="text-emerald-500">TEN</span>
            </span>
            <p className="mt-4 text-slate-400 leading-relaxed">
              Kimberley's premier real estate agency, connecting people with their dream properties across the Northern Cape and Free State.
            </p>
            <div className="mt-6 flex space-x-4">
              <a href="https://instagram.com/GroupTenSA" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-800 rounded-lg hover:bg-emerald-600 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="mailto:info@grouptensa.co.za" className="p-2 bg-slate-800 rounded-lg hover:bg-emerald-600 transition-colors">
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Service Areas</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Kimberley</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Ritchie</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Barkly West</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Boshof</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Warrenton</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Bloemfontein</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Home</a></li>
              <li><a href="#properties" className="hover:text-emerald-500 transition-colors">Properties</a></li>
              <li><a href="#team" className="hover:text-emerald-500 transition-colors">Meet the Team</a></li>
              <li><a href="#contact" className="hover:text-emerald-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                <span>Unit 9, SMME Village, Cnr Hulana & Tyala Street, Kimberley</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                <span>053 215 0077</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-emerald-500 shrink-0" />
                <span>info@grouptensa.co.za</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Group Ten Properties. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Design by Group Ten Properties</p>
        </div>
      </div>
    </footer>
  );
}

import { Building2, Home, MapPin, CheckCircle2, MessageSquare, Phone } from "lucide-react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Properties from "./components/Properties";
import Team from "./components/Team";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

const areas = [
  "Kimberley", "Ritchie", "Barkly West", "Boshof", "Warrenton", "Bloemfontein"
];

const stats = [
  { label: "Properties Sold", value: "500+" },
  { label: "Happy Clients", value: "1,200+" },
  { label: "Years Experience", value: "10+" },
  { label: "Expert Agents", value: "6" },
];

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      
      <main>
        <Hero />

        {/* Stats Section */}
        <section className="py-12 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl font-bold text-emerald-600">{stat.value}</p>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Properties />

        {/* Service Areas Section */}
        <section id="areas" className="py-24 bg-slate-50 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                  Serving the Heartland of South Africa
                </h2>
                <p className="text-lg text-slate-500 mb-8">
                  We have a deep understanding of the local markets in the Northern Cape and Free State, providing expert guidance across multiple regions.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {areas.map((area) => (
                    <div key={area} className="flex items-center p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                      <MapPin className="w-5 h-5 text-emerald-600 mr-3" />
                      <span className="font-semibold text-slate-700">{area}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-12 lg:mt-0 relative">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl">
                  <img 
                    src="https://picsum.photos/seed/kimberley/800/800" 
                    alt="Kimberley Landscape" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-emerald-600 text-white p-8 rounded-3xl shadow-xl max-w-xs">
                  <p className="text-lg font-bold mb-2">Local Expertise</p>
                  <p className="text-sm opacity-90">Our agents live and work in these communities, giving you the inside track on the best opportunities.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Why Group Ten Properties?
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500">
                We combine professional excellence with personal service to deliver outstanding results.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                  <Home className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Residential Sales</h3>
                <p className="text-slate-500 leading-relaxed">From first-time homes to luxury estates, we help you navigate the residential market with ease.</p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Commercial Property</h3>
                <p className="text-slate-500 leading-relaxed">Strategic advice and sales for retail, office, and industrial spaces across our service areas.</p>
              </div>

              <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Trust & Integrity</h3>
                <p className="text-slate-500 leading-relaxed">Our reputation is built on transparency, honesty, and putting our clients' interests first.</p>
              </div>
            </div>
          </div>
        </section>

        <Team />
        
        <ContactForm />

        {/* CTA Section */}
        <section className="py-20 bg-emerald-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-8">
              Ready to find your next property?
            </h2>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a 
                href="https://wa.me/27532150077" 
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-emerald-600 font-bold rounded-2xl hover:bg-slate-50 transition-all transform hover:-translate-y-1"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                WhatsApp Us
              </a>
              <a 
                href="tel:0532150077" 
                className="inline-flex items-center justify-center px-8 py-4 bg-emerald-700 text-white font-bold rounded-2xl hover:bg-emerald-800 transition-all transform hover:-translate-y-1"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Office
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}


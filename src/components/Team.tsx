import { motion } from "motion/react";
import { Phone, Mail, MessageSquare } from "lucide-react";

const agents = [
  {
    name: "Bongani Mazwi",
    role: "Principal Property Practitioner",
    phone: "053 215 0077",
    email: "bongani@grouptensa.co.za",
    image: "https://picsum.photos/seed/bongani/400/400"
  },
  {
    name: "Emmanuel Phillies",
    role: "Senior Property Consultant",
    phone: "053 215 0077",
    email: "emmanuel@grouptensa.co.za",
    image: "https://picsum.photos/seed/emmanuel/400/400"
  },
  {
    name: "Mpho Motseki",
    role: "Property Specialist",
    phone: "053 215 0077",
    email: "mpho@grouptensa.co.za",
    image: "https://picsum.photos/seed/mpho/400/400"
  },
  {
    name: "Khuli Mtonxa",
    role: "Property Consultant",
    phone: "053 215 0077",
    email: "khuli@grouptensa.co.za",
    image: "https://picsum.photos/seed/khuli/400/400"
  },
  {
    name: "Sarah Nkonka",
    role: "Residential Specialist",
    phone: "053 215 0077",
    email: "sarah@grouptensa.co.za",
    image: "https://picsum.photos/seed/sarah/400/400"
  },
  {
    name: "Kutlwano Galeboe",
    role: "Property Consultant",
    phone: "053 215 0077",
    email: "kutlwano@grouptensa.co.za",
    image: "https://picsum.photos/seed/kutlwano/400/400"
  }
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Meet Our Professional Team
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-500">
            Dedicated experts committed to finding your perfect property.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] mb-6">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex space-x-4">
                    <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-emerald-600 transition-colors">
                      <Phone className="w-5 h-5" />
                    </a>
                    <a href={`mailto:${agent.email}`} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-emerald-600 transition-colors">
                      <Mail className="w-5 h-5" />
                    </a>
                    <a href={`https://wa.me/27${agent.phone.replace(/[^0-9]/g, '').substring(1)}`} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-emerald-600 transition-colors">
                      <MessageSquare className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{agent.name}</h3>
              <p className="text-emerald-600 font-medium mb-4">{agent.role}</p>
              <div className="space-y-2">
                <a href={`tel:${agent.phone.replace(/\s/g, '')}`} className="flex items-center text-sm text-slate-500 hover:text-emerald-600">
                  <Phone className="w-4 h-4 mr-2" />
                  {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="flex items-center text-sm text-slate-500 hover:text-emerald-600">
                  <Mail className="w-4 h-4 mr-2" />
                  {agent.email}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

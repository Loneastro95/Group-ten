import { useForm } from "react-hook-form";
import { motion } from "motion/react";
import { MapPin, Phone, Mail,  Send, Globe } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
  interest: string;
};

export default function ContactForm() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log(data);
    alert("Thank you for your message! We will get back to you soon.");
  };

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-8">
              Get in Touch
            </h2>
            <p className="text-lg text-slate-500 mb-12">
              Whether you're looking to buy, sell, or just have a question about the market, our team is here to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">Office Address</h3>
                  <p className="text-slate-500">Unit 9, SMME Village, Cnr Hulana & Tyala Street, Kimberley, South Africa</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">Phone Number</h3>
                  <p className="text-slate-500">053 215 0077</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">Email Address</h3>
                  <p className="text-slate-500">info@grouptensa.co.za</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 p-3 bg-emerald-100 rounded-2xl text-emerald-600">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-bold text-slate-900">Website</h3>
                  <p className="text-slate-500">grouptensa.co.za <span className="text-xs bg-slate-200 px-2 py-0.5 rounded ml-2">Currently Offline</span></p>
                </div>
              </div>
            </div>

            {/* <div className="mt-12 flex space-x-6">
              <a href="https://instagram.com/GroupTenSA" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-600 transition-colors">
                <Instagram className="w-8 h-8" />
              </a>
            </div> */}

            {/* Google Maps Integration */}
            <div className="mt-12 rounded-3xl overflow-hidden h-64 shadow-lg border border-slate-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3483.5621456789!2d24.735!3d-28.745!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e9b1b!2sSMME%20Village%2C%20Kimberley!5e0!3m2!1sen!2sza!4v1708890000000!5m2!1sen!2sza"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-12 lg:mt-0 bg-white p-8 sm:p-12 rounded-3xl shadow-xl shadow-slate-200 border border-slate-100"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                <input
                  {...register("name", { required: true })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="John Doe"
                />
                {errors.name && <span className="text-xs text-red-500 mt-1">This field is required</span>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                  <input
                    {...register("email", { required: true, pattern: /^\S+@\S+$/i })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                  <input
                    {...register("phone", { required: true })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                    placeholder="053 215 0077"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">I am interested in</label>
                <select
                  {...register("interest")}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="buying">Buying Property</option>
                  <option value="selling">Selling Property</option>
                  <option value="commercial">Commercial Property</option>
                  <option value="viewing">Booking a Viewing</option>
                  <option value="other">General Inquiry</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Your Message</label>
                <textarea
                  {...register("message", { required: true })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  placeholder="Tell us more about what you're looking for..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all transform hover:-translate-y-1"
              >
                Send Message
                <Send className="ml-2 w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

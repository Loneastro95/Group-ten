import { motion } from "motion/react";
import { ArrowRight, MapPin, Building2, Home } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative pt-20 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left"
          >
            <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              <span className="block">Your Trusted Partner in</span>
              <span className="block text-emerald-600">South African Real Estate</span>
            </h1>
            <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl">
              Specializing in residential and commercial property sales across Kimberley, Ritchie, Barkly West, Boshof, Warrenton, and Bloemfontein.
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4">
              <motion.button 
                whileHover={{ scale: 1.02, translateY: -4 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-2xl text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-colors"
              >
                View Properties
                <ArrowRight className="ml-2 w-5 h-5" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.02, translateY: -4 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-base font-medium rounded-2xl text-slate-700 bg-white hover:bg-slate-50 transition-colors"
              >
                Contact an Agent
              </motion.button>
            </div>
            
            <div className="mt-10 flex items-center space-x-6 text-slate-400">
              <div className="flex items-center">
                <Home className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Residential</span>
              </div>
              <div className="flex items-center">
                <Building2 className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Commercial</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="text-sm font-medium">Multi-Region</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center"
          >
            <div className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden">
              <img
                className="w-full h-[500px] object-cover"
                src="https://propertycentral.co.za/property/images/Northern%20Cape/property_WBX_122148_2530176.jpg"
                alt="Modern property"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl border border-white/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Featured Listing</p>
                    <h3 className="text-lg font-bold text-slate-900">Modern Family Home</h3>
                    <p className="text-sm text-slate-500">Kimberley, Northern Cape</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-emerald-600">R 2,450,000</p>
                    <button className="text-xs font-semibold text-slate-600 hover:text-emerald-600 underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

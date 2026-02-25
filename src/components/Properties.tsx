import { motion, AnimatePresence } from "motion/react";
import { MapPin, BedDouble, Bath, Square, ArrowUpRight, Filter, X } from "lucide-react";
import { useState, useMemo } from "react";

const properties = [
  {
    id: 1,
    title: "Modern Family Home",
    location: "Hadison Park, Kimberley",
    price: "R 2,450,000",
    beds: 4,
    baths: 2,
    size: "280m²",
    image: "https://picsum.photos/seed/prop1/800/600",
    type: "Residential"
  },
  {
    id: 2,
    title: "Luxury Estate Villa",
    location: "Hillcrest, Kimberley",
    price: "R 4,800,000",
    beds: 5,
    baths: 4,
    size: "450m²",
    image: "https://picsum.photos/seed/prop2/800/600",
    type: "Residential"
  },
  {
    id: 3,
    title: "Prime Commercial Office",
    location: "CBD, Kimberley",
    price: "R 3,200,000",
    beds: 0,
    baths: 2,
    size: "180m²",
    image: "https://picsum.photos/seed/prop3/800/600",
    type: "Commercial"
  },
  {
    id: 4,
    title: "Cozy Suburban Cottage",
    location: "Royldene, Kimberley",
    price: "R 1,650,000",
    beds: 3,
    baths: 2,
    size: "150m²",
    image: "https://picsum.photos/seed/prop4/800/600",
    type: "Residential"
  },
  {
    id: 5,
    title: "Modern Apartment Suite",
    location: "Bloemfontein, Free State",
    price: "R 1,200,000",
    beds: 2,
    baths: 1,
    size: "85m²",
    image: "https://picsum.photos/seed/prop5/800/600",
    type: "Residential"
  },
  {
    id: 6,
    title: "Industrial Warehouse",
    location: "Ashburnham, Kimberley",
    price: "R 5,500,000",
    beds: 0,
    baths: 4,
    size: "1200m²",
    image: "https://picsum.photos/seed/prop6/800/600",
    type: "Commercial"
  }
];

export default function Properties() {
  const [typeFilter, setTypeFilter] = useState<string>("All");
  const [bedsFilter, setBedsFilter] = useState<number | "All">("All");

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesType = typeFilter === "All" || property.type === typeFilter;
      const matchesBeds = bedsFilter === "All" || property.beds === bedsFilter;
      return matchesType && matchesBeds;
    });
  }, [typeFilter, bedsFilter]);

  const clearFilters = () => {
    setTypeFilter("All");
    setBedsFilter("All");
  };

  return (
    <section id="properties" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Featured Properties
            </h2>
            <p className="mt-4 text-xl text-slate-500">
              Explore our hand-picked selection of premium residential and commercial properties.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <button className="inline-flex items-center text-emerald-600 font-bold hover:text-emerald-700 transition-colors">
              View All Listings
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-12 p-6 bg-slate-50 rounded-3xl border border-slate-100">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center text-slate-900 font-bold mr-2">
                <Filter className="w-5 h-5 mr-2 text-emerald-600" />
                Filter By:
              </div>
              
              {/* Type Filter */}
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                {["All", "Residential", "Commercial"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      typeFilter === type
                        ? "bg-emerald-600 text-white shadow-md"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              {/* Beds Filter */}
              <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
                <span className="px-3 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider self-center">Beds:</span>
                {["All", 2, 3, 4, 5].map((beds) => (
                  <button
                    key={beds}
                    onClick={() => setBedsFilter(beds as number | "All")}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      bedsFilter === beds
                        ? "bg-emerald-600 text-white shadow-md"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {beds === "All" ? "Any" : `${beds}+`}
                  </button>
                ))}
              </div>
            </div>

            {(typeFilter !== "All" || bedsFilter !== "All") && (
              <button
                onClick={clearFilters}
                className="flex items-center text-sm font-bold text-slate-500 hover:text-red-500 transition-colors"
              >
                <X className="w-4 h-4 mr-1" />
                Clear Filters
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          <AnimatePresence mode="popLayout">
            {filteredProperties.length > 0 ? (
              filteredProperties.map((property) => (
                <motion.div
                  key={property.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-bold text-slate-900 shadow-sm uppercase tracking-wider">
                        {property.type}
                      </span>
                    </div>
                    <div className="absolute bottom-4 right-4">
                      <div className="px-4 py-2 bg-emerald-600 rounded-xl text-white font-bold shadow-lg">
                        {property.price}
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                        {property.title}
                      </h3>
                    </div>
                    
                    <div className="flex items-center text-slate-500 text-sm mb-6">
                      <MapPin className="w-4 h-4 mr-1 text-emerald-500" />
                      {property.location}
                    </div>

                    <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-50 mb-6">
                      {property.beds > 0 && (
                        <div className="flex items-center text-slate-600">
                          <BedDouble className="w-4 h-4 mr-2 text-slate-400" />
                          <span className="text-sm font-medium">{property.beds} Beds</span>
                        </div>
                      )}
                      {property.baths > 0 && (
                        <div className="flex items-center text-slate-600">
                          <Bath className="w-4 h-4 mr-2 text-slate-400" />
                          <span className="text-sm font-medium">{property.baths} Baths</span>
                        </div>
                      )}
                      <div className="flex items-center text-slate-600">
                        <Square className="w-4 h-4 mr-2 text-slate-400" />
                        <span className="text-sm font-medium">{property.size}</span>
                      </div>
                    </div>

                    <button className="w-full py-3 bg-slate-50 text-slate-900 font-bold rounded-xl hover:bg-emerald-600 hover:text-white transition-all">
                      View Details
                    </button>
                  </div>
                </motion.div>
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full flex flex-col items-center justify-center py-20 text-slate-400"
              >
                <div className="p-6 bg-slate-50 rounded-full mb-4">
                  <Filter className="w-12 h-12 opacity-20" />
                </div>
                <p className="text-lg font-medium">No properties match your criteria.</p>
                <button 
                  onClick={clearFilters}
                  className="mt-4 text-emerald-600 font-bold hover:underline"
                >
                  Reset all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

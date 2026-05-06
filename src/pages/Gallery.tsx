import { motion } from 'motion/react';

const images = [
  { id: 1, src: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=2668&auto=format&fit=crop", title: "Automated Sorting", category: "Processing" },
  { id: 2, src: "https://images.unsplash.com/photo-1616400619175-5beda3a17896?q=80&w=2574&auto=format&fit=crop", title: "Silo Storage", category: "Facilities" },
  { id: 3, src: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop", title: "Fresh Produce Sourcing", category: "Supply" },
  { id: 4, src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=2689&auto=format&fit=crop", title: "Flour Maturation", category: "Processing" },
  { id: 5, src: "https://images.unsplash.com/photo-1585002046830-22eb8da0bf48?q=80&w=2675&auto=format&fit=crop", title: "Packaging Line", category: "Packaging" },
  { id: 6, src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2672&auto=format&fit=crop", title: "Quality Check", category: "Quality Assurance" },
];

export default function Gallery() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      <section className="bg-primary-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Gallery</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">A glimpse into our world-class food processing facilities and operations.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3] shadow-md bg-gray-200"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="text-accent-500 font-semibold text-sm mb-1 block">{img.category}</span>
                  <h3 className="text-white font-heading font-bold text-xl">{img.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

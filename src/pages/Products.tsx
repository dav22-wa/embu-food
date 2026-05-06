import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Filter, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = ["All", "Flour Products", "Packaged Foods", "Processed Goods", "Bulk Supply Items"];

const products = [
  { id: 1, name: "Premium Maize Flour", category: "Flour Products", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=2689&auto=format&fit=crop", desc: "Super fine grade maize flour, perfect for traditional Ugali. Fortified with vitamins." },
  { id: 2, name: "Fortified Wheat Flour", category: "Flour Products", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2672&auto=format&fit=crop", desc: "High-quality wheat flour ideal for baking and chapati making. Rich in nutrients." },
  { id: 3, name: "Processed Beans", category: "Packaged Foods", img: "https://images.unsplash.com/photo-1551024506-0cb4a1692223?q=80&w=2574&auto=format&fit=crop", desc: "Clean, sorted, and naturally processed dried beans ready for cooking." },
  { id: 4, name: "Whole Grain sorghum", category: "Bulk Supply Items", img: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=2668&auto=format&fit=crop", desc: "Premium sorghum grains selected for brewing and consumption. Available in bulk." },
  { id: 5, name: "Milled Rice", category: "Processed Goods", img: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=2668&auto=format&fit=crop", desc: "Long-grain processed white rice. Cleaned and packaged under strict hygiene." },
  { id: 6, name: "Animal Feed Grade Grains", category: "Bulk Supply Items", img: "https://images.unsplash.com/photo-1585002047326-eaeb846f4eb2?q=80&w=2675&auto=format&fit=crop", desc: "Nutrient-rich grain mixture tailored for livestock feed production." }
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-primary-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Products</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Explore our diverse range of high-quality food products and bulk supplies.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
          <div className="flex items-center gap-2 text-gray-700 font-medium whitespace-nowrap">
            <Filter className="w-5 h-5 text-accent-500" />
            <span>Filter by:</span>
          </div>
          <div className="no-scrollbar flex overflow-x-auto pb-2 w-full md:w-auto md:pb-0 gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-primary-900 text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2">{product.category}</span>
                  <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-6 flex-grow">{product.desc}</p>
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="w-full py-3 border-2 border-primary-900 text-primary-900 font-semibold rounded-lg hover:bg-primary-900 hover:text-white transition-colors"
                  >
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white rounded-2xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto">
                <img src={selectedProduct.img} alt={selectedProduct.name} className="w-full h-full object-cover" />
              </div>
              <div className="w-full md:w-1/2 p-8 relative flex flex-col">
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2 mt-4">{selectedProduct.category}</span>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">{selectedProduct.name}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                  {selectedProduct.desc} 
                  <br/><br/>
                  Our products are manufactured under strict KEBS standards ensuring top-tier nutritional value and long shelf life. Please contact us for bulk supply inquiries and detailed spec sheets.
                </p>
                <Link 
                  to="/contact" 
                  className="w-full py-4 bg-accent-500 text-primary-900 font-bold rounded-lg hover:bg-accent-400 transition-colors flex items-center justify-center gap-2 mt-auto"
                >
                  Request a Quote <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

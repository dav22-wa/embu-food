import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, Package, Truck, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center pt-20">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1585002047326-eaeb846f4eb2?q=80&w=2675&auto=format&fit=crop")' }}
        >
          <div className="absolute inset-0 bg-primary-900/70 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/40 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-extrabold tracking-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Quality Food Products <br className="hidden md:block"/>
            <span className="text-accent-500">You Can Trust</span>
          </motion.h1>
          
          <motion.p 
            className="mt-4 text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-10 font-light"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Embu Food Industries – Delivering excellence in food manufacturing and processing across Kenya and beyond.
          </motion.p>
          
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/products"
              className="px-8 py-4 bg-accent-500 text-primary-900 font-bold rounded-full hover:bg-accent-400 transition-colors flex items-center justify-center gap-2"
            >
              View Products
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/contact"
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-primary-900 transition-colors flex items-center justify-center"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-6">
                Nourishing the Nation with <span className="text-accent-500">Uncompromised Quality</span>
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Established with a vision to provide wholesome, nutritious, and high-quality food products, Embu Food Industries has grown into a leading manufacturer in Kenya. 
              </p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                Our state-of-the-art facilities ensure that every grain, every package, and every shipment meets the highest international standards of food safety and quality assurance.
              </p>
              <Link to="/about" className="text-primary-600 font-semibold flex items-center gap-2 hover:text-accent-600 transition-colors">
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1616400619175-5beda3a17896?q=80&w=2574&auto=format&fit=crop" 
                  alt="Food production facility"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-xl hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-accent-500 rounded-full flex items-center justify-center text-primary-900 font-bold text-2xl">
                    10+
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-gray-900">Years Experience</h4>
                    <p className="text-sm text-gray-500">In Food Manufacturing</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">Why Choose Embu Foods</h2>
            <p className="text-gray-600 text-lg">We are committed to excellence in every step of our production process.</p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { icon: ShieldCheck, title: "Quality Assurance", desc: "Rigorous testing and quality control at every stage." },
              { icon: CheckCircle, title: "Certified Production", desc: "KEBS certified facilities meeting international standards." },
              { icon: Truck, title: "Trusted Distribution", desc: "Reliable nationwide delivery network." },
              { icon: Package, title: "Affordable Pricing", desc: "Premium quality products at competitive wholesale prices." }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100"
                variants={fadeIn}
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-6 text-primary-600">
                  <feature.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-heading font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary-900 mb-4">Featured Products</h2>
              <p className="text-gray-600 text-lg">Discover our range of premium quality food products designed for both individual consumers and bulk buyers.</p>
            </div>
            <Link to="/products" className="mt-6 md:mt-0 px-6 py-3 bg-primary-50 text-primary-900 font-semibold rounded-full hover:bg-primary-100 transition-colors whitespace-nowrap">
              View All Catalog
            </Link>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { name: "Premium Maize Flour", category: "Flour Products", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=2689&auto=format&fit=crop" },
              { name: "Fortified Wheat Flour", category: "Flour Products", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2672&auto=format&fit=crop" },
              { name: "Processed Grains", category: "Bulk Supply", img: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=2668&auto=format&fit=crop" }
            ].map((product, i) => (
              <motion.div key={i} className="group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 bg-white" variants={fadeIn}>
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent-600 mb-2 block">{product.category}</span>
                  <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">High-quality, nutritious {product.name.toLowerCase()} processed with state-of-the-art machinery.</p>
                  <Link to="/products" className="text-primary-600 font-medium group-hover:text-primary-800 flex items-center gap-1">
                    View Details <ArrowRight className="w-4 h-4 shadow-sm" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-primary-900 border-t-4 border-accent-500">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Ready to Partner With Us?</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">Whether you are looking for bulk supply, wholesale partnerships, or reliable distribution, we are here to serve you.</p>
          <Link 
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-accent-500 text-primary-900 font-bold rounded-full hover:bg-accent-400 transition-colors text-lg"
          >
            Contact for Orders
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}

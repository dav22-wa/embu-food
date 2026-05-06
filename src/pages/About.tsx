import { motion } from 'motion/react';
import { Target, Eye, Award } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function About() {
  return (
    <div className="pt-24 pb-16">
      {/* Page Header */}
      <section className="bg-primary-900 text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl font-heading font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            About Embu Food Industries
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-300 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            A legacy of quality, nutrition, and excellence in food manufacturing.
          </motion.p>
        </div>
      </section>

      {/* History & Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h2 className="text-3xl font-heading font-bold text-primary-900 mb-6">Our Story</h2>
              <div className="prose prose-lg text-gray-600">
                <p>
                  Founded in the heart of Embu, Kenya, Embu Food Industries began with a simple yet profound mission: to process and deliver high-quality, nutritious food products to every household in the region.
                </p>
                <p>
                  Over the years, we have grown from a small processing facility into a modern manufacturing powerhouse. We leverage state-of-the-art technology alongside deep-rooted agricultural knowledge to ensure our products meet the highest standards of safety and taste.
                </p>
                <p>
                  Today, we are proud to be a trusted name across Kenya, supplying distributors, wholesalers, and millions of families with everyday food staples they can rely on.
                </p>
              </div>
            </motion.div>
            <motion.div 
              className="grid grid-cols-2 gap-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2613&auto=format&fit=crop" alt="Agriculture" className="rounded-2xl w-full h-48 object-cover mt-8 shadow-lg" />
              <img src="https://images.unsplash.com/photo-1585002046830-22eb8da0bf48?q=80&w=2675&auto=format&fit=crop" alt="Factory" className="rounded-2xl w-full h-48 object-cover shadow-lg" />
              <img src="https://images.unsplash.com/photo-1586201375761-83865001e8ac?q=80&w=2668&auto=format&fit=crop" alt="Processing" className="rounded-2xl w-full h-48 object-cover col-span-2 shadow-lg" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-sm text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To sustainably process and manufacture premium quality food products that enhance the well-being and nutritional health of our consumers.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-sm text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.2 }}
            >
              <div className="w-16 h-16 bg-accent-50 rounded-full flex items-center justify-center mx-auto mb-6 text-accent-500">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600">
                To be the foremost food manufacturing company in East Africa, recognized for uncompromised quality, innovation, and food security.
              </p>
            </motion.div>
            
            <motion.div 
              className="bg-white p-8 rounded-2xl shadow-sm text-center"
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: 0.4 }}
            >
              <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">Core Values</h3>
              <ul className="text-gray-600 space-y-2">
                <li>Quality Excellence</li>
                <li>Integrity & Trust</li>
                <li>Sustainable Practices</li>
                <li>Customer Focus</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

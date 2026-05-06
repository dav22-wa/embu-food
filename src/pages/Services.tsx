import { motion } from 'motion/react';
import { Factory, PackageSearch, Truck, ShieldCheck, Tag } from 'lucide-react';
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

const services = [
  {
    icon: Factory,
    title: "Food Processing",
    desc: "State-of-the-art milling and processing for grains. We ensure maximum nutritional retention and purity through automated separation and grinding techniques."
  },
  {
    icon: PackageSearch,
    title: "Wholesale & Bulk Supply",
    desc: "Supplying massive quantities to distributors, institutions, and retailers across the country with consistent quality and reliable delivery schedules."
  },
  {
    icon: Tag,
    title: "Private Labeling",
    desc: "We offer comprehensive contract manufacturing and private labeling services for businesses looking to launch their own food brands using our premium production lines."
  },
  {
    icon: Truck,
    title: "Distribution Logistics",
    desc: "Efficient supply chain management ensuring products reach you fresh and on time. We manage fleets capable of handling large-scale national distribution."
  },
  {
    icon: ShieldCheck,
    title: "Quality Testing",
    desc: "In-house laboratory services for rigorous quality control, moisture testing, and safety assurance to meet KEBS and international standards."
  }
];

export default function Services() {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-primary-900 text-white py-16 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
          <p className="text-gray-300 max-w-2xl mx-auto">Comprehensive food manufacturing and supply chain solutions tailored for your business needs.</p>
        </div>
      </section>

      {/* Services List */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div 
          className="space-y-12 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              variants={fadeIn}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start hover:shadow-lg transition-shadow"
            >
              <div className="w-20 h-20 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600 shrink-0">
                <service.icon className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-heading font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg mb-6">{service.desc}</p>
                <Link to="/contact" className="text-primary-600 font-semibold hover:text-accent-600 transition-colors inline-flex items-center gap-1">
                  Inquire about this service &rarr;
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
      
      {/* CTA */}
      <section className="py-20 bg-accent-500 text-primary-900 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Need a Custom Manufacturing Solution?</h2>
          <p className="text-xl max-w-2xl mx-auto mb-8 text-primary-800">Our team of experts is ready to discuss your specific requirements and operational scale.</p>
          <Link to="/contact" className="px-8 py-4 bg-primary-900 text-white font-bold rounded-full hover:bg-primary-800 transition-colors">
            Get in Touch Today
          </Link>
        </div>
      </section>
    </div>
  );
}

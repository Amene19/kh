'use client';

import { motion } from 'framer-motion';

const BrandShowcase = () => {
  const brands = [
    { name: 'TechVision', logo: '🚀' },
    { name: 'EcoStyle', logo: '🌿' },
    { name: 'UrbanTrend', logo: '🏙️' },
    { name: 'FashionForward', logo: '👗' },
    { name: 'HealthPlus', logo: '💪' },
    { name: 'FoodieHub', logo: '🍽️' },
    { name: 'SportMax', logo: '⚽' },
    { name: 'BeautyBox', logo: '💄' },
    { name: 'GadgetWorld', logo: '📱' },
    { name: 'HomeDecor', logo: '🏠' }
  ];

  return (
    <section className="py-16 bg-gradient-to-r from-[#F72585]/5 via-[#7209B7]/5 to-[#3A0CA3]/5 dark:from-[#3A0CA3]/10 dark:via-[#560BAD]/10 dark:to-[#F72585]/10 overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-12">
        <motion.h2 
          className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Trusted by Leading E-commerce Brands
        </motion.h2>
        <motion.p 
          className="text-lg text-gray-600 dark:text-gray-300"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Join hundreds of successful businesses growing with Kreative Hub
        </motion.p>
      </div>

      {/* Infinite Scroll Animation */}
      <div className="relative">
        <div className="flex animate-scroll">
          {[...brands, ...brands].map((brand, index) => (
            <motion.div
              key={index}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 min-w-[200px] flex items-center justify-center space-x-3 border border-[#F72585]/10 dark:border-[#B5179E]/20">
                <span className="text-3xl">{brand.logo}</span>
                <span className="font-semibold text-gray-700 dark:text-gray-200">{brand.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default BrandShowcase;
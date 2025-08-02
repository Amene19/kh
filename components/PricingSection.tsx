'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { AnimatePresence } from 'framer-motion';

const PricingSection = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const t = useTranslations('pricing');

  const plans = [
    {
      key: 'starter',
      popular: false,
      gradient: 'from-[#3A0CA3] to-[#480CA8]'
    },
    {
      key: 'professional',
      popular: true,
      gradient: 'from-[#F72585] to-[#B5179E]'
    },
    {
      key: 'enterprise',
      popular: false,
      gradient: 'from-[#159F91] to-[#1BCCBA]'
    }
  ];

  const getPrice = (basePrice: string) => {
    const price = parseInt(basePrice.replace('$', '').replace('€', ''));
    return isAnnual ? `$${Math.round(price * 0.8)}` : basePrice;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  const priceVariants = {
    hidden: { 
      scale: 0.8,
      opacity: 0
    },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.4,
        delay: 0.3
      }
    }
  };

  const featureVariants = {
    hidden: { 
      opacity: 0,
      x: -20
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <section id="pricing" className="py-20 bg-white dark:bg-gray-900 overflow-hidden relative">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-10 right-20 w-24 h-24 bg-[#F72585]/5 rounded-full"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-10 left-20 w-20 h-20 bg-[#159F91]/5 rounded-full"
        animate={{
          y: [0, 30, 0],
          scale: [1, 0.8, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-16 h-16 bg-[#7209B7]/5 rounded-full"
        animate={{
          x: [0, -20, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            {t('title')}
          </motion.h2>
          <motion.p 
            className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {t('subtitle')}
          </motion.p>

          {/* Billing Toggle */}
          <motion.div 
            className="flex items-center justify-center space-x-4 mb-8"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <motion.span 
              className={`font-medium ${!isAnnual ? 'text-[#F72585] dark:text-[#B5179E]' : 'text-gray-500 dark:text-gray-400'}`}
              animate={{ 
                color: !isAnnual ? '#F72585' : '#6B7280',
                scale: !isAnnual ? 1.05 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {t('monthly')}
            </motion.span>
            <Switch 
              checked={isAnnual} 
              onCheckedChange={setIsAnnual}
              className="data-[state=checked]:bg-[#F72585]"
            />
            <motion.span 
              className={`font-medium ${isAnnual ? 'text-[#F72585] dark:text-[#B5179E]' : 'text-gray-500 dark:text-gray-400'}`}
              animate={{ 
                color: isAnnual ? '#F72585' : '#6B7280',
                scale: isAnnual ? 1.05 : 1
              }}
              transition={{ duration: 0.3 }}
            >
              {t('annual')}
            </motion.span>
            <AnimatePresence>
              {isAnnual && (
                <motion.span 
                  className="bg-[#159F91]/10 dark:bg-[#1BCCBA]/20 text-[#159F91] dark:text-[#1BCCBA] px-2 py-1 rounded-full text-sm font-medium"
                  initial={{ opacity: 0, scale: 0.8, x: -20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.8, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  Save 20%
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.key}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="relative group"
            >
              <AnimatePresence>
                {plan.popular && (
                  <motion.div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                    initial={{ opacity: 0, y: -20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div className="bg-gradient-to-r from-[#F72585] to-[#B5179E] text-white px-4 py-2 rounded-full text-sm font-medium flex items-center space-x-1 shadow-lg">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      >
                        <Star className="w-4 h-4" />
                      </motion.div>
                      <span>Most Popular</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Card className={`h-full border-2 ${plan.popular ? 'border-[#F72585]/20 dark:border-[#B5179E]/30 shadow-xl' : 'border-gray-200 dark:border-gray-700 shadow-lg'} hover:shadow-2xl transition-all duration-500 bg-white dark:bg-gray-800 relative overflow-hidden group`}>
                {plan.popular && (
                  <motion.div 
                    className="absolute top-0 right-0 w-32 h-32 -mr-16 -mt-16 bg-gradient-to-br from-[#F72585] to-[#B5179E] rounded-full opacity-10"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 180, 360]
                    }}
                    transition={{ 
                      duration: 8,
                      repeat: Infinity,
                      ease: "linear"
                    }}
                  />
                )}
                
                <CardHeader className="text-center pb-8 relative z-10">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CardTitle className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                      {t(`${plan.key}.name`)}
                    </CardTitle>
                  </motion.div>
                  
                  <motion.div 
                    className="mb-4"
                    variants={priceVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <motion.span 
                      className="text-4xl font-bold text-gray-800 dark:text-gray-100"
                      key={getPrice(t(`${plan.key}.price`))}
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {getPrice(t(`${plan.key}.price`))}
                    </motion.span>
                    <span className="text-gray-600 dark:text-gray-400 ml-2">
                      /{isAnnual ? 'year' : 'month'}
                    </span>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <CardDescription className="text-gray-600 dark:text-gray-400">
                      {t(`${plan.key}.description`)}
                    </CardDescription>
                  </motion.div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <motion.ul 
                    className="space-y-4 mb-8"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    {Array.from({ length: plan.key === 'enterprise' ? 6 : plan.key === 'professional' ? 5 : 4 }, (_, i) => (
                      <motion.li 
                        key={i} 
                        className="flex items-center space-x-3"
                        variants={featureVariants}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <motion.div
                          whileHover={{ 
                            scale: 1.2,
                            rotate: 360,
                            transition: { duration: 0.3 }
                          }}
                        >
                          <Check className="w-5 h-5 text-[#159F91] flex-shrink-0" />
                        </motion.div>
                        <span className="text-gray-700 dark:text-gray-300">
                          {t(`${plan.key}.features.${i}`)}
                        </span>
                      </motion.li>
                    ))}
                  </motion.ul>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      className={`w-full py-3 font-semibold ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-[#F72585] to-[#B5179E] hover:from-[#B5179E] hover:to-[#7209B7] text-white' 
                          : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200'
                      } transition-all duration-200`}
                    >
                      Get Started
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
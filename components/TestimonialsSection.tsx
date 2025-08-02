'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const TestimonialsSection = () => {
  const t = useTranslations('testimonials');

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, EcoStyle",
      image: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "Kreative Hub transformed our social media presence completely. Our engagement increased by 300% and sales by 150% in just 3 months!",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Founder, TechVision",
      image: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "The content quality and strategic approach from Kreative Hub is unmatched. They understand our brand better than we do!",
      rating: 5
    },
    {
      name: "Emma Rodriguez",
      role: "Marketing Director, FashionForward",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "Working with Kreative Hub has been a game-changer. Their creative campaigns helped us reach new audiences we never thought possible.",
      rating: 5
    },
    {
      name: "David Thompson",
      role: "Owner, UrbanTrend",
      image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "The ROI we've seen since partnering with Kreative Hub is incredible. Professional, creative, and results-driven - everything we needed.",
      rating: 5
    },
    {
      name: "Lisa Wang",
      role: "CMO, HealthPlus",
      image: "https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "Kreative Hub doesn't just create content, they create experiences. Our brand story has never been told so beautifully.",
      rating: 5
    },
    {
      name: "James Miller",
      role: "Director, GadgetWorld",
      image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      content: "The attention to detail and strategic thinking from the Kreative Hub team is exceptional. They're true partners in our growth.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-[#F72585]/5 via-[#7209B7]/5 to-[#3A0CA3]/5 dark:from-[#3A0CA3]/10 dark:via-[#560BAD]/10 dark:to-[#F72585]/10">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {t('title')}
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            {t('subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white dark:bg-gray-800 relative overflow-hidden">
                <div className="absolute top-4 right-4">
                  <Quote className="w-8 h-8 text-[#F72585] dark:text-[#B5179E]" />
                </div>
                
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {Array.from({ length: testimonial.rating }, (_, i) => (
                      <Star key={i} className="w-5 h-5 text-[#1EE3CF] fill-current" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  
                  <div className="flex items-center space-x-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">{testimonial.name}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
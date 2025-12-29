"use client";

import { Clock, Calendar, MessageSquare, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const features = [
  {
    icon: Clock,
    title: "Répond à vos clients en 10 secondes",
    description:
      "Ne laissez plus vos prospects en attente. Notre IA répond instantanément, 24h/24 et 7j/7.",
  },
  {
    icon: Calendar,
    title: "Qualifie et prend des rendez-vous",
    description:
      "Automatisez la qualification de vos leads et la prise de rendez-vous directement via WhatsApp.",
  },
  {
    icon: MessageSquare,
    title: "Gère des milliers de conversations",
    description:
      "Gérez plusieurs conversations simultanément sans jamais compromettre la qualité du service.",
  },
  {
    icon: TrendingUp,
    title: "Augmente vos conversions",
    description:
      "Transformez plus de prospects en clients grâce à des réponses instantanées et personnalisées.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Et si on vous disait que vous pouviez avoir un assistant virtuel
            qui...
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            ...tout cela pendant que vous vous concentrez sur l&apos;essentiel ?
          </p>
          <Link
            href="#how-it-works"
            className="inline-block text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
          >
            Découvrir comment →
          </Link>
        </div>
      </div>
    </section>
  );
}


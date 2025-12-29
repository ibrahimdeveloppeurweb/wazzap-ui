"use client";

import { TrendingUp, Clock, Brain } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const stats = [
  {
    icon: TrendingUp,
    value: "+300%",
    label: "Conversions",
    description: "Augmentez vos ventes grâce à l'automatisation",
  },
  {
    icon: Clock,
    value: "24/7",
    label: "Disponible",
    description: "Vos clients sont pris en charge à tout moment",
  },
  {
    icon: Brain,
    value: "IA",
    label: "Avancée",
    description: "Conversations naturelles et intelligentes",
  },
];

export default function Demo() {
  return (
    <section id="demo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Voyez comment <span className="text-primary-600 dark:text-primary-400">Wazzap AI</span> transforme vos conversations
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Une démonstration complète de notre plateforme en action. Découvrez
            comment automatiser vos réponses et augmenter vos conversions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1,
                  rotateY: 10,
                  transition: { duration: 0.3 }
                }}
                className="bg-white dark:bg-gray-900 p-8 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 text-center"
              >
                <motion.div
                  animate={{ 
                    rotate: [0, 10, -10, 0],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                  className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-4"
                >
                  <Icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.5 }}
                  className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {stat.label}
                </div>
                <p className="text-gray-600 dark:text-gray-300">{stat.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/signup"
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            Commencer gratuitement
          </Link>
        </div>
      </div>
    </section>
  );
}


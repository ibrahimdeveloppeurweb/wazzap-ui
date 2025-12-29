"use client";

import { Bot, Settings, TestTube, MessageCircle } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    icon: Bot,
    title: "Créez votre chatbot",
    description:
      "Créez votre assistant en quelques clics avec notre interface intuitive. Aucune compétence technique requise.",
  },
  {
    number: "2",
    icon: Settings,
    title: "Personnalisez sa mission",
    description:
      "Définissez les objectifs : prise de RDV, qualification de leads, support... Notre IA s'adapte à vos besoins.",
  },
  {
    number: "3",
    icon: TestTube,
    title: "Testez votre assistant",
    description:
      "Essayez votre assistant dans notre playground et affinez ses réponses jusqu'à obtenir le résultat parfait.",
  },
  {
    number: "4",
    icon: MessageCircle,
    title: "Connectez WhatsApp",
    description:
      "Connecter votre assistant à votre compte WhatsApp et c'est parti ! Votre assistant est prêt 24/7. Pas de configuration de clé API, c'est simple et rapide.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Comment ça marche ?
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateY: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  transition: { duration: 0.3 }
                }}
                className="relative"
              >
                <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-4 mb-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.2 + 0.3,
                        type: "spring",
                        stiffness: 200
                      }}
                      className="w-12 h-12 bg-primary-600 dark:bg-primary-500 text-white rounded-lg flex items-center justify-center text-xl font-bold"
                    >
                      {step.number}
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, rotate: -180 }}
                      whileInView={{ opacity: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ 
                        delay: index * 0.2 + 0.5,
                        type: "spring"
                      }}
                      className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center"
                    >
                      <Icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 + 0.7, duration: 0.5 }}
                    className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2"
                  >
                    <div className="w-8 h-0.5 bg-primary-300 dark:bg-primary-700" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-12">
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


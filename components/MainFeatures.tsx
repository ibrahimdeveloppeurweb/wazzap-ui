"use client";

import { Sparkles, History, Zap, Users } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const mainFeatures = [
  {
    icon: Sparkles,
    title: "Human-like Touch",
    description:
      "Personnalisez votre Agent pour des conversations naturelles avec un langage simple et des emojis adaptés.",
  },
  {
    icon: History,
    title: "Access chat logs",
    description:
      "Consultez l'historique complet des conversations pour ne manquer aucun détail important.",
  },
  {
    icon: Zap,
    title: "Réponse instantanée",
    description:
      "Ne perdez plus de temps avec un temps de réponse de seulement 10 secondes pour chaque nouveau message.",
  },
  {
    icon: Users,
    title: "Large audience",
    description:
      "Touchez plus de 2 milliards d'utilisateurs WhatsApp avec votre assistant disponible 24/7.",
  },
];

export default function MainFeatures() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Fonctionnalités principales
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {mainFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, rotateY: -20 }}
                whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 90
                }}
                whileHover={{ 
                  y: -10,
                  rotateY: 5,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="p-6 rounded-xl bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-gray-800 border border-primary-100 dark:border-primary-800/50 hover:shadow-lg transition-all"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.15 + 0.3,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 bg-primary-600 dark:bg-primary-500 rounded-lg flex items-center justify-center mb-4"
                >
                  <Icon className="h-6 w-6 text-white" />
                </motion.div>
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

        {/* Demo Chat Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
        >
          <div className="max-w-md mx-auto">
            <div className="space-y-4">
              {[
                { side: "start", text: "Bonjour ! Avez-vous des disponibilités cette semaine ?", delay: 0.4 },
                { side: "end", text: "Bonjour ! 😊 Bien sûr ! Quel jour vous conviendrait le mieux ?", delay: 0.6 },
                { side: "start", text: "Vendredi après-midi si possible", delay: 0.8 },
                { side: "end", text: "Parfait ! Je vous propose 15h ou 17h. Quelle heure préférez-vous ?", delay: 1.0 },
              ].map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: message.side === "start" ? -20 : 20, y: 10 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: message.delay }}
                  className={`flex justify-${message.side}`}
                >
                  <div
                    className={`${
                      message.side === "start"
                        ? "bg-white dark:bg-gray-700 rounded-2xl rounded-tl-none"
                        : "bg-primary-600 dark:bg-primary-500 text-white rounded-2xl rounded-tr-none"
                    } px-4 py-3 shadow-sm max-w-[80%]`}
                  >
                    <p className={message.side === "start" ? "text-gray-800 dark:text-gray-200" : ""}>
                      {message.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-8">
          <Link
            href="#demo"
            className="inline-block text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
          >
            Découvrez en action →
          </Link>
        </div>
      </div>
    </section>
  );
}


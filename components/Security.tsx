"use client";

import { Lock, Shield, Eye } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const securityFeatures = [
  {
    icon: Lock,
    title: "Confidentialité Garantie",
    description:
      "Vos données ne sont jamais utilisées pour entraîner nos modèles IA ou partagées avec des tiers.",
  },
  {
    icon: Shield,
    title: "Conformité Mondiale",
    description:
      "Respecte les réglementations RGPD, CCPA et autres lois sur la protection des données.",
  },
  {
    icon: Eye,
    title: "Confiance Totale",
    description:
      "Transparence complète avec notre DPA et documentation de sécurité accessible.",
  },
];

export default function Security() {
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
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="inline-block px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400 rounded-full text-sm font-semibold mb-4"
          >
            RGPD 100% Conforme
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Wazzap AI est Enterprise Ready!
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Quand vous automatisez vos conversations WhatsApp et gérez des
            données clients sensibles, la sécurité et la conformité sont
            essentielles. Wazzap AI respecte les standards les plus élevés de
            protection des données pour que vous puissiez gérer vos leads et
            votre service client en toute sérénité.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {securityFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60, rotateX: 20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 80
                }}
                whileHover={{ 
                  y: -12,
                  rotateX: 5,
                  transition: { duration: 0.3 }
                }}
                className="p-8 rounded-xl bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  whileInView={{ scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ 
                    delay: index * 0.2 + 0.4,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ rotate: 360, scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center mb-6"
                >
                  <Icon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                </motion.div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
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
          <Link
            href="#"
            className="inline-block text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold"
          >
            Découvrez notre engagement envers la sécurité et la conformité.
          </Link>
          <br />
          <Link
            href="#"
            className="inline-block text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold mt-2"
          >
            Consulter le DPA →
          </Link>
        </div>
      </div>
    </section>
  );
}


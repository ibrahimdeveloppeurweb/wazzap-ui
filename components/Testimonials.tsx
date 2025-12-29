"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sophie Martin",
    role: "Agent immobilier",
    content:
      "J'ai automatisé toute ma prospection immobilière avec WazzAp AI. Mon assistant qualifie mes leads et prend mes RDV automatiquement. Je récupère 3h par jour !",
  },
  {
    name: "Kaaramoo",
    role: "Content creator",
    content:
      "Depuis que j'utilise WazzAp AI, mes clients reçoivent une réponse en 15 secondes au lieu de 2h. Mes conversions ont augmenté de 40%",
  },
  {
    name: "Dr. Julie Rousseau",
    role: "Dentiste",
    content:
      "WazzAp AI gère plus de 500 conversations par jour. L'IA est si naturelle que mes clients pensent parler à un humain.",
  },
  {
    name: "Amadou Fall",
    role: "Créateur de contenu",
    content:
      "Configuration en 5 minutes, résultats immédiats ! Mon assistant WhatsApp fonctionne 24/7 même pendant mes vacances.",
  },
  {
    name: "Lucia Rossi",
    role: "Restauratrice",
    content:
      "Je gère 3 restaurants avec WazzAp AI. L'assistant prend toutes les réservations et répond aux questions sur les menus. Un game-changer !",
  },
  {
    name: "Vicode",
    role: "SaaS builder",
    content:
      "En 2 mois avec WazzAp AI, j'ai doublé mes ventes. L'assistant qualifie parfaitement mes leads avant qu'ils arrivent jusqu'à moi.",
  },
  {
    name: "Joel Toulan",
    role: "Entrepreneur & Créateur de contenu",
    content:
      "WazzAp AI a révolutionné mon service client. 98% de satisfaction client et zéro temps d'attente. Mes concurrents ne comprennent pas comment je fais !",
  },
  {
    name: "David Chen",
    role: "Directeur commercial",
    content:
      "L'intégration avec mon CRM est parfaite. Tous mes leads WhatsApp sont automatiquement synchronisés et qualifiés. Plus de saisie manuelle !",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Ils l&apos;adorent, pourquoi pas vous ?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Rejoignez plus de 300 entrepreneurs qui automatisent déjà leurs
            conversations WhatsApp avec WazzAp AI.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, rotateX: -15 }}
              whileInView={{ opacity: 1, x: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -8,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 dark:text-yellow-500 text-lg">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="border-t dark:border-gray-700 pt-4">
                <div className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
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


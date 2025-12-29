"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    monthlyPrice: 29,
    annualPrice: 49,
    description: "Parfait pour démarrer",
    badge: "82% Choisissent ce plan",
    features: [
      "1 agent",
      "1 Compte WhatsApp connecté",
      "2 000 crédits/mois",
      "1M caractères de base de connaissances",
      "1 organisation",
      "Analytics avancées",
    ],
    popular: true,
  },
  {
    name: "Pro",
    monthlyPrice: 49,
    annualPrice: 69,
    description: "Pour les professionnels",
    features: [
      "2 agents",
      "2 Compte WhatsApp connecté",
      "5 000 crédits/mois",
      "5M caractères de base de connaissances",
      "1 organisation",
      "Accès au modèle GPT-5",
      "Gestion du calendrier",
      "Prise de rendez-vous",
      "Escalade vers un humain & Alertes d'événements",
      "Analytics avancées",
    ],
  },
  {
    name: "Business",
    monthlyPrice: 199,
    annualPrice: 399,
    description: "Pour les équipes",
    features: [
      "4 agents",
      "4 Compte WhatsApp connecté",
      "30 000 crédits/mois",
      "20M caractères de base de connaissances",
      "4 organisations",
      "Accès au modèle GPT-5",
      "Gestion du calendrier",
      "Prise de rendez-vous",
      "Escalade vers un humain & Alertes d'événements",
      "Domaine personnalisé & Marque blanche",
      "Accompagnement VIP pour setup votre compte",
      "Analytics avancées",
    ],
  },
];

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Tarification simple et transparente
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Automatisez vos conversations WhatsApp et générez plus de leads sans
            effort
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <div className="flex justify-center items-center gap-4 mb-12">
          <span
            className={`text-sm font-medium ${
              !isAnnual ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            Facturation mensuelle
          </span>
          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="relative w-14 h-8 bg-primary-600 dark:bg-primary-500 rounded-full transition-colors"
          >
            <div
              className={`absolute top-1 left-1 w-6 h-6 bg-white dark:bg-gray-200 rounded-full transition-transform ${
                isAnnual ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>
          <span
            className={`text-sm font-medium ${
              isAnnual ? "text-gray-900 dark:text-white" : "text-gray-500 dark:text-gray-400"
            }`}
          >
            Facturation annuelle
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -12,
                scale: 1.03,
                transition: { duration: 0.3 }
              }}
              className={`relative p-8 rounded-2xl border-2 ${
                plan.popular
                  ? "border-primary-600 dark:border-primary-500 bg-primary-50 dark:bg-primary-900/20"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800"
              } hover:shadow-xl transition-shadow`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-primary-600 dark:bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-gray-900 dark:text-white">
                    ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">/ Mois</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  facturé {isAnnual ? "annuellement" : "mensuellement"}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary-600 dark:text-primary-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className={`block w-full text-center py-3 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? "bg-primary-600 dark:bg-primary-500 text-white hover:bg-primary-700 dark:hover:bg-primary-600"
                    : "bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600"
                }`}
              >
                Commencer {plan.name === "Starter" ? "gratuitement" : ""}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


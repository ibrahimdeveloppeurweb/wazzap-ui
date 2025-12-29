"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "C'est quoi l'utilité des crédits ?",
    answer:
      "Les crédits existent car chaque message généré par l'agent a un coût en terme de frais serveur et IA. C'est comme recharger des unités sur un mobile : ça permet un système flexible pay-as-you-go. Au lieu d'un abonnement illimité et plus cher, chacun paye uniquement selon son usage, avec la possibilité de recharger ou de passer à un plan supérieur si besoin.",
  },
  {
    question: "L'agent IA fonctionne-t-il sur mon propre numéro WhatsApp ?",
    answer: "Oui ! Vous pouvez connecter votre propre numéro.",
  },
  {
    question: "Puis je tester gratuitement ?",
    answer:
      "Oui vous pouvez tester Wazzap AI gratuitement pour explorer toutes les fonctionnalités et possibilités de la plateforme. Aucune carte de crédit n'est requise pour commencer. Cependant, pour connecter votre compte WhatsApp et utiliser l'assistant en production, vous devrez souscrire à l'un de nos plans premium.",
  },
  {
    question: "Comment intégrer un lien WhatsApp sur mon site ?",
    answer:
      "Vous pouvez facilement créer un lien WhatsApp ici, que vous pourrez placer n'importe où pour permettre aux gens de vous contacter via WhatsApp.",
  },
  {
    question: "Quelles langues sont supportées ?",
    answer:
      "Nous supportons actuellement plus de 113 langues. Il est très probable que votre langue soit incluse.",
  },
  {
    question: "Quel effort est requis de ma part ?",
    answer:
      "Tout est fait pour vous. Nous avons construit la plateforme de telle sorte que l'utilisation soit intuitive et facile à utiliser. Et si vous avez besoin d'assistance, nos équipes sont disponibles pour vous aider à configurer votre Assistant AI.",
  },
  {
    question: "Comment facturez-vous ?",
    answer:
      "Notre facturation fonctionne avec un système d'abonnement basé sur les crédits. Chaque plan d'abonnement inclut un certain nombre de crédits mensuels. Les crédits sont consommés à chaque message généré par votre assistant IA. Consultez nos plans tarifaires pour choisir l'abonnement qui correspond à votre usage.",
  },
  {
    question:
      "Quelle est la fiabilité de l'IA pour obtenir des résultats précis ?",
    answer:
      "Dans 98% des cas, l'IA qualifie et réserve correctement le lead. En cas de problème, nous disposons de systèmes de surveillance et de repli où un humain peut intervenir ou l'IA envoie d'autres messages.",
  },
  {
    question: "Comment puis-je me connecter à mon compte WhatsApp ?",
    answer:
      "Vous pouvez vous connecter à votre compte WhatsApp en 1 minute lors de la création de votre assistant juste en scanant le QR code.",
  },
  {
    question: "Mes données sont-elles sécurisées et privées ?",
    answer:
      "Oui, nous sommes entièrement conformes à la GDPR. Vos données sont privées et ne sont jamais utilisées pour entraîner des modèles IA. Nous prenons très au sérieux la confidentialité et la sécurité de vos informations.",
  },
  {
    question: "Est-ce que mon numéro sera banni si j'utilise Wazzap ?",
    answer:
      "Il est impossible de se faire bannir avec Wazzap. Notre technologie avancée génère des messages originaux à chaque fois et évite complètement ce genre de situation. Notre système est spécialement conçu pour respecter les règles de WhatsApp tout en maintenant des conversations naturelles.",
  },
  {
    question: "Quelles formes de paiement acceptez-vous ?",
    answer:
      "Nous acceptons toutes les principales cartes de crédit incluant Visa, MasterCard, Discover, et American Express.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Vous avez des questions ? on vous répond ici
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="font-semibold text-gray-900 dark:text-white pr-8">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-5 w-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <motion.p
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-gray-600 dark:text-gray-300 leading-relaxed"
                      >
                        {faq.answer}
                      </motion.p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


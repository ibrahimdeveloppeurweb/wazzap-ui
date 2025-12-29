"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const blogPosts: Record<
  string,
  {
    title: string;
    content: string;
    date: string;
    readTime: string;
    tags: string[];
  }
> = {
  "setter-ia-whatsapp": {
    title: "C'est quoi un Setter IA sur WhatsApp ?",
    date: "3 juillet 2025",
    readTime: "15 min de lecture",
    tags: ["WhatsApp", "Setter IA", "Automatisation", "Relation Client", "Intelligence Artificielle"],
    content: `
# C'est quoi un Setter IA sur WhatsApp ?

Les Setter IA sur WhatsApp représentent une révolution dans le domaine de la prospection client. Ces assistants intelligents transforment complètement la façon dont les entreprises interagissent avec leurs prospects.

## Qu'est-ce qu'un Setter IA ?

Un Setter IA est un assistant virtuel propulsé par l'intelligence artificielle qui automatise la qualification des leads et la prise de rendez-vous directement via WhatsApp. Contrairement aux chatbots traditionnels, les Setter IA sont capables de :

- Comprendre le contexte de chaque conversation
- Personnaliser les réponses selon le profil du prospect
- Qualifier automatiquement les leads selon vos critères
- Prendre des rendez-vous en respectant votre calendrier
- Gérer plusieurs conversations simultanément

## Les avantages pour votre entreprise

### Réactivité maximale

Avec un Setter IA, vos prospects reçoivent une réponse en moins de 10 secondes, 24h/24 et 7j/7. Cette réactivité instantanée augmente considérablement vos taux de conversion.

### Personnalisation à grande échelle

Chaque conversation est unique. Le Setter IA adapte son langage, son ton et ses propositions selon le profil et les besoins de chaque prospect.

### Scalabilité

Gérez des milliers de conversations simultanément sans compromettre la qualité du service. Votre Setter IA ne se fatigue jamais et maintient un niveau de service constant.

## Comment ça fonctionne ?

1. **Configuration** : Vous définissez les objectifs et critères de qualification
2. **Intégration** : Le Setter IA se connecte à votre compte WhatsApp
3. **Automatisation** : Il répond, qualifie et prend des rendez-vous automatiquement
4. **Suivi** : Vous recevez des notifications pour les leads qualifiés

## Conclusion

Les Setter IA sur WhatsApp ne sont plus une option mais une nécessité pour les entreprises qui souhaitent rester compétitives. Ils transforment la prospection en un processus automatisé, efficace et rentable.
    `,
  },
  "agents-ia-whatsapp-service-client": {
    title: "Comment les agents IA WhatsApp redéfinissent le service client",
    date: "2 mai 2025",
    readTime: "12 min de lecture",
    tags: ["Intelligence Artificielle", "WhatsApp", "Service Client", "Automatisation"],
    content: `
# Comment les agents IA WhatsApp redéfinissent le service client

Les agents IA WhatsApp représentent l'avenir du service client. Propulsés par Wazzap.ai, ces assistants intelligents révolutionnent la façon dont les entreprises interagissent avec leurs clients.

## Une nouvelle ère pour le service client

Le service client traditionnel est en train de vivre une transformation majeure. Les agents IA WhatsApp offrent une alternative moderne, efficace et évolutive aux modèles classiques.

### Disponibilité 24/7

Vos clients peuvent obtenir de l'aide à tout moment, même en dehors des heures de bureau. Cette disponibilité constante améliore significativement la satisfaction client.

### Réponses instantanées

Plus besoin d'attendre des heures ou des jours pour une réponse. Les agents IA répondent en quelques secondes, offrant une expérience client exceptionnelle.

### Personnalisation à grande échelle

Chaque interaction est personnalisée selon le profil et l'historique du client, créant une expérience unique et mémorable.

## Les avantages pour votre entreprise

- **Réduction des coûts** : Automatisez jusqu'à 80% des demandes courantes
- **Amélioration de la satisfaction** : Réponses instantanées et précises
- **Scalabilité** : Gérez un nombre illimité de conversations simultanées
- **Analytics** : Suivez les performances et optimisez en temps réel

## Conclusion

Les agents IA WhatsApp ne remplacent pas le service client humain, ils le complètent. Ils gèrent les demandes courantes, laissent les équipes se concentrer sur les cas complexes, et offrent une expérience client supérieure.
    `,
  },
  "whatsapp-outil-service-client": {
    title: "Pourquoi WhatsApp est devenu un outil incontournable pour le service client",
    date: "2 mai 2025",
    readTime: "15 min de lecture",
    tags: ["WhatsApp", "Service Client", "Relation Client", "Messagerie Instantanée"],
    content: `
# Pourquoi WhatsApp est devenu un outil incontournable pour le service client

WhatsApp a révolutionné la relation client avec sa rapidité, sa personnalisation et ses taux d'ouverture impressionnants dépassant 95%.

## Les chiffres qui parlent

- **95%+ de taux d'ouverture** : Bien supérieur aux emails (20-30%)
- **2 milliards d'utilisateurs** : La plateforme la plus utilisée au monde
- **Réponse en moyenne** : 90 secondes vs plusieurs heures pour l'email
- **Satisfaction client** : 98% de satisfaction avec le support WhatsApp

## Pourquoi WhatsApp fonctionne si bien ?

### Familiarité

Vos clients utilisent déjà WhatsApp quotidiennement. Pas besoin d'apprendre une nouvelle interface ou de télécharger une nouvelle application.

### Rapidité

Les messages WhatsApp sont lus en moyenne dans les 5 minutes suivant l'envoi. C'est 12 fois plus rapide que l'email.

### Personnalisation

Chaque conversation est unique. Vous pouvez envoyer des messages texte, audio, vidéo, documents, et même des boutons interactifs.

### Accessibilité

WhatsApp fonctionne sur tous les appareils : smartphones, tablettes, ordinateurs. Vos clients peuvent vous contacter depuis n'importe où.

## Les avantages pour votre service client

### Réactivité

Répondez instantanément aux demandes de vos clients, même en dehors des heures de bureau avec un agent IA.

### Efficacité

Gérez plusieurs conversations simultanément sans perdre en qualité de service.

### Coûts réduits

Automatisez les demandes courantes et réduisez la charge de travail de vos équipes.

## Conclusion

WhatsApp n'est plus une option pour le service client, c'est une nécessité. Les entreprises qui l'adoptent voient une amélioration significative de leur satisfaction client et de leur efficacité opérationnelle.
    `,
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug];

  if (!post) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Header />
        <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Article non trouvé
            </h1>
            <Link
              href="/blog"
              className="text-primary-600 dark:text-primary-400 hover:underline"
            >
              Retour au blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Retour au blog
            </Link>
          </motion.div>

          {/* Article Header */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex items-center gap-6 text-gray-600 dark:text-gray-400 mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                <span>{post.readTime}</span>
              </div>
            </div>

            {/* Content */}
            <div
              className="prose prose-lg dark:prose-invert max-w-none
                prose-headings:text-gray-900 dark:prose-headings:text-white
                prose-p:text-gray-700 dark:prose-p:text-gray-300
                prose-strong:text-gray-900 dark:prose-strong:text-white
                prose-a:text-primary-600 dark:prose-a:text-primary-400
                prose-ul:text-gray-700 dark:prose-ul:text-gray-300
                prose-ol:text-gray-700 dark:prose-ol:text-gray-300
                prose-li:text-gray-700 dark:prose-li:text-gray-300
                prose-h2:text-3xl prose-h2:font-bold prose-h2:mt-12 prose-h2:mb-6
                prose-h3:text-2xl prose-h3:font-semibold prose-h3:mt-8 prose-h3:mb-4
                prose-p:leading-relaxed prose-p:mb-6"
              dangerouslySetInnerHTML={{
                __html: post.content
                  .split("\n")
                  .map((line) => {
                    if (line.startsWith("# ")) {
                      return `<h1>${line.substring(2)}</h1>`;
                    }
                    if (line.startsWith("## ")) {
                      return `<h2>${line.substring(3)}</h2>`;
                    }
                    if (line.startsWith("### ")) {
                      return `<h3>${line.substring(4)}</h3>`;
                    }
                    if (line.startsWith("- ")) {
                      return `<li>${line.substring(2)}</li>`;
                    }
                    if (line.trim() === "") {
                      return "<br />";
                    }
                    return `<p>${line}</p>`;
                  })
                  .join(""),
              }}
            />
          </motion.article>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-16 bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-gray-800 rounded-2xl p-8 border border-primary-100 dark:border-primary-800/50"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Prêt à automatiser votre WhatsApp ?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Créez votre assistant IA en quelques minutes et transformez vos
                conversations WhatsApp.
              </p>
              <Link
                href="/signup"
                className="inline-block bg-primary-600 dark:bg-primary-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
              >
                Commencer gratuitement
              </Link>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


"use client";

import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const blogPosts = [
  {
    id: 1,
    title: "C'est quoi un Setter IA sur WhatsApp ?",
    description:
      "Découvrez comment les Setter IA sur WhatsApp transforment la prospection client grâce à l'automatisation intelligente, augmentant ainsi réactivité, personnalisation et conversions.",
    date: "3 juillet 2025",
    readTime: "15 min de lecture",
    tags: ["WhatsApp", "Setter IA", "Automatisation", "Relation Client", "Intelligence Artificielle"],
    slug: "setter-ia-whatsapp",
  },
  {
    id: 2,
    title: "Comment les agents IA WhatsApp redéfinissent le service client",
    description:
      "Découvrez pourquoi les agents IA WhatsApp propulsés par Wazzap.ai représentent l'avenir de l'automatisation des entreprises, de la personnalisation et du service client évolutif",
    date: "2 mai 2025",
    readTime: "12 min de lecture",
    tags: ["Intelligence Artificielle", "WhatsApp", "Service Client", "Automatisation"],
    slug: "agents-ia-whatsapp-service-client",
  },
  {
    id: 3,
    title: "Pourquoi WhatsApp est devenu un outil incontournable pour le service client",
    description:
      "Découvrez comment WhatsApp révolutionne la relation client avec sa rapidité, sa personnalisation et ses taux d'ouverture impressionnants dépassant 95%.",
    date: "2 mai 2025",
    readTime: "15 min de lecture",
    tags: ["WhatsApp", "Service Client", "Relation Client", "Messagerie Instantanée"],
    slug: "whatsapp-outil-service-client",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Blog Wazzap
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Tutoriels, cas d&apos;usage et actualités pour automatiser WhatsApp avec
              l&apos;IA.
            </p>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <Link href={`/blog/${post.slug}`}>
                  <div className="p-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                      {post.title}
                    </h2>

                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                      {post.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Read More */}
                    <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-semibold group">
                      <span>Lire l&apos;article</span>
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 bg-gradient-to-br from-primary-50 to-white dark:from-primary-900/20 dark:to-gray-800 rounded-2xl p-8 border border-primary-100 dark:border-primary-800/50"
          >
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Restez informé
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Recevez nos derniers articles et tutoriels directement dans votre
                boîte mail.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-primary-600 dark:bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-700 dark:hover:bg-primary-600 transition-colors"
                >
                  S&apos;abonner
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}


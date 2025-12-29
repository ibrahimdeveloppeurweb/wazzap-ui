"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import RotatingText from "./RotatingText";

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gray-900 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">

          {/* Main Heading */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
          >
            <motion.span
              initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ 
                duration: 0.8, 
                delay: 0.2,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block"
            >
              Automatisez
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ 
                duration: 0.8, 
                delay: 0.5,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="inline-block"
            >
              <RotatingText
                texts={["votre WhatsApp", "vos ventes", "votre prospection", "votre support client"]}
                rotationInterval={3000}
                staggerDuration={0.03}
                className="text-white"
              />
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ 
                duration: 0.8, 
                delay: 0.8,
                ease: [0.16, 1, 0.3, 1]
              }}
              className="text-white inline-block"
            >
              <strong>avec l&apos;IA</strong>
            </motion.span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ 
              duration: 0.8, 
              delay: 1.1,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto"
          >
            Accédez à plus de 2 milliards d&apos;utilisateurs WhatsApp grâce à nos
            assistants propulsés par l&apos;intelligence artificielle.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ 
              duration: 0.8, 
              delay: 1.4,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="flex flex-col gap-6 justify-center items-center mb-12"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ 
                type: "spring",
                stiffness: 200,
                damping: 10,
                delay: 1.6
              }}
            >
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/50 hover:shadow-primary-500/70"
              >
                <motion.div
                  animate={{ x: [-5, 0, -5] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                >
                  <ArrowRight className="h-5 w-5 rotate-180" />
                </motion.div>
                Commencer gratuitement
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.8 }}
              className="flex items-center gap-4 text-sm"
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.0 }}
                className="flex items-center gap-2 text-gray-300"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                >
                  <Check className="h-4 w-4 text-primary-500" />
                </motion.div>
                <span>Sans engagement</span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.2 }}
                className="flex items-center gap-2 text-gray-300"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5 }}
                >
                  <svg className="h-4 w-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </motion.div>
                <span>Sans carte bancaire</span>
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}


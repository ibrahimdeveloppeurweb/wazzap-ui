"use client";

import Link from "next/link";

export default function Footer() {
  const productLinks = [
    { name: "Tarifs", href: "#pricing" },
    { name: "Documentation API", href: "#" },
  ];

  const legalLinks = [
    { name: "Conditions d'utilisation", href: "#" },
    { name: "Politique de confidentialité", href: "#" },
    { name: "Accord de traitement des données (DPA)", href: "#" },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 dark:text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="text-2xl font-bold text-white dark:text-white mb-4 block">
              Wazzap AI
            </Link>
            <p className="text-gray-400 dark:text-gray-500 mb-4">
              Créez des assistants WhatsApp intelligents avec l&apos;IA. Qualifiez
              vos leads, prenez des rendez-vous et gérez votre support client
              automatiquement.
            </p>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                RGPD 100% Conforme
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white dark:text-white font-semibold mb-4">Produit</h3>
            <ul className="space-y-2">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-white dark:hover:text-gray-200 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-white dark:text-white font-semibold mb-4">Légal</h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="hover:text-white dark:hover:text-gray-200 transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 dark:border-gray-900 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400 dark:text-gray-500">
              © 2025 WAZZAP AI LLC. Tous droits réservés.
            </p>
            <p className="text-sm text-gray-400 dark:text-gray-500">
              1209 MOUNTAIN ROAD PL NE STE H ALBUQUERQUE, NM 87110
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="#"
                className="text-gray-400 dark:text-gray-500 hover:text-white dark:hover:text-gray-300 transition-colors"
              >
                Discord
              </Link>
              <span className="text-gray-600 dark:text-gray-700">Rejoindre la communauté Discord</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


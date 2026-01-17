"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative py-12 bg-neutral-950 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
            >
              {"<Tasin Ahmed />"}
            </a>
            <p className="text-neutral-500 text-sm mt-2">
              Mastering Python and C to build efficient solutions.
            </p>
          </motion.div>

          {/* Removed social links */}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 pt-8 border-t border-neutral-900 text-center"
        >
          <p className="text-neutral-500 text-sm flex items-center justify-center gap-1">
            Made with <Heart size={14} className="text-red-500" /> by Tasin Ahmed
          </p>
          <p className="text-neutral-600 text-xs mt-2">
            {new Date().getFullYear()} All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

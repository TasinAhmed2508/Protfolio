"use client";
import { motion } from "framer-motion";
import { TypewriterEffect } from "../ui/text-generate-effect";
import { Spotlight } from "../ui/spotlight";
import { NeuralNetworkVisualization, CodeTerminal } from "../ui/neural-network";
import { InteractiveHoverButton } from "../ui/interactive-hover-button";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useSiteSettings } from "@/lib/use-site-settings";

export function Hero() {
  const [showCode, setShowCode] = useState(false);
  const { settings, loading } = useSiteSettings();

  const words = settings?.hero?.tagline
    ? settings.hero.tagline.split("|").map((text, i) => ({
      text: text.trim(),
      className: ["text-cyan-400", "text-teal-400", "text-blue-400", "text-emerald-400"][i % 4]
    }))
    : [
      { text: "Python Developer", className: "text-cyan-400" },
      { text: "C Programmer", className: "text-teal-400" },
      { text: "ML Enthusiast", className: "text-blue-400" },
      { text: "Data Scientist", className: "text-emerald-400" },
    ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-neutral-950">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(6, 182, 212, 0.5)" />

      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.15),rgba(255,255,255,0))]" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 2 }}
          className="absolute top-20 left-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute bottom-20 right-10 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-cyan-400 font-mono text-sm md:text-base mb-4 tracking-wider"
            >
              {"<Hello World />"}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
            >
              I'm{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                {settings?.hero?.title || "Tasin Ahmed"}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-400 mb-6 h-12"
            >
              <TypewriterEffect words={words} className="text-xl md:text-3xl" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-neutral-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed"
            >
              {settings?.about?.description || "Machine Learning enthusiast with a strong foundation in Python and C. Passionate about understanding the math behind the models and building AI solutions that solve real-world problems."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 mb-8"
            >
              <InteractiveHoverButton
                text="View Work"
                className="w-36 border-cyan-500/50 text-white"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              />
              <a
                href="mailto:tasinahmed2508@gmail.com"
                className="px-6 py-2 rounded-full border border-neutral-700 text-neutral-300 hover:border-cyan-500/50 hover:text-cyan-400 transition-all duration-300"
              >
                Contact Me
              </a>
            </motion.div>

            {/* Removed social links block */}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative h-[450px] lg:h-[500px] hidden lg:block"
          >
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                onClick={() => setShowCode(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${!showCode
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                  : "bg-neutral-900 text-neutral-500 border border-neutral-800"
                  }`}
              >
                Neural Net
              </button>
              <button
                onClick={() => setShowCode(true)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${showCode
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50"
                  : "bg-neutral-900 text-neutral-500 border border-neutral-800"
                  }`}
              >
                Code
              </button>
            </div>

            <div className="absolute inset-0 rounded-3xl overflow-hidden border border-neutral-800/50 bg-neutral-900/30 backdrop-blur-sm">
              <motion.div
                key={showCode ? "code" : "neural"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full"
              >
                {showCode ? <CodeTerminal /> : <NeuralNetworkVisualization />}
              </motion.div>
            </div>

            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl" />
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-teal-500/10 rounded-full blur-2xl" />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-neutral-500 cursor-pointer hover:text-cyan-400 transition-colors"
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}

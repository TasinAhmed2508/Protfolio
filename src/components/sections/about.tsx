"use client";
import { motion } from "framer-motion";
import { Brain, Code2, Sparkles } from "lucide-react";

const skills = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "Machine Learning",
    description: "Building ML algorithms from scratch, understanding core mathematics behind models",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Python & C",
    description: "Proficient in Python for data science and C for optimized implementations",
    color: "from-teal-500 to-emerald-500",
  },
  {
    icon: <Code2 className="w-8 h-8" />,
    title: "Software Automation",
    description: "Developing efficient scripts and tools using Python to automate complex workflows.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: <Sparkles className="w-8 h-8" />,
    title: "Deep Learning",
    description: "Currently diving deep into neural networks and DL architectures",
    color: "from-emerald-500 to-teal-500",
  },
];

import { useSiteSettings } from "@/lib/use-site-settings";

export function About() {
  const { settings } = useSiteSettings();

  const displayStats = settings?.stats || [
    { value: "2+", label: "Years Learning" },
    { value: "10+", label: "Projects" },
    { value: "5+", label: "Technologies" },
    { value: "100%", label: "Passion" },
  ];

  return (
    <section id="about" className="relative py-32 bg-neutral-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.05),transparent_70%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 font-mono text-sm mb-4">{"// About Me"}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Building the Future with{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
              {settings?.about?.title.split(" ").pop() || "AI"}
            </span>
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            {settings?.about?.description || "I am a Machine Learning enthusiast and developer with a strong foundation in Python and C. Currently diving deep into Deep Learning and Neural Networks."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="p-8 rounded-3xl bg-neutral-900/50 border border-neutral-800 backdrop-blur-sm">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">My Story</h3>
              <p className="text-neutral-300 leading-relaxed">
                {settings?.about?.story_p1 || "I am passionate about understanding the math behind the models and building AI solutions that solve real-world problems. My goal is to bridge the gap between complex algorithms and practical applications."}
              </p>
              <p className="text-neutral-300 leading-relaxed">
                {settings?.about?.story_p2 || "Currently focused on Deep Learning architectures, I spend my time implementing foundational ML algorithms from scratch to ensure I understand the core mathematics before using libraries."}
              </p>
              <div className="pt-4">
                <div className="flex flex-wrap gap-3">
                  {["Python", "C", "NumPy", "Pandas", "TensorFlow", "Jupyter"].map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm bg-neutral-800 text-cyan-400 rounded-full border border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {displayStats.map((stat, index: number) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 text-center group hover:border-cyan-500/30 transition-colors duration-300"
              >
                <motion.div
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.1 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-2"
                >
                  {stat.value}
                </motion.div>
                <p className="text-neutral-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="group relative p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800 hover:border-cyan-500/30 transition-all duration-300 h-full">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} p-3 mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">{skill.icon}</div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{skill.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{skill.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

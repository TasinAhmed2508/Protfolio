"use client";
import { motion } from "framer-motion";
import { Timeline } from "../ui/timeline";
import { ContainerScroll } from "../ui/container-scroll-animation";
import { Github, Globe, Brain, Code2, Database, BarChart3, MessageSquare, TrendingUp } from "lucide-react";

const projectData = [
  {
    title: "Machine Learning",
    content: (
      <div className="space-y-8">
        <ProjectCard
          title="ML IMDB Sentiment"
          description="Sentiment analysis and NLP on the IMDB movie review dataset using deep learning."
          tags={["NLP", "Deep Learning", "Python"]}
          icon={<MessageSquare className="w-6 h-6" />}
          gradient="from-purple-500 to-indigo-500"
          github="https://github.com/TasinAhmed2508/ML-IMDB-Dataset"
        />
        <ProjectCard
          title="ML Titanic Survival"
          description="Predictive modeling for passenger survival using classification algorithms."
          tags={["Scikit-Learn", "Python", "EDA"]}
          icon={<TrendingUp className="w-6 h-6" />}
          gradient="from-blue-500 to-indigo-500"
          github="https://github.com/TasinAhmed2508/ML-Titanic-Dataset"
        />
        <ProjectCard
          title="ML Iris Classification"
          description="A precise classification project using the classic Iris dataset for pattern recognition."
          tags={["Classification", "Python", "Data Science"]}
          icon={<Database className="w-6 h-6" />}
          gradient="from-cyan-500 to-blue-500"
          github="https://github.com/TasinAhmed2508/ML-IRIS-DATASET"
        />
        <ProjectCard
          title="ML Haberman Dataset"
          description="Exploratory Data Analysis and survival prediction on cancer patient survivors."
          tags={["Health-ML", "Python", "Statistics"]}
          icon={<BarChart3 className="w-6 h-6" />}
          gradient="from-emerald-500 to-teal-500"
          github="https://github.com/TasinAhmed2508/ML-Haberman-Dataset"
        />
      </div>
    ),
  },
  {
    title: "Python & Development",
    content: (
      <div className="space-y-8">
        <ProjectCard
          title="HeartInMotion"
          description="A specialized Manim animation project using Python, showcasing mathematical and biometric motion visualizations."
          tags={["Manim", "Python", "Animation"]}
          icon={<Brain className="w-6 h-6" />}
          gradient="from-cyan-500 to-blue-500"
          github="https://github.com/TasinAhmed2508/HeartInMotion"
        />
        <ProjectCard
          title="Docx Parser"
          description="A utility that converts Python markdown code into editable equation-supported DOCX format."
          tags={["Python", "Automation", "Markdown"]}
          icon={<Code2 className="w-6 h-6" />}
          gradient="from-teal-500 to-emerald-500"
          github="https://github.com/TasinAhmed2508/Docx"
        />
      </div>
    ),
  },
  {
    title: "Community & Education",
    content: (
      <div className="space-y-8">
        <ProjectCard
          title="IPE-23-HUB"
          description="A dedicated varsity resources website built to maintain and share educational content for the IPE-23 class."
          tags={["Web", "Education", "Resource Hub"]}
          icon={<Globe className="w-6 h-6" />}
          gradient="from-blue-500 to-cyan-500"
          github="https://github.com/TasinAhmed2508/IPE-23-HUb"
        />
      </div>
    ),
  },
];

function ProjectCard({
  title,
  description,
  tags,
  icon,
  gradient,
  github,
}: {
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  gradient: string;
  github?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="group relative p-6 rounded-2xl bg-neutral-900/80 border border-neutral-800 hover:border-cyan-500/30 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} p-2.5 group-hover:scale-110 transition-transform duration-300`}>
          <div className="text-white">{icon}</div>
        </div>
        <div className="flex gap-2">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-neutral-800 text-neutral-400 hover:text-cyan-400 hover:bg-neutral-700 transition-colors"
            >
              <Github size={18} />
            </a>
          )}
        </div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
        {title}
      </h3>
      <p className="text-neutral-400 text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs bg-neutral-800/80 text-cyan-400 rounded-full border border-neutral-700/50"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative bg-neutral-950">
      <div className="relative z-10">
        <ContainerScroll
          titleComponent={
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-cyan-400 font-mono text-sm mb-4">{"// Featured Work"}</p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white">
                My{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Projects
                </span>
              </h2>
            </motion.div>
          }
        >
          <div className="w-full h-full bg-neutral-900 rounded-xl p-8 overflow-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ProjectCard
                title="ML IMDB Sentiment"
                description="Deep Learning sentiment analysis on IMDB dataset."
                tags={["NLP", "ML"]}
                icon={<MessageSquare className="w-6 h-6" />}
                gradient="from-purple-500 to-indigo-500"
                github="https://github.com/TasinAhmed2508/ML-IMDB-Dataset"
              />
              <ProjectCard
                title="HeartInMotion"
                description="Manim animation project using Python."
                tags={["Python", "Animation"]}
                icon={<Brain className="w-6 h-6" />}
                gradient="from-cyan-500 to-blue-500"
                github="https://github.com/TasinAhmed2508/HeartInMotion"
              />
              <ProjectCard
                title="ML Titanic Survival"
                description="Predictive modeling for passenger survival."
                tags={["ML", "EDA"]}
                icon={<TrendingUp className="w-6 h-6" />}
                gradient="from-blue-500 to-indigo-500"
                github="https://github.com/TasinAhmed2508/ML-Titanic-Dataset"
              />
              <ProjectCard
                title="ML Iris Dataset"
                description="Classification project for Iris flowers."
                tags={["ML", "Python"]}
                icon={<Database className="w-6 h-6" />}
                gradient="from-teal-500 to-emerald-500"
                github="https://github.com/TasinAhmed2508/ML-IRIS-DATASET"
              />
              <ProjectCard
                title="ML Haberman Data"
                description="EDA and cancer survival analysis."
                tags={["ML", "Health-Tech"]}
                icon={<BarChart3 className="w-6 h-6" />}
                gradient="from-emerald-500 to-teal-500"
                github="https://github.com/TasinAhmed2508/ML-Haberman-Dataset"
              />
              <ProjectCard
                title="Docx Parser"
                description="Markdown to Equation-supported Docx converter."
                tags={["Python", "Automation"]}
                icon={<Code2 className="w-6 h-6" />}
                gradient="from-teal-500 to-emerald-500"
                github="https://github.com/TasinAhmed2508/Docx"
              />
            </div>
          </div>
        </ContainerScroll>
      </div>

      <Timeline data={projectData} />
    </section>
  );
}

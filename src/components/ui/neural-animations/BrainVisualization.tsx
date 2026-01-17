"use client";
import { motion } from "framer-motion";

export function BrainVisualization() {
    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <motion.div
                className="relative"
                animate={{ rotateY: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
            >
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-32 h-32 rounded-full border border-cyan-500/30"
                        style={{
                            transform: `rotateX(${i * 22.5}deg) rotateY(${i * 45}deg)`,
                            transformStyle: "preserve-3d",
                        }}
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.6, 0.3],
                        }}
                        transition={{
                            duration: 3,
                            delay: i * 0.2,
                            repeat: Infinity,
                        }}
                    />
                ))}

                <motion.div
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500/20 to-teal-500/20"
                    animate={{
                        boxShadow: [
                            "0 0 20px rgba(6, 182, 212, 0.3)",
                            "0 0 60px rgba(6, 182, 212, 0.5)",
                            "0 0 20px rgba(6, 182, 212, 0.3)",
                        ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
            </motion.div>

            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 rounded-full bg-cyan-400"
                    style={{
                        left: `${20 + Math.random() * 60}%`,
                        top: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: 2,
                        delay: i * 0.2,
                        repeat: Infinity,
                    }}
                />
            ))}
        </div>
    );
}

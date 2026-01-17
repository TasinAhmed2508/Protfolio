"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const codeLines = [
    "import numpy as np",
    "import tensorflow as tf",
    "",
    "model = Sequential([",
    "  Dense(128, activation='relu'),",
    "  Dropout(0.2),",
    "  Dense(64, activation='relu'),",
    "  Dense(10, activation='softmax')",
    "])",
    "",
    "model.compile(",
    "  optimizer='adam',",
    "  loss='categorical_crossentropy'",
    ")",
    "",
    "model.fit(X_train, y_train)",
    ">>> Training... 98.5% accuracy",
];

export function CodeTerminal() {
    const [lines, setLines] = useState<string[]>([]);

    useEffect(() => {
        let currentLine = 0;
        const interval = setInterval(() => {
            if (currentLine < codeLines.length) {
                const lineToAdd = codeLines[currentLine];
                if (lineToAdd !== undefined) {
                    setLines((prev) => [...prev, lineToAdd]);
                }
                currentLine++;
            } else {
                currentLine = 0;
                setLines([]);
            }
        }, 400);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-full rounded-2xl overflow-hidden"
            style={{
                background: "rgba(10, 10, 10, 0.8)",
                backdropFilter: "blur(20px)",
            }}
        >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-neutral-800">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-4 text-xs text-neutral-500 font-mono">neural_network.py</span>
            </div>

            <div className="p-4 font-mono text-sm h-[calc(100%-44px)] overflow-hidden">
                {lines.map((line, idx) => (
                    <motion.div
                        key={`${idx}-${line}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex"
                    >
                        <span className="text-neutral-600 w-8 select-none">{idx + 1}</span>
                        <span
                            className={
                                line?.startsWith("import")
                                    ? "text-cyan-400"
                                    : line?.startsWith(">>>")
                                        ? "text-emerald-400"
                                        : line?.includes("=")
                                            ? "text-teal-300"
                                            : line?.includes("'")
                                                ? "text-amber-300"
                                                : "text-neutral-300"
                            }
                        >
                            {line}
                        </span>
                    </motion.div>
                ))}
                <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-cyan-400 ml-8"
                />
            </div>

            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none" />
        </motion.div>
    );
}

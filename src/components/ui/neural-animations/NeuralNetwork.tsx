"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Node {
    id: string;
    x: number;
    y: number;
    layer: number;
}

interface Connection {
    from: Node;
    to: Node;
    delay: number;
}

export function NeuralNetworkVisualization() {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [connections, setConnections] = useState<Connection[]>([]);

    useEffect(() => {
        const layers = [4, 6, 8, 6, 4, 2];
        const newNodes: Node[] = [];
        const width = 400;
        const height = 450;
        const layerSpacing = width / (layers.length + 1);

        layers.forEach((nodeCount, layerIndex) => {
            const nodeSpacing = height / (nodeCount + 1);
            for (let i = 0; i < nodeCount; i++) {
                newNodes.push({
                    id: `${layerIndex}-${i}`,
                    x: layerSpacing * (layerIndex + 1),
                    y: nodeSpacing * (i + 1),
                    layer: layerIndex,
                });
            }
        });

        const newConnections: Connection[] = [];
        for (let l = 0; l < layers.length - 1; l++) {
            const currentLayerNodes = newNodes.filter((n) => n.layer === l);
            const nextLayerNodes = newNodes.filter((n) => n.layer === l + 1);

            currentLayerNodes.forEach((fromNode) => {
                nextLayerNodes.forEach((toNode) => {
                    if (Math.random() > 0.3) {
                        newConnections.push({
                            from: fromNode,
                            to: toNode,
                            delay: Math.random() * 2,
                        });
                    }
                });
            });
        }

        setNodes(newNodes);
        setConnections(newConnections);
    }, []);

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-teal-500/5 rounded-3xl" />

            <svg
                viewBox="0 0 400 450"
                className="w-full h-full max-w-[400px] max-h-[450px]"
                style={{ filter: "drop-shadow(0 0 20px rgba(6, 182, 212, 0.2))" }}
            >
                <defs>
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(6, 182, 212, 0.1)" />
                        <stop offset="50%" stopColor="rgba(6, 182, 212, 0.6)" />
                        <stop offset="100%" stopColor="rgba(6, 182, 212, 0.1)" />
                    </linearGradient>
                    <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" />
                        <stop offset="100%" stopColor="#14b8a6" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {connections.map((conn, idx) => (
                    <motion.line
                        key={idx}
                        x1={conn.from.x}
                        y1={conn.from.y}
                        x2={conn.to.x}
                        y2={conn.to.y}
                        stroke="url(#lineGradient)"
                        strokeWidth="1"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: [0, 0.6, 0] }}
                        transition={{
                            duration: 2,
                            delay: conn.delay,
                            repeat: Infinity,
                            repeatDelay: 1,
                        }}
                    />
                ))}

                {nodes.map((node, idx) => (
                    <motion.g key={node.id}>
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="6"
                            fill="url(#nodeGradient)"
                            filter="url(#glow)"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5, delay: idx * 0.03 }}
                        />
                        <motion.circle
                            cx={node.x}
                            cy={node.y}
                            r="10"
                            fill="transparent"
                            stroke="rgba(6, 182, 212, 0.3)"
                            strokeWidth="1"
                            initial={{ scale: 0 }}
                            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{
                                duration: 2,
                                delay: idx * 0.1,
                                repeat: Infinity,
                            }}
                        />
                    </motion.g>
                ))}
            </svg>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {["Input", "Hidden", "Output"].map((label, idx) => (
                    <motion.span
                        key={label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1 + idx * 0.2 }}
                        className="text-xs text-neutral-500 font-mono"
                    >
                        {label}
                    </motion.span>
                ))}
            </div>
        </div>
    );
}

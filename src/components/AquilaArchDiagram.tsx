import { motion } from 'framer-motion';
import { archNodeVariants, archLineVariants } from '@/lib/motionVariants';

/**
 * AquilaArchDiagram — Animated microservices architecture visualization.
 * Rendered inside the ProjectDetailModal for the AWS ERP/CRM project.
 */

interface ArchNode {
    id: string;
    label: string;
    x: number;
    y: number;
    color: string;
}

interface ArchConnection {
    from: string;
    to: string;
}

const nodes: ArchNode[] = [
    { id: 'gateway', label: 'API Gateway', x: 200, y: 30, color: '#00E5FF' },
    { id: 'rabbitmq', label: 'RabbitMQ', x: 80, y: 110, color: '#7C3AED' },
    { id: 'websocket', label: 'WebSocket', x: 320, y: 110, color: '#00FFA3' },
    { id: 'redis', label: 'Redis', x: 80, y: 190, color: '#FF6B35' },
    { id: 'sql', label: 'SQL Server', x: 200, y: 190, color: '#00E5FF' },
    { id: 'prometheus', label: 'Prometheus', x: 320, y: 190, color: '#7C3AED' },
];

const connections: ArchConnection[] = [
    { from: 'gateway', to: 'rabbitmq' },
    { from: 'gateway', to: 'websocket' },
    { from: 'rabbitmq', to: 'redis' },
    { from: 'rabbitmq', to: 'sql' },
    { from: 'websocket', to: 'prometheus' },
    { from: 'sql', to: 'prometheus' },
];

function getNodePos(id: string): { x: number; y: number } {
    const node = nodes.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
}

export default function AquilaArchDiagram() {
    return (
        <motion.div
            initial="hidden"
            animate="visible"
            className="w-full py-4"
        >
            <h4 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">
                System Architecture
            </h4>
            <svg viewBox="0 0 400 240" className="w-full h-auto" fill="none">
                {/* Connection lines */}
                {connections.map((conn, i) => {
                    const from = getNodePos(conn.from);
                    const to = getNodePos(conn.to);
                    return (
                        <motion.line
                            key={`${conn.from}-${conn.to}`}
                            x1={from.x}
                            y1={from.y + 15}
                            x2={to.x}
                            y2={to.y - 5}
                            stroke="rgba(0, 229, 255, 0.2)"
                            strokeWidth="1"
                            custom={i}
                            variants={archLineVariants}
                        />
                    );
                })}

                {/* Nodes */}
                {nodes.map((node, i) => (
                    <motion.g
                        key={node.id}
                        custom={i}
                        variants={archNodeVariants}
                    >
                        {/* Glow */}
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r="22"
                            fill={node.color}
                            opacity="0.08"
                        />
                        {/* Node circle */}
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r="6"
                            fill={node.color}
                            opacity="0.9"
                        />
                        {/* Outer ring */}
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r="10"
                            stroke={node.color}
                            strokeWidth="1"
                            fill="none"
                            opacity="0.4"
                        />
                        {/* Label */}
                        <text
                            x={node.x}
                            y={node.y + 24}
                            textAnchor="middle"
                            fill="#8892B0"
                            fontSize="9"
                            fontFamily="monospace"
                        >
                            {node.label}
                        </text>
                    </motion.g>
                ))}
            </svg>
        </motion.div>
    );
}

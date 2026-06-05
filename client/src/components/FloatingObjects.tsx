import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingObject {
  id: number;
  color: string;
  size: number;
  duration: number;
  delay: number;
  x: number;
  y: number;
}

const FloatingObjects = ({ count = 5 }: { count?: number }) => {
  const [objects, setObjects] = useState<FloatingObject[]>([]);

  useEffect(() => {
    const colors = [
      'from-cyan-400 to-cyan-600',
      'from-purple-400 to-purple-600',
      'from-pink-400 to-pink-600',
      'from-blue-400 to-blue-600',
      'from-yellow-400 to-yellow-600',
      'from-green-400 to-green-600',
      'from-indigo-400 to-indigo-600',
      'from-rose-400 to-rose-600',
    ];

    const newObjects: FloatingObject[] = Array.from({ length: count }).map((_, i) => ({
      id: i,
      color: colors[i % colors.length],
      size: Math.random() * 100 + 60,
      duration: Math.random() * 20 + 20,
      delay: Math.random() * 5,
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));

    setObjects(newObjects);
  }, [count]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {objects.map((obj) => (
        <motion.div
          key={obj.id}
          className={`absolute rounded-3xl blur-3xl opacity-30 bg-gradient-to-br ${obj.color}`}
          style={{
            width: obj.size,
            height: obj.size,
            left: `${obj.x}%`,
            top: `${obj.y}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: obj.duration,
            delay: obj.delay,
            repeat: Infinity,
            repeatType: 'loop',
          }}
        />
      ))}
    </div>
  );
};

export default FloatingObjects;

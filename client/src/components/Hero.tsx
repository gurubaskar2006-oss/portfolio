import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingObjects from './FloatingObjects';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-20 md:pt-32 md:pb-32">
      {/* Floating background objects */}
      <FloatingObjects count={6} />

      <motion.div
        className="container relative z-10 max-w-4xl px-4 md:px-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Tag */}
        <motion.div variants={itemVariants} className="mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-sm">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-xs md:text-sm font-medium text-cyan-300 whitespace-nowrap">Available for Internships</span>
          </div>
        </motion.div>

        {/* Main heading */}
        <motion.div variants={itemVariants} className="mb-6 md:mb-8">
          <h1 className="text-5xl md:text-6xl lg:text-8xl font-bold leading-tight tracking-tight">
            <span className="block text-white">Guruprasad</span>
            <span className="block gradient-text">B.</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div variants={itemVariants} className="mb-8 md:mb-12">
          <p className="text-base md:text-lg lg:text-2xl text-gray-300 max-w-2xl leading-relaxed">
            Full Stack Developer & AI Engineer crafting elegant solutions at the intersection of code and intelligence.
          </p>
        </motion.div>

        {/* Tech stack tags */}
        <motion.div variants={itemVariants} className="mb-8 md:mb-12 flex flex-wrap gap-2 md:gap-3">
          {['FastAPI', 'MongoDB', 'Python', 'React', 'Gemini API', 'Docker'].map((tech) => (
            <motion.div
              key={tech}
              whileHover={{ scale: 1.05, y: -2 }}
              className="px-3 md:px-4 py-1.5 md:py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-xs md:text-sm font-medium text-gray-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors whitespace-nowrap"
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 md:gap-4">
          <Button
            size="lg"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold group text-sm md:text-base px-4 md:px-6 py-2 md:py-3"
          >
            View My Work
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-gray-600 hover:bg-gray-800/50 text-sm md:text-base px-4 md:px-6 py-2 md:py-3"
          >
            Get In Touch
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' as const }}
        >
          <div className="flex flex-col items-center gap-2 text-gray-500">
            <span className="text-xs font-medium">Scroll to explore</span>
            <div className="w-6 h-10 border border-gray-600 rounded-full flex items-start justify-center p-2">
              <motion.div
                className="w-1 h-2 bg-cyan-400 rounded-full"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatType: 'loop' as const }}
              />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import FloatingObjects from './FloatingObjects';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Event World',
      description: 'A fully deployed multi-role college event platform for Chennai handling discovery, registration, Razorpay payments, QR ticketing, Gemini AI chat, and real-time admin workflows across 12+ pages.',
      stack: ['FastAPI', 'MongoDB', 'JavaScript', 'JWT', 'Razorpay', 'Gemini API'],
      liveUrl: 'https://event-world.onrender.com',
      githubUrl: 'https://github.com/gurubaskar2006-oss/event_world',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      id: 2,
      title: 'Golden Hour Dispatch',
      description: 'An RL-based emergency ambulance dispatch simulation for Chennai\'s 108/102 network. Custom OpenEnv environment, 5-component reward function, Qwen2.5-72B LLM agent.',
      stack: ['Python', 'FastAPI', 'Docker', 'Reinforcement Learning', 'LLM', 'HuggingFace'],
      githubUrl: 'https://github.com/gurubaskar2006-oss/golden-hour-dispatch-system',
      liveUrl: 'https://huggingface.co/spaces/guruprasad2006/golden_env',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'AI Resume Analyzer',
      description: 'An AI-powered resume analysis tool accepting PDF, DOCX, TXT, and image inputs with OCR. Generates ATS score, keyword gap analysis, bullet rewrites, and mock interview questions.',
      stack: ['Python', 'Gemini API', 'OpenAI API', 'pypdf', 'Pillow', 'Vanilla JS'],
      color: 'from-orange-500 to-red-500',
      inDevelopment: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section className="relative py-16 md:py-24 px-4">
      <FloatingObjects count={5} />
      
      <div className="container max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl">
            Showcasing my best work in full-stack development, AI/ML, and system design.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid gap-6 md:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl md:rounded-2xl p-6 md:p-8 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden">
                {/* Gradient overlay on hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}
                />

                <div className="relative z-10">
                  {/* Project number */}
                  <div className="text-xs md:text-sm font-semibold text-cyan-400 mb-2 md:mb-3">
                    Project {project.id.toString().padStart(2, '0')}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold mb-3 md:mb-4 text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                    {project.description}
                  </p>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 md:px-3 py-1 rounded-full bg-gray-800/50 border border-gray-700 text-xs font-medium text-gray-300 hover:border-cyan-500/50 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  {!project.inDevelopment && (
                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-500/50 transition-all text-sm font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gray-800/50 border border-gray-700 text-gray-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-all text-sm font-medium"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </a>
                    </div>
                  )}

                  {project.inDevelopment && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/30 text-orange-300 text-sm font-medium">
                      <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                      In Development
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

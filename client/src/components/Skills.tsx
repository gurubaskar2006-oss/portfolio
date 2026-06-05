import { motion } from 'framer-motion';
import FloatingObjects from './FloatingObjects';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Languages',
      skills: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'SQL'],
    },
    {
      category: 'Backend',
      skills: ['FastAPI', 'REST APIs', 'Pydantic', 'JWT Auth', 'bcrypt', 'Razorpay'],
    },
    {
      category: 'Databases',
      skills: ['MongoDB Atlas', 'Motor async', 'Aggregation', 'Indexing', 'Transactions'],
    },
    {
      category: 'AI / ML',
      skills: ['Reinforcement Learning', 'LLM Integration', 'Generative AI', 'Prompt Engineering', 'RAG', 'Gemini API'],
    },
    {
      category: 'Cloud & DevOps',
      skills: ['Docker', 'Git', 'GitHub', 'Render', 'Cloudinary CDN', 'HuggingFace'],
    },
    {
      category: 'Concepts',
      skills: ['DSA', 'OOP', 'REST Architecture', 'RBAC', 'System Design'],
    },
  ];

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
      transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section className="relative py-16 md:py-24 px-4 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent">
      <FloatingObjects count={4} />
      
      <div className="container max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-12 md:mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            A comprehensive toolkit built through hands-on experience and continuous learning.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.category}
              variants={itemVariants}
              className="group"
            >
              <div className="h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50 rounded-xl md:rounded-2xl p-5 md:p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 backdrop-blur-sm">
                <h3 className="text-base md:text-lg font-semibold text-cyan-300 mb-3 md:mb-4 group-hover:text-cyan-200 transition-colors">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-2 md:px-3 py-1 md:py-1.5 rounded-lg bg-gray-800/50 border border-gray-700 text-xs md:text-sm text-gray-300 hover:border-cyan-500/50 hover:text-cyan-300 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="mt-12 md:mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 md:mb-8 text-center">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { emoji: '🍃', title: 'MongoDB Developer Path', issuer: 'MongoDB University' },
              { emoji: '🧠', title: 'Mastering LLMs', issuer: 'IBM India Research Lab' },
              { emoji: '🪟', title: 'Microsoft Learnathon', issuer: 'Microsoft' },
              { emoji: '📊', title: 'Statistical ML', issuer: 'ACE IEEE' },
              { emoji: '🐍', title: 'Python Basics', issuer: 'Dhaapps' },
            ].map((cert) => (
              <motion.div
                key={cert.title}
                whileHover={{ y: -4 }}
                className="p-4 md:p-5 rounded-lg md:rounded-xl bg-gray-800/30 border border-gray-700 hover:border-cyan-500/50 transition-all"
              >
                <div className="text-2xl md:text-3xl mb-2">{cert.emoji}</div>
                <h4 className="font-semibold text-white mb-1 text-sm md:text-base">{cert.title}</h4>
                <p className="text-xs md:text-sm text-gray-400">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

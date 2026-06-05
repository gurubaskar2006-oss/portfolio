import { motion } from 'framer-motion';
import RotatingCube from './RotatingCube';
import FloatingObjects from './FloatingObjects';

const About = () => {
  return (
    <section className="relative py-16 md:py-24 px-4">
      <FloatingObjects count={4} />
      
      <div className="container max-w-6xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left side - Image/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="relative h-64 md:h-96"
          >
            <div className="relative h-full rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 overflow-hidden group">
              <RotatingCube />
            </div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            viewport={{ once: true }}
            className="px-2 md:px-0"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 leading-tight">
              Builder first. <span className="gradient-text">Engineer always.</span>
            </h2>

            <div className="space-y-3 md:space-y-4 text-gray-300 leading-relaxed mb-6 md:mb-8 text-sm md:text-base">
              <p>
                I'm a 3rd-year CSE student from Chennai with a strong bias toward building. I work across backend architecture, database design, and applied AI/ML — learning by doing, not by waiting.
              </p>
              <p>
                I've independently built and deployed Event World — a full-featured college event platform with payments, AI chat, QR ticketing, and multi-role workflows — and Golden Hour Dispatch, a reinforcement learning simulation for emergency dispatch optimization.
              </p>
              <p>
                I'm looking for an internship where I can contribute meaningfully to real engineering problems, work alongside experienced developers, and grow fast inside a team.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-6">
              {[
                { number: '3', label: 'Projects Shipped' },
                { number: '8+', label: 'Certifications' },
                { number: '12+', label: 'Pages Built' },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -4 }}
                  className="p-3 md:p-4 rounded-lg bg-gray-800/30 border border-gray-700 hover:border-cyan-500/50 transition-all"
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-1 md:mb-2">{stat.number}</div>
                  <p className="text-xs md:text-sm text-gray-400 leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

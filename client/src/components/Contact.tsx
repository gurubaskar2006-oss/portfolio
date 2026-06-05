import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import FloatingObjects from './FloatingObjects';

const Contact = () => {
  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: 'gurubaskar2006@gmail.com',
      href: 'mailto:gurubaskar2006@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 6374663350',
      href: 'tel:+916374663350',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Guruprasad B',
      href: 'https://linkedin.com/in/guruprasad-b-74420135a',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'gurubaskar2006-oss',
      href: 'https://github.com/gurubaskar2006-oss',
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
      transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <section className="relative py-16 md:py-24 px-4 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent">
      <FloatingObjects count={5} />
      
      <div className="container max-w-4xl relative z-10">
        {/* Main heading */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 md:mb-6">
            Let's <span className="gradient-text">Build</span> Something
          </h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-6 md:mb-8">
            Open to internships, collaborations, and exciting opportunities
          </p>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                variants={itemVariants}
                whileHover={{ y: -4 }}
                className="group p-5 md:p-6 rounded-xl md:rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="p-2 md:p-3 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors flex-shrink-0">
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-cyan-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1 text-sm md:text-base">{link.label}</h3>
                    <p className="text-gray-400 group-hover:text-cyan-300 transition-colors text-xs md:text-sm break-all">
                      {link.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold px-6 md:px-8 py-2 md:py-3 text-sm md:text-base"
          >
            Start a Conversation
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

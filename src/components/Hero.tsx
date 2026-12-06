import { motion } from 'motion/react';
import {
  BookOpen,
  Bug,
  Code2,
  FlaskConical,
  Gamepad2,
  Monitor,
  ShieldCheck,
  Terminal,
} from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-gray-50 to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-80 h-80 bg-[#00A86B] rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#00A86B] rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
      </div>

      <div className="hero-ambient-icons" aria-hidden="true">
        <Gamepad2 className="hero-ambient-icon hero-ambient-icon--top-left" />
        <BookOpen className="hero-ambient-icon hero-ambient-icon--top-right" />
        <Monitor className="hero-ambient-icon hero-ambient-icon--bottom-left" />
        <Code2 className="hero-ambient-icon hero-ambient-icon--bottom-right" />
        <Bug className="hero-ambient-icon hero-ambient-icon--mid-left" />
        <FlaskConical className="hero-ambient-icon hero-ambient-icon--mid-right" />
        <Terminal className="hero-ambient-icon hero-ambient-icon--lower-left" />
        <ShieldCheck className="hero-ambient-icon hero-ambient-icon--lower-right" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-[#00A86B] to-green-600 p-1 mb-8">
              <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center">
                  <img
                    src="/img/avatar.jpg"
                    alt="Portrait of Nguyễn Quang Huy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="mb-4 flex flex-col items-center gap-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h1 className="text-black dark:text-white text-6xl font-bold">
              Nguyen Quang Huy
            </h1>
            <span className="text-[#00A86B] flex items-center gap-2">
              <span className="w-2 h-2 bg-[#00A86B] rounded-full animate-pulse"></span>
              Currently at Sonat Studio Game
            </span>
          </motion.div>

          <motion.div
            className="mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="inline-block px-6 py-2 bg-[#00A86B] text-white rounded-full">
              Game Tester
            </div>
          </motion.div>

          <motion.p
            className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Ensuring quality through precision and automation.
            <br />
            Dedicated to delivering flawless user experiences through meticulous testing and continuous improvement.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

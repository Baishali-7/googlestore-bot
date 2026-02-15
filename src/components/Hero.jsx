import { motion } from "framer-motion";
import { Bot, ArrowRight, Sparkles, BarChart3, Shield } from "lucide-react";

const Hero = () => {
  const features = [
    { icon: Sparkles, label: "AI Recommendations", color: "text-blue-600" },
    { icon: BarChart3, label: "Smart Compare", color: "text-red-600" },
    { icon: Shield, label: "Compatibility Check", color: "text-green-600" },
  ];

  return (
    <section className="relative overflow-hidden pt-24 pb-46 sm:pt-32 sm:pb-24 px-4 sm:px-6 lg:px-8">
      {/* Background decoration - pure Tailwind */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/3 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/10 text-blue-600 text-sm font-medium mb-8">
            <Bot className="w-4 h-4" />
            AI-Powered Shopping Assistant
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6"
        >
          <span className="inline-block">
            Meet{" "}
            <span className="bg-gradient-to-r from-blue-600 via-red-500 to-green-500 text-transparent bg-clip-text">
              GOOGLESTORE.BOT
            </span>
          </span>
          <br />
          <span className="text-gray-500 text-3xl sm:text-4xl lg:text-5xl font-semibold block mt-2">
            Your Smart Device Shopping Assistant
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto mb-10"
        >
          Buy Smarter. Compare Faster. Upgrade Confidently.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#recommender"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/25"
          >
            Find My Perfect Device
            <ArrowRight className="w-5 h-5" />
          </a>
          <a
            href="#compare"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-900 font-semibold text-lg hover:bg-gray-50 transition-colors"
          >
            Compare Devices
          </a>
          <a
            href="#compatibility"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-gray-200 text-gray-900 font-semibold text-lg hover:bg-gray-50 transition-colors"
          >
            Check Compatibility
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-8"
        >
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-gray-200 shadow-sm"
              >
                <IconComponent className={`w-5 h-5 ${feature.color}`} />
                <span className="font-medium text-sm text-gray-900">
                  {feature.label}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

import { motion } from "framer-motion";
import { Brain, ShieldCheck, Coins, Zap, Clock } from "lucide-react";

const values = [
  {
    icon: Brain,
    title: "Reduces Decision Fatigue",
    desc: "AI-powered recommendations eliminate guesswork",
    color: "text-google-blue",
    bg: "bg-google-blue/10",
  },
  {
    icon: ShieldCheck,
    title: "Prevents Wrong Purchases",
    desc: "Compatibility checks before you buy",
    color: "text-google-green",
    bg: "bg-google-green/10",
  },
  {
    icon: Coins,
    title: "Saves Money",
    desc: "Trade-in values and bundle discounts calculated instantly",
    color: "text-google-yellow",
    bg: "bg-google-yellow/10",
  },
  {
    icon: Zap,
    title: "Improves Compatibility",
    desc: "Ensure all devices work seamlessly together",
    color: "text-google-red",
    bg: "bg-google-red/10",
  },
  {
    icon: Clock,
    title: "Speeds Up Decisions",
    desc: "Compare specs in seconds, not hours",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

const ValueProposition = () => (
  <section className="section-padding bg-secondary/30">
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold mb-3">
          Why GOOGLESTORE.BOT?
        </h2>
        <p className="text-muted-foreground">
          Smart shopping automation that saves you time and money.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {values.map((v, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 hover:shadow-md transition-shadow"
          >
            <div
              className={`w-10 h-10 rounded-xl ${v.bg} flex items-center justify-center mb-4`}
            >
              <v.icon className={`w-5 h-5 ${v.color}`} />
            </div>
            <h3 className="font-bold mb-1">{v.title}</h3>
            <p className="text-sm text-muted-foreground">{v.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ValueProposition;

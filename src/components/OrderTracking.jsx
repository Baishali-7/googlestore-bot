import { useState } from "react";
import { motion } from "framer-motion";
import { Package, Check } from "lucide-react";

const steps = [
  { label: "Order Confirmed", emoji: "✅", date: "Feb 10, 2026" },
  { label: "Preparing", emoji: "📦", date: "Feb 11, 2026" },
  { label: "Shipped", emoji: "🚚", date: "Feb 12, 2026" },
  { label: "Out for Delivery", emoji: "🏠", date: "Feb 14, 2026" },
  { label: "Delivered", emoji: "🎉", date: "Feb 14, 2026" },
];

const OrderTracking = () => {
  const [currentStep, setCurrentStep] = useState(2);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
            <Package className="w-4 h-4" /> Order Tracking
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Track Your Order
          </h2>
          <p className="text-gray-500">Simulated order tracking dashboard</p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-gray-500">Order #GS-2026-0214</span>
            <span className="font-medium text-gray-900">
              📱 Pixel 9 Pro — 256GB
            </span>
          </div>

          {/* Progress bar */}
          <div className="relative h-2 rounded-full bg-gray-100 mb-8 mt-4">
            <motion.div
              className="absolute h-full rounded-full bg-gradient-to-r from-blue-500 via-green-500 to-yellow-500"
              initial={{ width: "0%" }}
              animate={{
                width: `${(currentStep / (steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.8 }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${
                  i <= currentStep ? "bg-blue-50" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    i < currentStep
                      ? "bg-green-500 text-white"
                      : i === currentStep
                      ? "bg-blue-500 text-white animate-pulse"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {i < currentStep ? <Check className="w-4 h-4" /> : s.emoji}
                </div>
                <div className="flex-1">
                  <p
                    className={`font-medium text-sm ${
                      i <= currentStep ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {s.label}
                  </p>
                  <p className="text-xs text-gray-400">{s.date}</p>
                </div>
                {i === currentStep && (
                  <span className="text-xs font-bold text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                    Current
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Simulate buttons */}
          <div className="flex gap-2 mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={() => setCurrentStep((p) => Math.max(0, p - 1))}
              disabled={currentStep === 0}
              className="flex-1 py-2 rounded-xl border-2 border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
            >
              ← Previous Step
            </button>
            <button
              onClick={() =>
                setCurrentStep((p) => Math.min(steps.length - 1, p + 1))
              }
              disabled={currentStep === steps.length - 1}
              className="flex-1 py-2 rounded-xl bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition-colors disabled:opacity-30 disabled:hover:bg-blue-500"
            >
              Next Step →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;

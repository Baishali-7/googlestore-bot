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
    <section id="tracking" className="px-4 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 text-blue-600 text-sm font-medium mb-4">
            <Package className="w-4 h-4" /> Order Tracking
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Track Your Order
          </h2>
          <p className="text-gray-600">Simulated order tracking dashboard</p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-2 text-sm">
            <span className="text-gray-600">Order #GS-2026-0214</span>
            <span className="font-medium text-gray-900">
              📱 Pixel 9 Pro — 256GB
            </span>
          </div>

          {/* Progress bar */}
          <div className="relative h-2 rounded-full bg-gray-100 mb-8 mt-4">
            <motion.div
              className="absolute h-full rounded-full bg-gradient-to-r from-blue-600 via-red-500 to-green-500"
              initial={{ width: "0%" }}
              animate={{
                width: `${(currentStep / (steps.length - 1)) * 100}%`,
              }}
              transition={{ duration: 0.8 }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-3 rounded-xl transition-colors ${
                  index <= currentStep ? "bg-blue-600/5" : ""
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                    index < currentStep
                      ? "bg-green-600 text-white"
                      : index === currentStep
                      ? "bg-blue-600 text-white animate-pulse"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {index < currentStep ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    step.emoji
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`font-medium text-sm ${
                      index <= currentStep ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {step.label}
                  </p>
                  <p className="text-xs text-gray-500">{step.date}</p>
                </div>
                {index === currentStep && (
                  <span className="text-xs font-bold text-blue-600 bg-blue-600/10 px-2 py-1 rounded-full">
                    Current
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Control buttons */}
          <div className="flex gap-2 mt-6 pt-4 border-t border-gray-200">
            <button
              onClick={() => setCurrentStep((prev) => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="flex-1 py-2 rounded-xl border-2 border-gray-200 text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-30 disabled:hover:bg-transparent text-gray-700"
            >
              ← Previous Step
            </button>
            <button
              onClick={() =>
                setCurrentStep((prev) => Math.min(steps.length - 1, prev + 1))
              }
              disabled={currentStep === steps.length - 1}
              className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-30 disabled:hover:bg-blue-600"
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

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronRight, RotateCcw } from "lucide-react";

// Sample device data - you can replace this with your actual data
const devices = [
  {
    id: 1,
    name: "Pixel 8 Pro",
    image: "📱",
    price: 999,
    description: "The ultimate Google phone with advanced AI capabilities",
    bestFor: ["Photography", "AI Features", "Productivity"],
    specs: { camera: 95, battery: 85, performance: 90, ai: 98, display: 92 },
  },
  {
    id: 2,
    name: "Pixel 8",
    image: "📱",
    price: 699,
    description: "Flagship features at a more accessible price",
    bestFor: ["Photography", "Entertainment", "Productivity"],
    specs: { camera: 90, battery: 88, performance: 85, ai: 92, display: 88 },
  },
  {
    id: 3,
    name: "Pixel 7a",
    image: "📱",
    price: 499,
    description: "Premium features in a budget-friendly package",
    bestFor: ["Photography", "Entertainment", "Fitness"],
    specs: { camera: 85, battery: 82, performance: 80, ai: 85, display: 82 },
  },
  {
    id: 4,
    name: "Pixel Tablet",
    image: "📟",
    price: 499,
    description: "A smart tablet that transforms with you",
    bestFor: ["Entertainment", "Smart Home", "Productivity"],
    specs: { camera: 75, battery: 90, performance: 85, ai: 80, display: 90 },
  },
  {
    id: 5,
    name: "Pixel Watch 2",
    image: "⌚",
    price: 349,
    description: "Advanced fitness tracking and health insights",
    bestFor: ["Fitness", "Productivity", "Smart Home"],
    specs: { camera: 0, battery: 70, performance: 75, ai: 78, display: 80 },
  },
  {
    id: 6,
    name: "Pixel Buds Pro",
    image: "🎧",
    price: 199,
    description: "Immersive sound with intelligent features",
    bestFor: ["Entertainment", "Fitness", "Productivity"],
    specs: { camera: 0, battery: 80, performance: 70, ai: 75, display: 0 },
  },
  {
    id: 7,
    name: "Nest Hub Max",
    image: "📺",
    price: 229,
    description: "Smart display with Google Assistant",
    bestFor: ["Smart Home", "Entertainment", "Productivity"],
    specs: { camera: 70, battery: 0, performance: 75, ai: 85, display: 85 },
  },
  {
    id: 8,
    name: "Nest Audio",
    image: "🔊",
    price: 99,
    description: "Smart speaker with rich sound",
    bestFor: ["Entertainment", "Smart Home", "Fitness"],
    specs: { camera: 0, battery: 0, performance: 70, ai: 82, display: 0 },
  },
];

const DeviceRecommender = () => {
  const [step, setStep] = useState("budget");
  const [budget, setBudget] = useState("");
  const [use, setUse] = useState("");
  const [preference, setPreference] = useState("");

  const budgetOptions = [
    { label: "Under $300", value: "low" },
    { label: "$300 – $800", value: "mid" },
    { label: "$800 – $1200", value: "high" },
    { label: "$1200+", value: "premium" },
  ];

  const useOptions = [
    { label: "📸 Photography", value: "Photography" },
    { label: "🎮 Gaming", value: "Gaming" },
    { label: "💼 Work & Productivity", value: "Productivity" },
    { label: "🏠 Smart Home", value: "Smart Home" },
    { label: "🏃 Fitness", value: "Fitness" },
    { label: "🎬 Entertainment", value: "Entertainment" },
  ];

  const prefOptions = [
    { label: "📷 Camera Quality", value: "camera" },
    { label: "🔋 Battery Life", value: "battery" },
    { label: "⚡ Performance", value: "performance" },
    { label: "🤖 AI Features", value: "ai" },
    { label: "📺 Display", value: "display" },
  ];

  const getRecommendation = () => {
    const maxPrice =
      budget === "low"
        ? 300
        : budget === "mid"
        ? 800
        : budget === "high"
        ? 1200
        : 99999;
    const minPrice =
      budget === "low"
        ? 0
        : budget === "mid"
        ? 300
        : budget === "high"
        ? 800
        : 1200;

    const scored = devices
      .filter((d) => d.price >= minPrice && d.price <= maxPrice)
      .map((d) => {
        let score = 0;
        if (preference === "camera") score = d.specs.camera;
        else if (preference === "battery") score = d.specs.battery;
        else if (preference === "performance") score = d.specs.performance;
        else if (preference === "ai") score = d.specs.ai;
        else if (preference === "display") score = d.specs.display;

        if (d.bestFor.some((b) => b.toLowerCase().includes(use.toLowerCase())))
          score += 20;
        return { device: d, score };
      })
      .sort((a, b) => b.score - a.score);

    return scored.length > 0 ? scored : null;
  };

  const reset = () => {
    setStep("budget");
    setBudget("");
    setUse("");
    setPreference("");
  };

  const renderStep = () => {
    switch (step) {
      case "budget":
        return (
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold mb-1 text-gray-900">
              What's your budget?
            </h3>
            <p className="text-sm text-gray-500 mb-6">Select a price range</p>
            <div className="grid grid-cols-2 gap-3">
              {budgetOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => {
                    setBudget(o.value);
                    setStep("use");
                  }}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left font-medium text-gray-900"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        );
      case "use":
        return (
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold mb-1 text-gray-900">
              Primary use case?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              What will you use this device for?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {useOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => {
                    setUse(o.value);
                    setStep("preference");
                  }}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left font-medium text-sm text-gray-900"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        );
      case "preference":
        return (
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold mb-1 text-gray-900">
              Top priority?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              What matters most to you?
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {prefOptions.map((o) => (
                <button
                  key={o.value}
                  onClick={() => {
                    setPreference(o.value);
                    setStep("result");
                  }}
                  className="p-4 rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all text-left font-medium text-sm text-gray-900"
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        );
      case "result": {
        const results = getRecommendation();
        const top = results?.[0];
        const alt = results?.[1];
        return (
          <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200">
            <h3 className="text-xl font-bold mb-1 text-gray-900">
              Your Perfect Match
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Based on your preferences
            </p>
            {top ? (
              <div className="space-y-4">
                <div className="p-6 rounded-xl bg-blue-50 border-2 border-blue-200">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-sm text-blue-600 font-semibold">
                        🏆 Best Match
                      </p>
                      <h4 className="text-2xl font-bold text-gray-900">
                        {top.device.image} {top.device.name}
                      </h4>
                    </div>
                    <span className="text-2xl font-bold text-blue-600">
                      ${top.device.price}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-4">
                    {top.device.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {top.device.bestFor.map((b) => (
                      <span
                        key={b}
                        className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-5 gap-2">
                    {Object.entries(top.device.specs)
                      .filter(([, v]) => v > 0)
                      .map(([k, v]) => (
                        <div key={k} className="text-center">
                          <div className="h-2 rounded-full bg-gray-200 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-blue-500"
                              style={{ width: `${v}%` }}
                            />
                          </div>
                          <p className="text-xs text-gray-500 mt-1 capitalize">
                            {k}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
                {alt && (
                  <div className="p-4 rounded-xl border border-gray-200">
                    <p className="text-sm text-gray-500 font-medium mb-1">
                      💡 Alternative
                    </p>
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold text-gray-900">
                        {alt.device.image} {alt.device.name}
                      </h4>
                      <span className="font-bold text-gray-900">
                        ${alt.device.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Save ${top.device.price - alt.device.price} with similar
                      features
                    </p>
                  </div>
                )}
                <button
                  onClick={reset}
                  className="flex items-center gap-2 text-sm text-blue-600 font-medium hover:underline mx-auto"
                >
                  <RotateCcw className="w-4 h-4" /> Start Over
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">
                  No devices match your criteria. Try adjusting your budget.
                </p>
                <button
                  onClick={reset}
                  className="flex items-center gap-2 mx-auto text-sm text-blue-600 font-medium hover:underline"
                >
                  <RotateCcw className="w-4 h-4" /> Start Over
                </button>
              </div>
            )}
          </div>
        );
      }
    }
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" /> AI Device Recommender
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Find Your Perfect Device
          </h2>
          <p className="text-gray-500">
            Answer 3 quick questions and our AI will match you with the ideal
            Google device.
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8 max-w-xs mx-auto">
          {["budget", "use", "preference", "result"].map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1">
              <div
                className={`w-3 h-3 rounded-full transition-colors ${
                  ["budget", "use", "preference", "result"].indexOf(step) >= i
                    ? "bg-blue-500"
                    : "bg-gray-200"
                }`}
              />
              {i < 3 && <ChevronRight className="w-3 h-3 text-gray-400" />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DeviceRecommender;

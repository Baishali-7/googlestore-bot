import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, X } from "lucide-react";

// Sample device data - you can replace this with your actual data
const devices = [
  {
    id: "1",
    name: "Pixel 8 Pro",
    image: "📱",
    price: 999,
    specs: { camera: 95, battery: 85, performance: 90, ai: 98, display: 92 },
    bestFor: ["Photography", "AI", "Productivity"],
  },
  {
    id: "2",
    name: "Pixel 8",
    image: "📱",
    price: 699,
    specs: { camera: 90, battery: 88, performance: 85, ai: 92, display: 88 },
    bestFor: ["Photography", "Entertainment", "Productivity"],
  },
  {
    id: "3",
    name: "Pixel 7a",
    image: "📱",
    price: 499,
    specs: { camera: 85, battery: 82, performance: 80, ai: 85, display: 82 },
    bestFor: ["Photography", "Fitness", "Entertainment"],
  },
  {
    id: "4",
    name: "Pixel Tablet",
    image: "📟",
    price: 499,
    specs: { camera: 75, battery: 90, performance: 85, ai: 80, display: 90 },
    bestFor: ["Entertainment", "Smart Home", "Productivity"],
  },
  {
    id: "5",
    name: "Pixel Watch 2",
    image: "⌚",
    price: 349,
    specs: { camera: 0, battery: 70, performance: 75, ai: 78, display: 80 },
    bestFor: ["Fitness", "Productivity", "Smart Home"],
  },
  {
    id: "6",
    name: "Pixel Buds Pro",
    image: "🎧",
    price: 199,
    specs: { camera: 0, battery: 80, performance: 70, ai: 75, display: 0 },
    bestFor: ["Entertainment", "Fitness", "Productivity"],
  },
  {
    id: "7",
    name: "Nest Hub Max",
    image: "📺",
    price: 229,
    specs: { camera: 70, battery: 0, performance: 75, ai: 85, display: 85 },
    bestFor: ["Smart Home", "Entertainment", "Productivity"],
  },
  {
    id: "8",
    name: "Nest Audio",
    image: "🔊",
    price: 99,
    specs: { camera: 0, battery: 0, performance: 70, ai: 82, display: 0 },
    bestFor: ["Entertainment", "Smart Home", "Fitness"],
  },
];

const specLabels = {
  camera: "📷 Camera",
  battery: "🔋 Battery",
  performance: "⚡ Performance",
  ai: "🤖 AI Features",
  display: "📺 Display",
};

const specColors = [
  "bg-blue-500",
  "bg-red-500",
  "bg-yellow-500",
  "bg-green-500",
  "bg-purple-500",
];

const ProductComparison = () => {
  const [selected, setSelected] = useState([]);
  const phoneDevices = devices.filter(
    (d) => d.specs.camera > 0 || d.specs.performance > 0
  );

  const toggle = (id) => {
    setSelected((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    );
  };

  const selectedDevices = devices.filter((d) => selected.includes(d.id));

  const getBestFor = (spec) => {
    if (selectedDevices.length < 2) return null;
    const best = selectedDevices.reduce((a, b) =>
      a.specs[spec] > b.specs[spec] ? a : b
    );
    return best.id;
  };

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-100 text-red-600 text-sm font-medium mb-4">
            <BarChart3 className="w-4 h-4" /> Smart Comparison
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Compare Devices Side-by-Side
          </h2>
          <p className="text-gray-500">
            Select up to 3 devices to compare specs and features.
          </p>
        </div>

        {/* Device selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {phoneDevices.map((d) => (
            <button
              key={d.id}
              onClick={() => toggle(d.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all ${
                selected.includes(d.id)
                  ? "border-blue-500 bg-blue-500 text-white"
                  : "border-gray-200 text-gray-700 hover:border-blue-300"
              }`}
            >
              {d.image} {d.name}
            </button>
          ))}
        </div>

        {selectedDevices.length >= 2 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200"
          >
            {/* Header */}
            <div
              className="grid gap-4"
              style={{
                gridTemplateColumns: `120px repeat(${selectedDevices.length}, 1fr)`,
              }}
            >
              <div />
              {selectedDevices.map((d) => (
                <div key={d.id} className="text-center relative">
                  <button
                    onClick={() => toggle(d.id)}
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  <div className="text-4xl mb-2">{d.image}</div>
                  <h4 className="font-bold text-sm text-gray-900">{d.name}</h4>
                  <p className="text-lg font-bold text-blue-600">${d.price}</p>
                </div>
              ))}
            </div>

            <div className="h-px bg-gray-200 my-6" />

            {/* Specs */}
            {Object.entries(specLabels).map(([key, label], i) => {
              const bestId = getBestFor(key);
              return (
                <div
                  key={key}
                  className="grid gap-4 items-center py-3"
                  style={{
                    gridTemplateColumns: `120px repeat(${selectedDevices.length}, 1fr)`,
                  }}
                >
                  <span className="text-sm font-medium text-gray-700">
                    {label}
                  </span>
                  {selectedDevices.map((d) => {
                    const val = d.specs[key];
                    if (val === 0)
                      return (
                        <span
                          key={d.id}
                          className="text-xs text-gray-400 text-center"
                        >
                          N/A
                        </span>
                      );
                    return (
                      <div key={d.id} className="space-y-1">
                        <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${val}%` }}
                            transition={{ duration: 0.8, delay: i * 0.1 }}
                            className={`h-full rounded-full ${specColors[i]} ${
                              bestId === d.id ? "opacity-100" : "opacity-60"
                            }`}
                          />
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500">
                            {val}/100
                          </span>
                          {bestId === d.id && (
                            <span className="text-[10px] font-bold text-orange-600 px-1.5 py-0.5 rounded bg-orange-100">
                              BEST
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}

            <div className="h-px bg-gray-200 my-6" />

            {/* Best For */}
            <div
              className="grid gap-4"
              style={{
                gridTemplateColumns: `120px repeat(${selectedDevices.length}, 1fr)`,
              }}
            >
              <span className="text-sm font-medium text-gray-700">
                Best For
              </span>
              {selectedDevices.map((d) => (
                <div key={d.id} className="flex flex-wrap gap-1">
                  {d.bestFor.map((b) => (
                    <span
                      key={b}
                      className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-medium"
                    >
                      {b}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <div className="text-center py-12 text-gray-500">
            Select at least 2 devices to start comparing
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductComparison;

import { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, ArrowRight } from "lucide-react";

// Sample device data - you can replace this with your actual data
const devices = [
  {
    id: "1",
    name: "Pixel 8 Pro",
    image: "📱",
    price: 999,
    category: "Phone",
    storage: ["128GB", "256GB", "512GB", "1TB"],
    tradeInValue: {
      Excellent: 550,
      Good: 450,
      Fair: 350,
      Poor: 200,
    },
  },
  {
    id: "2",
    name: "Pixel 8",
    image: "📱",
    price: 699,
    category: "Phone",
    storage: ["128GB", "256GB"],
    tradeInValue: {
      Excellent: 400,
      Good: 320,
      Fair: 250,
      Poor: 150,
    },
  },
  {
    id: "3",
    name: "Pixel 7a",
    image: "📱",
    price: 499,
    category: "Phone",
    storage: ["128GB"],
    tradeInValue: {
      Excellent: 280,
      Good: 220,
      Fair: 170,
      Poor: 100,
    },
  },
  {
    id: "4",
    name: "Pixel Tablet",
    image: "📟",
    price: 499,
    category: "Tablet",
    storage: ["128GB", "256GB"],
    tradeInValue: {
      Excellent: 250,
      Good: 200,
      Fair: 150,
      Poor: 80,
    },
  },
  {
    id: "5",
    name: "Pixel Watch 2",
    image: "⌚",
    price: 349,
    category: "Watch",
    storage: [],
    tradeInValue: {
      Excellent: 180,
      Good: 140,
      Fair: 100,
      Poor: 50,
    },
  },
  {
    id: "6",
    name: "Pixel Buds Pro",
    image: "🎧",
    price: 199,
    category: "Audio",
    storage: [],
    tradeInValue: {
      Excellent: 80,
      Good: 60,
      Fair: 40,
      Poor: 20,
    },
  },
];

const conditions = ["Excellent", "Good", "Fair", "Poor"];

const TradeInCalculator = () => {
  const [deviceId, setDeviceId] = useState("");
  const [storage, setStorage] = useState("");
  const [condition, setCondition] = useState("");

  const device = devices.find((d) => d.id === deviceId);
  const tradeInBase =
    device && condition ? device.tradeInValue[condition] || 0 : 0;
  const storageBonus =
    storage === "512GB"
      ? 50
      : storage === "1TB"
      ? 100
      : storage === "256GB"
      ? 20
      : 0;
  const tradeInValue = tradeInBase + storageBonus;

  const upgradeDevices = devices.filter(
    (d) => d.category === "Phone" && d.id !== deviceId
  );
  const showResult = device && condition;

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-sm font-medium mb-4">
            <DollarSign className="w-4 h-4" /> Trade-In Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Calculate Your Trade-In Value
          </h2>
          <p className="text-gray-500">
            See how much your current device is worth toward an upgrade.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-200 space-y-6">
          {/* Device */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Device
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {devices
                .filter(
                  (d) => d.category === "Phone" || d.category === "Tablet"
                )
                .map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      setDeviceId(d.id);
                      setStorage(d.storage[0] || "");
                    }}
                    className={`p-3 rounded-xl border-2 text-sm font-medium transition-all text-left ${
                      deviceId === d.id
                        ? "border-blue-500 bg-blue-50 text-gray-900"
                        : "border-gray-200 text-gray-700 hover:border-blue-300"
                    }`}
                  >
                    {d.image} {d.name}
                  </button>
                ))}
            </div>
          </div>

          {/* Storage */}
          {device && device.storage.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Storage Size
              </label>
              <div className="flex gap-2">
                {device.storage.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStorage(s)}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                      storage === s
                        ? "border-blue-500 bg-blue-50 text-gray-900"
                        : "border-gray-200 text-gray-700 hover:border-blue-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Condition */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Device Condition
            </label>
            <div className="grid grid-cols-4 gap-2">
              {conditions.map((c) => (
                <button
                  key={c}
                  onClick={() => setCondition(c)}
                  className={`py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                    condition === c
                      ? "border-green-500 bg-green-50 text-green-700"
                      : "border-gray-200 text-gray-700 hover:border-green-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 pt-4 border-t border-gray-200"
            >
              <div className="flex items-center justify-between p-4 rounded-xl bg-green-50">
                <div>
                  <p className="text-sm text-gray-500">
                    Estimated Trade-In Value
                  </p>
                  <p className="text-3xl font-bold text-green-600">
                    ${tradeInValue}
                  </p>
                </div>
                <DollarSign className="w-10 h-10 text-green-200" />
              </div>

              <div className="space-y-3">
                <p className="text-sm font-bold text-gray-900">
                  💰 Upgrade Options
                </p>
                {upgradeDevices.map((u) => {
                  const finalPrice = u.price - tradeInValue;
                  const monthly = Math.round(finalPrice / 24);
                  return (
                    <div
                      key={u.id}
                      className="flex items-center justify-between p-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-sm text-gray-900">
                          {u.image} {u.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          <span className="line-through">${u.price}</span>
                          <ArrowRight className="w-3 h-3 inline mx-1 text-gray-400" />
                          <span className="text-green-600 font-bold">
                            ${finalPrice}
                          </span>
                          <span className="ml-2 text-gray-500">
                            or ${monthly}/mo for 24 months
                          </span>
                        </p>
                      </div>
                      <span className="text-xs font-bold text-green-700 bg-green-100 px-2 py-1 rounded-full">
                        Save ${tradeInValue}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TradeInCalculator;

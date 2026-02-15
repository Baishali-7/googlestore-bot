import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Shield, CheckCircle2, AlertCircle } from "lucide-react";

const phoneTypes = ["Android", "iOS"];
const smartHomeDevices = [
  "Google Home",
  "Nest Thermostat",
  "Nest Camera",
  "Chromecast",
  "Nest Doorbell",
  "Nest Hub",
];
const googleServices = [
  "Gmail",
  "Google Drive",
  "Google Photos",
  "YouTube Premium",
  "Google One",
  "Google Fi",
];

const CompatibilityChecker = () => {
  const [phone, setPhone] = useState("");
  const [homeDevices, setHomeDevices] = useState([]);
  const [services, setServices] = useState([]);

  const toggleItem = (list, item, setter) => {
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const result = useMemo(() => {
    if (!phone) return null;

    let score = 0;
    const max = 100;
    const suggestions = [];
    const automations = [];

    // Phone compatibility
    if (phone === "Android") {
      score += 30;
      automations.push(
        "Seamless Google Assistant integration across all devices"
      );
    } else {
      score += 10;
      suggestions.push(
        "Switch to a Pixel phone for full ecosystem integration"
      );
    }

    // Home devices
    const homeScore = Math.min(homeDevices.length * 10, 30);
    score += homeScore;
    if (homeDevices.length === 0)
      suggestions.push("Add a Nest Hub for smart home control");
    if (homeDevices.includes("Google Home"))
      automations.push("Voice control for all connected devices");
    if (homeDevices.includes("Nest Thermostat"))
      automations.push("Auto-adjust temperature based on your routine");
    if (homeDevices.includes("Nest Camera"))
      automations.push("Smart alerts on your phone and Nest Hub");
    if (homeDevices.includes("Chromecast"))
      automations.push("Cast content from any device seamlessly");
    if (!homeDevices.includes("Chromecast"))
      suggestions.push("Add Chromecast for seamless streaming");

    // Services
    const serviceScore = Math.min(services.length * 7, 40);
    score += serviceScore;
    if (services.includes("Google Photos"))
      automations.push("Auto-backup photos from all Pixel devices");
    if (services.includes("Google One"))
      automations.push("Shared storage across all devices");
    if (!services.includes("Google One"))
      suggestions.push("Get Google One for unified cloud storage");
    if (!services.includes("YouTube Premium"))
      suggestions.push("YouTube Premium for ad-free viewing on all screens");

    score = Math.min(score, max);

    const addOns = [];
    if (!homeDevices.includes("Nest Hub")) addOns.push("Nest Hub Max");
    if (!homeDevices.includes("Google Home")) addOns.push("Google Home Mini");
    if (phone === "Android" && homeDevices.length > 0)
      addOns.push("Pixel Watch 3");

    return {
      score,
      suggestions: suggestions.slice(0, 3),
      automations: automations.slice(0, 4),
      addOns: addOns.slice(0, 3),
    };
  }, [phone, homeDevices, services]);

  const getScoreColor = (score) => {
    if (score >= 70) return "text-green-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreStroke = (score) => {
    if (score >= 70) return "#16a34a"; // green-600
    if (score >= 40) return "#ca8a04"; // yellow-600
    return "#dc2626"; // red-600
  };

  return (
    <section id="compatibility" className="px-4 py-16 sm:py-24">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-600/10 text-green-600 text-sm font-medium mb-4">
            <Shield className="w-4 h-4" /> Ecosystem Compatibility
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
            Check Your Compatibility
          </h2>
          <p className="text-gray-600">
            See how well your devices work together in the Google ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input side */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold mb-3 text-gray-900">📱 Phone Type</h3>
              <div className="flex gap-3">
                {phoneTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setPhone(type)}
                    className={`flex-1 py-3 rounded-xl font-medium border-2 transition-all ${
                      phone === type
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-gray-200 text-gray-700 hover:border-blue-600/50"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold mb-3 text-gray-900">
                🏠 Smart Home Devices
              </h3>
              <div className="flex flex-wrap gap-2">
                {smartHomeDevices.map((device) => (
                  <button
                    key={device}
                    onClick={() =>
                      toggleItem(homeDevices, device, setHomeDevices)
                    }
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all ${
                      homeDevices.includes(device)
                        ? "border-green-600 bg-green-600/10 text-green-600"
                        : "border-gray-200 text-gray-700 hover:border-green-600/50"
                    }`}
                  >
                    {device}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h3 className="font-bold mb-3 text-gray-900">
                ☁️ Google Services
              </h3>
              <div className="flex flex-wrap gap-2">
                {googleServices.map((service) => (
                  <button
                    key={service}
                    onClick={() => toggleItem(services, service, setServices)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 transition-all ${
                      services.includes(service)
                        ? "border-blue-600 bg-blue-600/10 text-blue-600"
                        : "border-gray-200 text-gray-700 hover:border-blue-600/50"
                    }`}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results side */}
          <div>
            {result ? (
              <motion.div
                key={`${phone}-${homeDevices.length}-${services.length}`}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6 sticky top-24"
              >
                {/* Score */}
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-32 h-32">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 128 128">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="8"
                      />
                      <motion.circle
                        cx="64"
                        cy="64"
                        r="56"
                        fill="none"
                        stroke={getScoreStroke(result.score)}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={`${(result.score / 100) * 352} 352`}
                        initial={{ strokeDasharray: "0 352" }}
                        animate={{
                          strokeDasharray: `${(result.score / 100) * 352} 352`,
                        }}
                        transition={{ duration: 1 }}
                      />
                    </svg>
                    <span
                      className={`absolute text-3xl font-bold ${getScoreColor(
                        result.score
                      )}`}
                    >
                      {result.score}%
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">
                    Compatibility Score
                  </p>
                </div>

                {result.addOns.length > 0 && (
                  <div>
                    <h4 className="font-bold text-sm mb-2 text-gray-900">
                      🛒 Recommended Add-ons
                    </h4>
                    <div className="space-y-2">
                      {result.addOns.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm p-2 rounded-lg bg-blue-600/5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {result.suggestions.length > 0 && (
                  <div>
                    <h4 className="font-bold text-sm mb-2 text-gray-900">
                      💡 Suggestions
                    </h4>
                    <div className="space-y-2">
                      {result.suggestions.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm p-2 rounded-lg bg-yellow-600/5"
                        >
                          <AlertCircle className="w-4 h-4 text-yellow-600 shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {result.automations.length > 0 && (
                  <div>
                    <h4 className="font-bold text-sm mb-2 text-gray-900">
                      ⚡ Automation Benefits
                    </h4>
                    <div className="space-y-2">
                      {result.automations.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm p-2 rounded-lg bg-green-600/5"
                        >
                          <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center text-gray-600 py-20 border border-gray-200 shadow-sm sticky top-24">
                <Shield className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Select your phone type to start checking compatibility</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompatibilityChecker;

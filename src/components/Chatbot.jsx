import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send } from "lucide-react";

const quickReplies = [
  "Find me a phone under $800",
  "Compare Pixel 9 vs Pixel 9 Pro",
  "What's my trade-in value?",
  "Check my ecosystem compatibility",
];

const botResponses = {
  "Find me a phone under $800":
    "Great choice! I'd recommend the **Pixel 9** at $799 — it has excellent AI features, an all-day battery, and a fantastic camera. Head to our Recommender tool above for a personalized match! 🎯",
  "Compare Pixel 9 vs Pixel 9 Pro":
    "The Pixel 9 Pro has a superior camera (95 vs 85), better performance, and more storage options, but costs $200 more. Use our Compare tool above for a full side-by-side breakdown! 📊",
  "What's my trade-in value?":
    "Trade-in values depend on your device model and condition. A Pixel 9 Pro in excellent condition can get you up to $450! Check our Trade-In Calculator above for an exact estimate. 💰",
  "Check my ecosystem compatibility":
    "I can help with that! Use our Ecosystem Compatibility Checker above to see how well your devices work together. Select your phone, smart home devices, and Google services to get a compatibility score! 🔗",
};

const FloatingAssistant = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hi! 👋 I'm your GOOGLESTORE.BOT assistant. How can I help you find the perfect Google device today?",
    },
  ]);
  const [input, setInput] = useState("");

  const send = (text) => {
    setMessages((prev) => [...prev, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      const response =
        botResponses[text] ||
        "I'd love to help! Try using one of the interactive tools above, or click a quick reply below for guidance. 😊";
      setMessages((prev) => [...prev, { from: "bot", text: response }]);
    }, 600);
  };

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30 flex items-center justify-center hover:scale-105 transition-transform"
      >
        {open ? <X className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
        {!open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] sm:w-[380px] max-h-[500px] flex flex-col rounded-2xl bg-white border border-gray-200 shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-blue-600 text-white flex items-center gap-3">
              <Bot className="w-5 h-5" />
              <div>
                <p className="font-bold text-sm">GOOGLESTORE.BOT</p>
                <p className="text-xs text-blue-100">
                  Your AI Shopping Assistant
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[300px] bg-gray-50">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.from === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                      message.from === "user"
                        ? "bg-blue-600 text-white rounded-br-md"
                        : "bg-white text-gray-800 rounded-bl-md border border-gray-200 shadow-sm"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick replies */}
            <div className="px-4 py-2 bg-white flex flex-wrap gap-1.5 border-t border-gray-100">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => send(reply)}
                  className="px-3 py-1.5 rounded-full border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-gray-200 bg-white flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && input.trim() && send(input.trim())
                }
                placeholder="Ask me anything..."
                className="flex-1 text-sm bg-gray-100 rounded-full px-4 py-2 outline-none focus:ring-2 focus:ring-blue-600/20 focus:bg-white transition-colors placeholder:text-gray-500"
              />
              <button
                onClick={() => input.trim() && send(input.trim())}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:hover:bg-blue-600"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingAssistant;

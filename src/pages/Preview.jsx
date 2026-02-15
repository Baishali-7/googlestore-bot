import React from "react";
import Header from "../components/Navbar";
import Hero from "../components/Hero";
import DeviceRecommender from "../components/Device";
import LocationFinder from "../components/Location";
import OrderTracking from "../components/Order";
import ProductComparison from "../components/Comparison";
import TradeInCalculator from "../components/Calculator";
import CompatibilityChecker from "../components/Compatibility";
import ValueProposition from "../components/Why";
import FloatingAssistant from "../components/Chatbot";
import Footer from "../components/Footer";

const Preview = () => {
  return (
    <div>
      <Header />
      <Hero />
      <ValueProposition />
      <DeviceRecommender />
      <OrderTracking />
      <ProductComparison />
      <TradeInCalculator />
      <CompatibilityChecker />
      <OrderTracking />
      <Footer />
      <FloatingAssistant />
    </div>
  );
};

export default Preview;

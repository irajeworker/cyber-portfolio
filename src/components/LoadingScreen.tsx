"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isComplete, setIsComplete] = useState<boolean>(false);

  const lines = [
    "BIOS v2.0.4 LOADING...",
    "INITIALIZING NEURAL INTERFACE...",
    "LOADING THREAT DATABASE 100%",
    "ESTABLISHING SECURE CONNECTION...",
    "BYPASSING FIREWALL... SUCCESS",
    "SCANNING PERIMETER... CLEAR",
    "ACCESS GRANTED WELCOME OPERATOR",
  ];

  useEffect(() => {
    if (currentStep < lines.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 380);
      return () => clearTimeout(timer);
    } else {
      setIsComplete(true);
      const completeTimer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(completeTimer);
    }
  }, [currentStep, lines.length, onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-cyber-dark z-50 flex flex-col items-center justify-center p-4"
        >
          <div className="text-cyber-green font-mono text-lg mb-8 text-center">
            {lines.map((line, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.3 }}
                className="mb-2"
              >
                {line}
              </motion.div>
            ))}
          </div>
          <div className="w-full max-w-md bg-gray-800 rounded-full h-2.5 overflow-hidden">
            <motion.div
              className="h-full bg-cyber-green"
              initial={{ width: "0%" }}
              animate={{ width: `${((currentStep + 1) / lines.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

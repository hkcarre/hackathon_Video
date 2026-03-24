import { motion } from "motion/react";

export const Orb = ({ size = "md", className = "" }: { size?: "sm" | "md" | "lg" | "xl", className?: string }) => {
  const sizes = {
    sm: "w-24 h-24",
    md: "w-48 h-48",
    lg: "w-64 h-64",
    xl: "w-96 h-96"
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className={`${sizes[size]} rounded-full bg-gradient-to-br from-criteo-blue to-navy-light orb-glow animate-pulse-slow relative z-10`}
      />
      <div className={`absolute ${sizes[size]} rounded-full bg-criteo-blue/20 blur-3xl animate-pulse`} />
    </div>
  );
};

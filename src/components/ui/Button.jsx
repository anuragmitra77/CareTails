import { motion } from "framer-motion";

const Button = ({ 
  children, 
  variant = "primary", 
  size = "md", 
  className = "", 
  ...props 
}) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`
      font-semibold shadow-lg transition-all duration-300 flex items-center gap-2 rounded-lg
      ${size === "lg" ? "px-8 py-4 text-lg" : "px-6 py-3"}
      ${
        variant === "primary"
          ? "bg-pink-500 text-white hover:bg-pink-600 hover:shadow-pink-500/25"
          : "border-2 border-pink-300 text-pink-600 hover:bg-pink-50"
      }
      ${className}
    `}
    {...props}
  >
    {children}
  </motion.button>
);

export default Button;

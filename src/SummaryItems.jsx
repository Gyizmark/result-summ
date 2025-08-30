import { motion } from "framer-motion";

const SummaryItem = ({ name, score, color, icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.5 }}
      className={`flex justify-between items-center rounded-lg px-3 py-2 sm:px-5 sm:py-3 ${color}`}
    >
      <div className="flex items-center gap-2">
        {icon}
        <span className="font-medium">{name}</span>
      </div>
      <p className="text-darkGrayBlue font-bold">
        {score}/<span className="text-gray-400">100</span>
      </p>
    </motion.div>
  );
};

export default SummaryItem;

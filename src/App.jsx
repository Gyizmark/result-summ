import { motion } from "framer-motion";
import SummaryItem from "./SummaryItems";

const categories = [
  {
    name: "Reaction",
    score: 80,
    color: "text-lightRed bg-red-50",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none">
        <path
          stroke="#F55"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.25"
          d="M10.833 8.333V2.5l-6.666 9.167h5V17.5l6.666-9.167h-5Z"
        />
      </svg>
    ),
  },
  {
    name: "Memory",
    score: 92,
    color: "text-orangeyYellow bg-orange-50",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path stroke="#FFB21E" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M5.833 11.667a2.5 2.5 0 1 0 .834 4.858"/><path stroke="#FFB21E" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M3.553 13.004a3.333 3.333 0 0 1-.728-5.53m.025-.067a2.083 2.083 0 0 1 2.983-2.824m.199.054A2.083 2.083 0 1 1 10 3.75v12.917a1.667 1.667 0 0 1-3.333 0M10 5.833a2.5 2.5 0 0 0 2.5 2.5m1.667 3.334a2.5 2.5 0 1 1-.834 4.858"/><path stroke="#FFB21E" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M16.447 13.004a3.334 3.334 0 0 0 .728-5.53m-.025-.067a2.083 2.083 0 0 0-2.983-2.824M10 3.75a2.085 2.085 0 0 1 2.538-2.033 2.084 2.084 0 0 1 1.43 2.92m-.635 12.03a1.667 1.667 0 0 1-3.333 0"/></svg>
    ),
  },
  {
    name: "Verbal",
    score: 61,
    color: "text-greenTeal bg-green-50",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path stroke="#00BB8F" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M7.5 10h5M10 18.333A8.333 8.333 0 1 0 1.667 10c0 1.518.406 2.942 1.115 4.167l-.699 3.75 3.75-.699A8.295 8.295 0 0 0 10 18.333Z"/></svg>
    ),
  },
  {
    name: "Visual",
    score: 73,
    color: "text-cobaltBlue bg-blue-50",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 20 20"><path stroke="#1125D6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M10 11.667a1.667 1.667 0 1 0 0-3.334 1.667 1.667 0 0 0 0 3.334Z"/><path stroke="#1125D6" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.25" d="M17.5 10c-1.574 2.492-4.402 5-7.5 5s-5.926-2.508-7.5-5C4.416 7.632 6.66 5 10 5s5.584 2.632 7.5 5Z"/></svg>
    ),
  },
];

export default function App() {
  return (
    <div className="w-full max-w-[740px] bg-white grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 rounded-xl shadow-lg">
      <div className="bg-gradient-to-b from-lightSlateBlue to-lightRoyalBlue rounded-b-xl xl:rounded-l-xl sm:rounded-l-xl flex flex-col items-center px-12">
        <h1 className="text-white text-center my-8">Your Result</h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-36 h-36 flex items-center justify-center flex-col mb-8 bg-gradient-to-b from-violetBlue to-persianBlue rounded-full "
        >
          <h2 className="text-5xl text-white font-bold">76</h2>
          <p className="text-lightLavender">of 100</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-center"
        >
          <h1 className="text-white font-bold text-xl mb-2">Great</h1>
          <p className="text-white px-5">
            You scored higher than 65% of the people who have taken these tests.
          </p>
        </motion.div>
      </div>

      {/* RIGHT: Summary */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="px-8 py-8"
      >
        <h1 className="mb-6 font-bold">Summary</h1>
        <div className="flex mb-4 flex-col gap-3 sm:gap-4">
          {categories.map((c, i) => (
            <SummaryItem
              key={c.name}
              name={c.name}
              score={c.score}
              color={c.color}
              icon={c.icon}
              delay={0.2 * (i + 1)}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-b from-darkGrayBlue to-darkGrayBlue hover:from-lightSlateBlue hover:to-lightRoyalBlue my-8 text-white px-4 py-2 rounded-full w-full font-bold"
        >
          Continue
        </motion.button>
      </motion.div>
    </div>
  );
}

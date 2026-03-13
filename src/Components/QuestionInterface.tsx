import { useState } from "react";
import capsula from "../assets/CapsulaPill.png";
import round from "../assets/roundPlii.png";
import square from "../assets/squarePill.png";
import oval from "../assets/ovalPill.png";

export default function PillShapeSelector() {
  const [selected, setSelected] = useState("Round");

  // 🔥 Dynamic progress
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const progressWidth = (currentStep / totalSteps) * 100;

  const shapes = [
    { name: "Round", img: oval },
    { name: "Oval", img: capsula },
    { name: "Capsule", img: square },
    { name: "Square", img: round },
  ];

  return (
    <div className="w-full min-h-screen bg-white p-4 flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button className="text-xl">✖</button>
        <h2 className="text-lg font-semibold">Medicine Identifier</h2>
      </div>

      {/* ⭐ Dynamic Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-sm text-gray-600 mb-1">
          <span>Step {currentStep} of {totalSteps}</span>
        </div>

        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${progressWidth}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <h1 className="text-2xl font-bold mt-6">What shape is the pill?</h1>

      {/* Shape options */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {shapes.map((s) => (
          <button
            key={s.name}
            onClick={() => setSelected(s.name)}
            className={`flex flex-col items-center justify-center p-6 rounded-xl border text-center transition-all shadow-sm 
              ${selected === s.name ? "border-green-600 bg-green-50" : "border-gray-200 bg-gray-50"}`}
          >
            <img src={s.img} alt={s.name} className="w-16 h-16 mb-2" />
            <span className="font-medium">{s.name}</span>
          </button>
        ))}
      </div>

      {/* Buttons */}
      <div className="mt-auto flex justify-between items-center pt-6">
        <button
          className="px-6 py-3 rounded-lg border bg-gray-100"
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
        >
          Back
        </button>

        <button
          className="px-8 py-3 rounded-lg bg-blue-600 text-white font-semibold shadow"
          onClick={() => setCurrentStep((prev) => Math.min(totalSteps, prev + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}

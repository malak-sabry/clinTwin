import { useState } from "react";
import { Trash2, Plus, ChevronLeft, Search } from "lucide-react";

const DrugInput = () => {
  const [medications, setMedications] = useState(["Aspirin", "Congestal"]);

  const recent = ["Panadol", "Augmentin", "Cetal"];
  const common = ["Panadol Extra", "Feldene", "Amrizole"];

  const removeMed = (name: string) =>
    setMedications(medications.filter((m) => m !== name));

  return (
    <div className="max-w-sm mx-auto bg-white h-screen p-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <ChevronLeft className="w-5 h-5" />
        <h2 className="text-lg font-semibold">Drug Interaction Checker</h2>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Enter drug name (e.g., Panadol)"
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:outline-none"
        />
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Add at least two medications to check for interactions.
      </p>

      {/* Your Medications */}
      <h3 className="mt-5 font-semibold">Your Medications ({medications.length})</h3>

      <div className="mt-2 space-y-3">
        {medications.map((med) => (
          <div
            key={med}
            className="flex items-center justify-between bg-gray-100 px-4 py-3 rounded-xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-200" />
              <span>{med}</span>
            </div>

            <Trash2
              className="text-red-500 cursor-pointer"
              onClick={() => removeMed(med)}
            />
          </div>
        ))}
      </div>

      {/* Recently Added */}
      <h3 className="mt-6 font-semibold">Recently Added</h3>
      <div className="flex gap-2 mt-2 flex-wrap">
        {recent.map((item) => (
          <span
            key={item}
            className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
          >
            {item}
          </span>
        ))}
      </div>

      {/* Common Medications */}
      <h3 className="mt-6 font-semibold">Common Medications</h3>
      <div className="space-y-3 mt-2">
        {common.map((item) => (
          <div
            key={item}
            className="flex items-center justify-between border px-4 py-3 rounded-xl"
          >
            <span>{item}</span>
            <Plus className="text-blue-600 cursor-pointer" />
          </div>
        ))}
      </div>

      {/* Button */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-xl mt-6 text-lg">
        Check for Interactions
      </button>
    </div>
  );
};

export default DrugInput;

// src/components/common/ChartTab.tsx
import { useEffect, useState } from "react";

type ChartMode = "monthly" | "quarterly" | "yearly";

type ChartTabProps = {
  onChange?: (mode: ChartMode) => void;
  value?: ChartMode; // optional controlled value
};

const ChartTab: React.FC<ChartTabProps> = ({ onChange, value }) => {
  const [selected, setSelected] = useState<ChartMode>(value ?? "monthly");

  // sync if parent controls the value prop
  useEffect(() => {
    if (value) setSelected(value);
  }, [value]);

  const handleSelect = (mode: ChartMode) => {
    setSelected(mode);
    if (onChange) onChange(mode);
  };

  const getButtonClass = (option: ChartMode) =>
    selected === option
      ? "shadow-theme-xs text-gray-900 dark:text-white bg-white dark:bg-gray-800"
      : "text-gray-500 dark:text-gray-400";

  return (
    <div className="flex items-center gap-0.5 rounded-lg bg-gray-100 p-0.5 dark:bg-gray-900">
      <button
        onClick={() => handleSelect("monthly")}
        className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm ${getButtonClass(
          "monthly"
        )}`}
      >
        Monthly
      </button>

      <button
        onClick={() => handleSelect("quarterly")}
        className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm ${getButtonClass(
          "quarterly"
        )}`}
      >
        Quarterly
      </button>

      <button
        onClick={() => handleSelect("yearly")}
        className={`px-3 py-2 font-medium w-full rounded-md text-theme-sm ${getButtonClass(
          "yearly"
        )}`}
      >
        Annually
      </button>
    </div>
  );
};

export default ChartTab;

import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FaSpinner } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";
import { MdLoop } from "react-icons/md";

type LoaderType =
  | "spinner1"
  | "spinner2"
  | "spinner3"
  | "spinner4"
  | "dots"
  | "bars"
  | "ripple";

interface LoaderProps {
  type?: LoaderType;
  size?: number;
  color?: string;
}

const Loader: React.FC<LoaderProps> = ({
  type = "spinner1",
  size = 40,
  color = "black",
}) => {
  const iconSpinClass = "animate-spin duration-[1200ms]"; // smooth spin

  const loaders: Record<LoaderType, React.ReactElement> = {
    spinner1: (
      <ImSpinner2 className={iconSpinClass} size={size} color={color} />
    ),
    spinner2: <FaSpinner className={iconSpinClass} size={size} color={color} />,
    spinner3: (
      <AiOutlineLoading3Quarters
        className={iconSpinClass}
        size={size}
        color={color}
      />
    ),
    spinner4: <MdLoop className={iconSpinClass} size={size} color={color} />,

    dots: (
      <div className="flex gap-2">
        <span
          className="w-3 h-3 rounded-full animate-bounce"
          style={{ backgroundColor: color }}
        />
        <span
          className="w-3 h-3 rounded-full animate-bounce [animation-delay:-0.2s]"
          style={{ backgroundColor: color }}
        />
        <span
          className="w-3 h-3 rounded-full animate-bounce [animation-delay:-0.4s]"
          style={{ backgroundColor: color }}
        />
      </div>
    ),

    bars: (
      <div className="flex gap-1 items-end">
        <span
          className="w-1.5 h-5 animate-pulse"
          style={{ backgroundColor: color }}
        />
        <span
          className="w-1.5 h-8 animate-pulse [animation-delay:-0.2s]"
          style={{ backgroundColor: color }}
        />
        <span
          className="w-1.5 h-6 animate-pulse [animation-delay:-0.4s]"
          style={{ backgroundColor: color }}
        />
      </div>
    ),

    ripple: (
      <div
        className="relative flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <div
          className="absolute rounded-full animate-ping"
          style={{
            width: size,
            height: size,
            backgroundColor: color,
            opacity: 0.5,
          }}
        ></div>
        <div
          className="rounded-full"
          style={{
            width: size / 2,
            height: size / 2,
            backgroundColor: color,
          }}
        ></div>
      </div>
    ),
  };

  return (
    <div className="flex items-center justify-center py-10">
      {loaders[type]}
    </div>
  );
};

export default Loader;

import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { useEffect, useRef, useState } from "react";
import type { SortMenuProps } from "../interfaces/globalTypes";

export function SortMenu({
  options: initialOptions,
  onSelect,
  buttonClassName = "",
  menuItemClassName = "",
  menuClassName = "",
  buttonLabel = "Sort",
  className = "",
  align = "right",
  withChevron = true,
  disabled = false,
}: SortMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState(initialOptions);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => !disabled && setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleSelect = (value: string) => {
    const updatedOptions = options.map((option) => ({
      ...option,
      current: option.value === value,
    }));

    setOptions(updatedOptions);
    onSelect(value);
    closeMenu();
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const alignmentClasses = align === "left" ? "left-0" : "right-0";

  return (
    <div className={`relative inline-block text-sm ${className}`} ref={menuRef}>
      <button
        type="button"
        onClick={toggleMenu}
        disabled={disabled}
        className={`flex items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2 text-gray-700 transition-colors hover:border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${buttonClassName} ${
          disabled ? "cursor-not-allowed opacity-70" : ""
        } ${isOpen ? "border-gray-300 bg-gray-50" : ""}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="whitespace-nowrap">{buttonLabel}</span>
        {withChevron && (
          <ChevronDownIcon
            className={`h-4 w-4 text-gray-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </button>

      {isOpen && (
        <div
          className={`absolute z-50 mt-1 w-56 origin-top-right divide-y divide-gray-100 rounded-md border border-gray-200 bg-white shadow-lg transition-opacity ${alignmentClasses} ${menuClassName}`}
          role="menu"
        >
          <div className="py-1">
            {options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleSelect(option.value)}
                className={`flex w-full items-center justify-between px-4 py-2 text-left text-gray-700 transition-colors hover:bg-gray-50 ${menuItemClassName} ${
                  option.current ? "bg-blue-50 text-blue-600" : ""
                }`}
                role="menuitem"
              >
                <div className="flex items-center gap-2">
                  {option.icon}
                  <span>{option.name}</span>
                </div>
                {option.current && <CheckIcon className="h-4 w-4" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
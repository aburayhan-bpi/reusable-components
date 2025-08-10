export interface SortOption {
  name: string;
  value: string;
  current?: boolean;
  icon?: React.ReactNode; // Optional icon for each option
}

export interface SortMenuProps {
  options: SortOption[];
  onSelect: (value: string) => void;
  buttonClassName?: string;
  menuItemClassName?: string;
  menuClassName?: string;
  buttonLabel?: string | React.ReactNode;
  className?: string;
  align?: 'left' | 'right';
  withChevron?: boolean;
  disabled?: boolean;
}
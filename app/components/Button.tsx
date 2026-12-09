"use client";

import { IconType } from "react-icons";

interface ButtonProps {
  label: string;
  disabled?: boolean;
  outline?: boolean;
  small?: boolean;
  custom?: string;
  icon?: IconType;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button: React.FC<ButtonProps> = ({
  label,
  disabled,
  outline,
  small,
  custom,
  icon: Icon,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-xl border transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 ${
        outline
          ? "border-[#E5E7EB] bg-white text-[#18181B] hover:border-[#2D5A43] hover:text-[#2D5A43]"
          : "border-[#2D5A43] bg-[#2D5A43] text-white hover:bg-[#234735]"
      } ${
        small ? "px-3 py-1.5 text-sm font-medium" : "px-5 py-3 text-sm font-semibold"
      } ${custom ?? ""}`}
    >
      {Icon && <Icon size={20} />}
      <span>{label}</span>
    </button>
  );
};

export default Button;

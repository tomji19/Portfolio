const VARIANTS = {
  primary:
    "text-white bg-white/10 border border-white/20 hover:bg-[#d4a30f] hover:text-black hover:border-[#d4a30f]",
  secondary:
    "text-[#d4a30f] bg-white/10 border border-[#d4a30f]/35 hover:bg-[#d4a30f] hover:text-black hover:border-[#d4a30f]",
  tab: "!rounded-none border-0 border-b-2 border-transparent text-white/70 hover:text-white",
  "tab-active":
    "!rounded-none border-0 border-b-2 border-[#d4a30f] text-[#d4a30f] bg-transparent",
  ghost:
    "text-white bg-white/10 border border-white/20 hover:bg-[#d4a30f] hover:text-black hover:border-[#d4a30f]",
  disabled:
    "text-white/40 bg-white/5 border border-white/10 cursor-not-allowed",
  icon: "rounded-full text-white bg-white/10 border border-white/20 hover:bg-[#d4a30f] hover:text-black hover:border-[#d4a30f]",
};

const SIZES = {
  sm: "px-8 py-[0.8rem] text-sm",
  md: "px-[3.75rem] py-4 text-sm sm:text-base",
  lg: "px-[4.5rem] py-[1.2rem] text-[1.3rem]",
  tab: "px-5 py-4 sm:px-6 text-[1.25125rem] sm:text-[1.43rem]",
  icon: "p-0",
  "icon-sm": "h-8 w-8",
  "icon-md": "h-9 w-9 sm:h-10 sm:w-10",
};

const BASE =
  "inline-flex items-center justify-center text-center font-[BebasNeue] font-normal leading-none tracking-[0.08em] rounded-md cursor-pointer [text-shadow:none] transition-colors duration-200 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4a30f] disabled:pointer-events-none";

export default function Button({
  as: Tag = "button",
  variant = "primary",
  size = "md",
  withArrow,
  className = "",
  children,
  ...o
}) {
  const sizeKey =
    variant === "tab" || variant === "tab-active"
      ? "tab"
      : variant === "icon"
        ? size === "sm"
          ? "icon-sm"
          : "icon-md"
        : size;
  return (
    <Tag
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[sizeKey]} ${className}`}
      {...o}
    >
      {children}
    </Tag>
  );
}

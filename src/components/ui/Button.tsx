import clsx from "clsx";

export function Button({
  variant = "primary",
  size = "md",
  onClick,
  className,
  children,
  id,
}) {
  const variantClasses = {
    primary:
      "bg-[var(--primary-color)] text-white !box-border !border-3 !border-solid !border-[var(--primary-color)]",
    outline:
      "bg-none text-white border-3 border-[var(--primary-color)] hover:bg-[var(--primary-color)]",
  };

  const sizeClasses = {
    sm: "text-sm px-3 py-1",
    md: "text-sm px-10 py-4",
    lg: "text-lg px-5 py-3",
  };

  const base =
    "rounded-full cursor-pointer transition duration-150 flex items-center justify-center uppercase font-bold";

  return (
    <button
      id={id}
      onClick={onClick}
      className={clsx(className, base, variantClasses[variant], sizeClasses[size])}
    >
      {children}
    </button>
  );
}

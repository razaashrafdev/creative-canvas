import { Link, type LinkProps } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ghost" | "outline";

const base =
  "relative inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-300 will-change-transform";
const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-accent [box-shadow:var(--shadow-glow)]",
  ghost:
    "border border-border-strong text-foreground hover:bg-primary/10 hover:border-primary",
  outline:
    "border border-primary text-primary hover:bg-primary hover:text-primary-foreground",
};

function useMagnet() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 250, damping: 20, mass: 0.4 });
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };
  return { ref, sx, sy, onMove, onLeave };
}

export function MagneticLink({
  to,
  children,
  variant = "primary",
  withArrow = true,
  className,
  ...rest
}: {
  to: LinkProps["to"];
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
} & Omit<LinkProps, "to" | "children" | "className">) {
  const { ref, sx, sy, onMove, onLeave } = useMagnet();
  return (
    <motion.span
      ref={ref as React.RefObject<HTMLSpanElement>}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block"
    >
      <Link to={to} {...rest} className={`${base} ${variants[variant]} ${className ?? ""}`}>
        {children}
        {withArrow && <ArrowUpRight className="h-4 w-4" />}
      </Link>
    </motion.span>
  );
}

export function MagneticAnchor({
  href,
  children,
  variant = "primary",
  withArrow = true,
  className,
  target,
  rel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  target?: string;
  rel?: string;
}) {
  const { ref, sx, sy, onMove, onLeave } = useMagnet();
  return (
    <motion.span
      ref={ref as React.RefObject<HTMLSpanElement>}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="inline-block"
    >
      <a href={href} target={target} rel={rel} className={`${base} ${variants[variant]} ${className ?? ""}`}>
        {children}
        {withArrow && <ArrowUpRight className="h-4 w-4" />}
      </a>
    </motion.span>
  );
}

export function MagneticButton({
  onClick,
  children,
  variant = "primary",
  withArrow = false,
  className,
  type = "button",
}: {
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  const { ref, sx, sy, onMove, onLeave } = useMagnet();
  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${base} ${variants[variant]} ${className ?? ""}`}
    >
      {children}
      {withArrow && <ArrowUpRight className="h-4 w-4" />}
    </motion.button>
  );
}

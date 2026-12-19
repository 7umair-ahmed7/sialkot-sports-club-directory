import {
  Trophy,
  Target,
  CircleDot,
  Wind,
  Disc,
  Flag,
  Waves,
  Dumbbell,
  Shield,
  Square,
  Zap,
  Sun,
  Car,
  Shirt,
  GraduationCap,
  Home,
  Layers,
  Droplets,
  Coffee,
  Armchair,
  Cross,
  Lock,
  Users,
  CheckCircle2,
} from "lucide-react";

const ICON_MAP = {
  Trophy,
  Target,
  CircleDot,
  Wind,
  Disc,
  Flag,
  Waves,
  Dumbbell,
  Shield,
  Square,
  Zap,
  Sun,
  Car,
  Shirt,
  GraduationCap,
  Home,
  Layers,
  Droplets,
  Coffee,
  Armchair,
  Cross,
  Lock,
  Users,
  CheckCircle2,
};

/**
 * Render a Lucide icon from a stored string name with a safe fallback.
 */
export function DynamicIcon({ name, className = "h-5 w-5", fallback = "Trophy" }) {
  const IconComponent = ICON_MAP[name] || ICON_MAP[fallback] || Trophy;
  return <IconComponent className={className} aria-hidden="true" />;
}

"use client";

import {
  Mail,
  Check,
  AlertCircle,
  Info,
  Star,
  Heart,
  Home,
  Search,
  Settings,
  User,
  Plus,
  Trash2,
  Edit,
  Send,
  Phone,
  MapPin,
  Calendar,
  Clock,
  ChevronRight,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { resolveDynamicValue } from "@/lib/a2ui/parser";

const iconMap: Record<string, LucideIcon> = {
  mail: Mail,
  check: Check,
  alert: AlertCircle,
  info: Info,
  star: Star,
  heart: Heart,
  home: Home,
  search: Search,
  settings: Settings,
  user: User,
  plus: Plus,
  trash: Trash2,
  edit: Edit,
  send: Send,
  phone: Phone,
  map: MapPin,
  calendar: Calendar,
  clock: Clock,
  chevron_right: ChevronRight,
  arrow_right: ArrowRight,
};

interface A2UIIconProps {
  name: unknown;
  dataModel: Record<string, unknown>;
  scopePath?: string;
  size?: number;
}

export function A2UIIcon({ name, dataModel, scopePath, size = 20 }: A2UIIconProps) {
  const resolvedName = resolveDynamicValue<string>(name, dataModel, scopePath);
  const iconKey = resolvedName ? String(resolvedName).toLowerCase().replace(/-/g, "_") : "";
  const IconComp = iconMap[iconKey];

  if (!IconComp) {
    return (
      <span className="inline-flex items-center justify-center w-5 h-5 text-xs text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded">
        {iconKey.charAt(0).toUpperCase()}
      </span>
    );
  }

  return <IconComp size={size} className="text-zinc-600 dark:text-zinc-400 shrink-0" />;
}

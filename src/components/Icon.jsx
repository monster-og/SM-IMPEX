import React from 'react';
import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Clock,
  Compass,
  FileCheck,
  FileText,
  Handshake,
  HardHat,
  Layers,
  MessageSquare,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';

const ICON_MAP = {
  Briefcase,
  Building2,
  ClipboardCheck,
  Clock,
  Compass,
  FileCheck,
  FileText,
  Handshake,
  HardHat,
  Layers,
  MessageSquare,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
};

export default function Icon({ name, size = 22, strokeWidth = 1.9, className = '' }) {
  const Component = ICON_MAP[name] || Briefcase;
  return <Component size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

import React from 'react';
import {
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  LifeBuoy,
  Network,
  PenTool,
  PhoneCall,
  Radio,
  Receipt,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  Briefcase,
  Building2,
  Code2,
  Cpu,
  Globe,
  GraduationCap,
  HeartPulse,
  LifeBuoy,
  Network,
  PenTool,
  PhoneCall,
  Radio,
  Receipt,
  Rocket,
  Search,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Store,
  TrendingUp,
  Wrench,
};

export default function IconMapper({ name, size = 22, className = '', ...props }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent size={size} className={className} {...props} />;
}

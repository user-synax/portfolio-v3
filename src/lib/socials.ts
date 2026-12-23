import { Mail, MessageCircle } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from "@/components/icons";
import { OWNER, WHATSAPP_URL } from "@/lib/site";

export type Social = {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  placeholder?: boolean;
};

export const socials: Social[] = [
  { label: "Instagram", href: "https://instagram.com/user_synax", icon: InstagramIcon },
  { label: "GitHub", href: "https://github.com/user-synax", icon: GithubIcon },
  { label: "LinkedIn", href: "https://linkedin.com/in/user-synax", icon: LinkedinIcon },
  { label: "X", href: "https://x.com/user_synax", icon: XIcon },
  { label: "Email", href: `mailto:${OWNER.email}`, icon: Mail },
  { label: "WhatsApp", href: WHATSAPP_URL, icon: MessageCircle },
];

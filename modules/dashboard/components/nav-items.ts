import { CreditCardIcon, MailOpenIcon, PlusIcon, SettingsIcon, type LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  soon?: boolean;
};

export const navItems: NavItem[] = [
  { label: "My invitations", href: "/dashboard/cards", icon: MailOpenIcon },
  { label: "Create new", href: "/create", icon: PlusIcon },
  { label: "Billing", href: "/dashboard/billing", icon: CreditCardIcon },
  { label: "Settings", href: "/dashboard/settings", icon: SettingsIcon },
];

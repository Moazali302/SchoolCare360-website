import { IconName } from '../ui/icon/icons';

export interface NavItem {
  label: string;
  description?: string;
  icon?: IconName;
  fragment?: string;
  path?: string;
  /** Opens this role in the "who it's for" section. */
  role?: number;
  /** Opens this area in the "behind the scenes" section. */
  area?: number;
}

export interface LinkGroup {
  title: string;
  links: NavItem[];
}

/** A plain link, a dropdown (`links`) or a wide dropdown with columns (`groups`). */
export interface NavMenu extends NavItem {
  links?: NavItem[];
  groups?: LinkGroup[];
  highlight?: NavItem & { cta: string };
}

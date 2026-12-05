export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const solutions: NavLink[] = [
  {
    label: "Overview",
    href: "/solutions",
    description: "Where the infrastructure is intended to be used",
  },
  {
    label: "DeFi Protocols",
    href: "/solutions/defi-protocols",
    description: "Protocol surfaces, parameters, and dependencies",
  },
  {
    label: "Digital Asset Platforms",
    href: "/solutions/digital-asset-platforms",
    description: "Movements, controls, and operational context",
  },
  {
    label: "Blockchain Infrastructure",
    href: "/solutions/blockchain-infrastructure",
    description: "Operators of nodes, data, and access layers",
  },
  {
    label: "Tokenization and Real-World Assets",
    href: "/solutions/tokenization",
    description: "Lifecycle events on permissioned assets",
  },
  {
    label: "Web3 Engineering Teams",
    href: "/solutions/web3-engineering",
    description: "Integration work with protocol engineers",
  },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Platform", href: "/platform" },
  { label: "Solutions", href: "/solutions", children: solutions },
  { label: "Technology", href: "/technology" },
  {
    label: "Company",
    href: "/company",
    children: [
      {
        label: "Overview",
        href: "/company",
        description: "Mission, direction, and engineering stance",
      },
      {
        label: "Technology Partnerships",
        href: "/company/partnerships",
        description: "Long-term engineering collaboration",
      },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  platform: [
    { label: "Platform", href: "/platform" },
    { label: "Technology", href: "/technology" },
    { label: "Insights", href: "/insights" },
  ],
  company: [
    { label: "Company", href: "/company" },
    { label: "Technology Partnerships", href: "/company/partnerships" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
  ],
};

export const staticPaths = [
  "/",
  "/platform",
  "/solutions",
  ...solutions.filter((item) => item.href !== "/solutions").map((item) => item.href),
  "/technology",
  "/company",
  "/company/partnerships",
  "/insights",
  // "/careers",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
];

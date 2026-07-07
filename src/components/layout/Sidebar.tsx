import { NavLink, useLocation } from "react-router-dom";
import { Icon } from "../ui/Primitives";

const navItems = [
  { label: "Command Center", icon: "dashboard", to: "/command-center", active: ["/", "/command-center"] },
  { label: "Risk Map", icon: "map", to: null },
  { label: "Priority Zones", icon: "priority_high", to: "/command-center", activePrefix: "/zones" },
  { label: "Devices", icon: "sensors", to: "/devices", active: ["/devices", "/device-fleet"] },
  { label: "Reports", icon: "analytics", to: null },
  { label: "Settings", icon: "settings", to: null, bottom: true },
];

export function Sidebar({ onComingSoon }: { onComingSoon: (label: string) => void }) {
  const location = useLocation();

  const renderItem = (item: (typeof navItems)[number]) => {
    const active = Boolean(item.active?.includes(location.pathname) || (item.activePrefix && location.pathname.startsWith(item.activePrefix)));
    const classes = `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors active:scale-95 ${
      active ? "bg-secondary-container text-on-secondary-container" : "text-secondary hover:bg-surface-container-low"
    }`;

    if (!item.to) {
      return (
        <button key={item.label} type="button" onClick={() => onComingSoon(item.label)} className={`${classes} w-full text-left`}>
          <Icon name={item.icon} filled={active} />
          <span className="font-label">{item.label}</span>
        </button>
      );
    }

    return (
      <NavLink key={item.label} to={item.to} className={classes}>
        <Icon name={item.icon} filled={active} />
        <span className="font-label">{item.label}</span>
      </NavLink>
    );
  };

  const mainItems = navItems.filter((item) => !item.bottom);
  const bottomItems = navItems.filter((item) => item.bottom);

  return (
    <aside className="fixed left-0 top-0 z-50 hidden h-screen w-64 flex-col border-r border-outline-variant bg-surface p-container-margin md:flex">
      <div className="mb-section-gap">
        <h1 className="text-[32px] font-bold leading-10 text-primary">OviZero</h1>
        <p className="font-label mt-1 text-on-surface-variant">Risk Intelligence</p>
      </div>
      <nav className="flex flex-1 flex-col gap-2">
        {mainItems.map(renderItem)}
        <div className="mt-auto flex flex-col gap-2">{bottomItems.map(renderItem)}</div>
      </nav>
    </aside>
  );
}


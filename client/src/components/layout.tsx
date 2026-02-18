import React from "react";
import { Link, useLocation } from "wouter";
import { Home, TreePine, Activity, User, Map } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const isImmersive = location === "/immersive";

  if (isImmersive) {
    return <div className="h-screen w-full bg-black">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans pb-20 sm:pb-0 sm:pl-64">
      {/* Desktop Sidebar (Hidden on Mobile) */}
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-card px-4 py-6 sm:flex">
        <div className="flex items-center gap-2 px-2 mb-8">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <TreePine className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-xl font-display font-bold tracking-tight">BioSync</span>
        </div>
        
        <nav className="flex flex-col gap-2">
          <NavItem href="/" icon={<Home />} label="Dashboard" active={location === "/"} />
          <NavItem href="/nature" icon={<Map />} label="Nature Mode" active={location === "/nature"} />
          <NavItem href="/immersive" icon={<Activity />} label="Immersive" active={location === "/immersive"} />
          <NavItem href="/profile" icon={<User />} label="Profile" active={location === "/profile"} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="mx-auto max-w-md sm:max-w-none sm:px-8 py-6 min-h-screen relative">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-white/80 backdrop-blur-lg sm:hidden">
        <nav className="flex items-center justify-around p-4">
          <MobileNavItem href="/" icon={<Home />} label="Home" active={location === "/"} />
          <MobileNavItem href="/nature" icon={<Map />} label="Nature" active={location === "/nature"} />
          <div className="relative -top-8">
            <Link href="/immersive">
              <div className="h-14 w-14 rounded-full bg-primary shadow-lg flex items-center justify-center text-white hover:scale-105 transition-transform">
                 <Activity className="h-6 w-6" />
              </div>
            </Link>
          </div>
          <MobileNavItem href="/profile" icon={<User />} label="Profile" active={location === "/profile"} />
        </nav>
      </div>
    </div>
  );
}

function NavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
        active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted"
      )}>
        {icon}
        {label}
      </div>
    </Link>
  );
}

function MobileNavItem({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex flex-col items-center gap-1",
        active ? "text-primary" : "text-muted-foreground"
      )}>
        {/* @ts-ignore */}
        {React.cloneElement(icon as React.ReactElement, { className: "h-6 w-6" })}
        <span className="text-[10px] font-medium">{label}</span>
      </div>
    </Link>
  );
}

// app/docs/layout.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  FormInput,
  Zap,
  Activity,
  Cpu,
  MousePointer2,
  Tag,
  ChevronLeft,
} from "lucide-react";

const navItems = [
  {
    title: "Actions & useActionState",
    href: "/docs/actions",
    icon: <FormInput className="size-4" />,
    tag: "Forms",
  },
  {
    title: "Optimistic UI",
    href: "/docs/optimistic",
    icon: <Zap className="size-4" />,
    tag: "UX",
  },
  {
    title: "The 'use' Hook",
    href: "/docs/use-hook",
    icon: <Activity className="size-4" />,
    tag: "Data",
  },
  {
    title: "React Compiler",
    href: "/docs/compiler",
    icon: <Cpu className="size-4" />,
    tag: "Performance",
  },
  {
    title: "Offscreen (Activity)",
    href: "/docs/activity",
    icon: <MousePointer2 className="size-4" />,
    tag: "Navigation",
  },
  {
    title: "Native Metadata",
    href: "/docs/metadata",
    icon: <Tag className="size-4" />,
    tag: "SEO",
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 items-center gap-4 px-4">
          <Button asChild variant="ghost" size="sm" className="gap-1.5">
            <Link href="/">
              <ChevronLeft className="size-4" />
              Home
            </Link>
          </Button>
          <div className="h-4 w-px bg-border" />
          <span className="text-sm font-semibold tracking-tight">
            React 19 Study Lab
          </span>
          <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">
            Docs
          </span>
        </div>
      </header>

      <div className="container mx-auto flex gap-0 px-4 md:gap-8">
        {/* Sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto py-8 md:block">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Features
          </p>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <span className="text-muted-foreground/70 transition-colors group-hover:text-foreground">
                  {item.icon}
                </span>
                <span className="flex-1 leading-tight">{item.title}</span>
                <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-muted-foreground/60 ring-1 ring-border group-hover:ring-border/80">
                  {item.tag}
                </span>
              </Link>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 py-8 md:py-10">
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
      </div>
    </div>
  );
}

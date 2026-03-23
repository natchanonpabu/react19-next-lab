"use client";

import { use, createContext, useState, Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ─── Demo 1: use(Promise) ─────────────────────────────────────────────────────

async function fetchUser(id: number) {
  await new Promise((r) => setTimeout(r, 800));
  return { id, name: `User #${id}`, role: id === 1 ? "Admin" : "Member" };
}

function UserCard({
  userPromise,
}: {
  userPromise: Promise<{ id: number; name: string; role: string }>;
}) {
  // use() สามารถ unwrap Promise ได้โดยตรง — Suspense จับ loading ให้
  const user = use(userPromise);
  return (
    <div className="rounded-lg border border-border bg-card px-4 py-3 text-sm">
      <p className="font-semibold">{user.name}</p>
      <p className="text-xs text-muted-foreground">{user.role}</p>
    </div>
  );
}

function PromiseDemo() {
  const [userId, setUserId] = useState(1);
  const [promise, setPromise] = useState(() => fetchUser(1));

  function load(id: number) {
    setUserId(id);
    setPromise(fetchUser(id));
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>use(Promise) — อ่านข้อมูล async ใน Component</CardTitle>
        <CardDescription>
          Suspense จับ loading state แทน useEffect + useState
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          {[1, 2, 3].map((id) => (
            <Button
              key={id}
              size="sm"
              variant={userId === id ? "default" : "outline"}
              onClick={() => load(id)}
            >
              User {id}
            </Button>
          ))}
        </div>

        <Suspense
          fallback={
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="size-3 animate-spin rounded-full border-2 border-muted border-t-foreground" />
              Loading...
            </div>
          }
        >
          <UserCard userPromise={promise} />
        </Suspense>
      </CardContent>
    </Card>
  );
}

// ─── Demo 2: use(Context) ─────────────────────────────────────────────────────

const ThemeContext = createContext<"light" | "dark">("light");

function ThemedBox({ show }: { show: boolean }) {
  // use() สามารถอยู่ใน conditional ได้ — useContext ทำไม่ได้!
  if (!show)
    return <p className="text-sm text-muted-foreground">ซ่อน component แล้ว</p>;
  const theme = use(ThemeContext);
  return (
    <div
      className={`rounded-lg border px-4 py-3 text-sm font-medium transition-colors ${
        theme === "dark"
          ? "border-slate-600 bg-slate-800 text-slate-100"
          : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      Theme ปัจจุบัน: <strong>{theme}</strong>
    </div>
  );
}

function ContextDemo() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [show, setShow] = useState(true);

  return (
    <Card>
      <CardHeader>
        <CardTitle>use(Context) — ใช้ใน Conditional ได้</CardTitle>
        <CardDescription>
          ข้อได้เปรียบเหนือ useContext คือสามารถเรียกแบบมีเงื่อนไขได้
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={theme === "light" ? "default" : "outline"}
            onClick={() => setTheme("light")}
          >
            Light
          </Button>
          <Button
            size="sm"
            variant={theme === "dark" ? "default" : "outline"}
            onClick={() => setTheme("dark")}
          >
            Dark
          </Button>
          <div className="ml-auto">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setShow((v) => !v)}
            >
              {show ? "ซ่อน" : "แสดง"} Component
            </Button>
          </div>
        </div>

        <ThemeContext value={theme}>
          <ThemedBox show={show} />
        </ThemeContext>
      </CardContent>
    </Card>
  );
}

// ─── Comparison ───────────────────────────────────────────────────────────────

function ComparisonDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>use() vs useContext / useEffect</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            เดิม — useEffect + useState
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// ต้องเขียน boilerplate เยอะ
const [data, setData] = useState(null)
const [loading, setLoading] = useState(true)

useEffect(() => {
  fetchUser(id).then(user => {
    setData(user)
    setLoading(false)
  })
}, [id])

if (loading) return <Spinner />
return <div>{data.name}</div>`}</pre>
        </div>

        <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
          <p className="mb-2 font-medium text-primary">
            React 19 — use() เขียนสั้นกว่ามาก
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// Promise → ส่งมาจาก Server Component หรือ state
function UserCard({ userPromise }) {
  const user = use(userPromise)   // suspend จนกว่าจะได้ข้อมูล
  return <div>{user.name}</div>
}

// ครอบด้วย Suspense แทน loading state
<Suspense fallback={<Spinner />}>
  <UserCard userPromise={fetchUser(id)} />
</Suspense>`}</pre>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UseHookPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          The &apos;use&apos; Hook
        </h2>
        <p className="text-muted-foreground">
          อ่านค่าจาก{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">Promise</code>{" "}
          หรือ{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">Context</code>{" "}
          ได้โดยตรงแม้จะอยู่ใน Conditional
        </p>
      </div>

      <ComparisonDemo />
      <PromiseDemo />
      <ContextDemo />

      <Card>
        <CardHeader>
          <CardTitle>สิ่งที่ use() ทำได้แตกต่างจาก hooks อื่น</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <div className="grid gap-3 md:grid-cols-3">
            {[
              {
                title: "ใน Conditional ได้",
                desc: "เรียก use() ใน if/else หรือ loop ได้ ต่างจาก hooks อื่นที่ต้องเรียกที่ top-level เสมอ",
              },
              {
                title: "Suspend อัตโนมัติ",
                desc: "เมื่อ Promise ยังไม่ resolve, component จะ suspend และ Suspense boundary จะแสดง fallback",
              },
              {
                title: "Server + Client",
                desc: "ใช้ได้ทั้งใน Server Components และ Client Components แต่ใน Server ใช้ await แทนได้เลย",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border p-3"
              >
                <p className="mb-1 font-semibold text-foreground">
                  {item.title}
                </p>
                <p className="text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { Activity, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// ─── Demo: Tab switching ──────────────────────────────────────────────────────

function Counter({ label }: { label: string }) {
  const [count, setCount] = useState(0);
  return (
    <div className="space-y-3 rounded-lg border border-border p-4">
      <p className="text-sm font-medium">{label}</p>
      <p className="text-3xl font-bold tabular-nums">{count}</p>
      <Button size="sm" onClick={() => setCount((c) => c + 1)}>
        +1
      </Button>
    </div>
  );
}

function ActivityDemo() {
  const [activeTab, setActiveTab] = useState<"A" | "B">("A");
  const [withActivity, setWithActivity] = useState(true);

  const tabs = (
    <div className="flex gap-2">
      {(["A", "B"] as const).map((tab) => (
        <Button
          key={tab}
          size="sm"
          variant={activeTab === tab ? "default" : "outline"}
          onClick={() => setActiveTab(tab)}
        >
          Tab {tab}
        </Button>
      ))}
      <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
        <span>ใช้ &lt;Activity&gt;</span>
        <button
          role="switch"
          aria-checked={withActivity}
          onClick={() => setWithActivity((v) => !v)}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
            withActivity ? "bg-primary" : "bg-muted"
          }`}
        >
          <span
            className={`inline-block size-3.5 rounded-full bg-white shadow transition-transform ${
              withActivity ? "translate-x-4.5" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>
    </div>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Demo — State Preservation</CardTitle>
        <CardDescription>
          นับ counter ใน Tab A แล้วสลับไป Tab B แล้วกลับมา —
          ค่าจะยังอยู่เมื่อใช้ &lt;Activity&gt;
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {tabs}

        {withActivity ? (
          // <Activity> รักษา state และ DOM ไว้แม้ hidden
          <>
            <Activity mode={activeTab === "A" ? "visible" : "hidden"}>
              <Counter label="Tab A — state ถูกเก็บไว้" />
            </Activity>
            <Activity mode={activeTab === "B" ? "visible" : "hidden"}>
              <Counter label="Tab B — state ถูกเก็บไว้" />
            </Activity>
          </>
        ) : (
          // unmount/mount ธรรมดา — state หายทุกครั้ง
          <>
            {activeTab === "A" && (
              <Counter label="Tab A — state หายเมื่อสลับ" />
            )}
            {activeTab === "B" && (
              <Counter label="Tab B — state หายเมื่อสลับ" />
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Comparison ───────────────────────────────────────────────────────────────

function ComparisonDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>เดิม vs Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            เดิม — ซ่อนด้วย CSS (state อยู่ แต่ DOM โหลดตลอด)
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// DOM ยังอยู่ทั้งหมด แต่สิ้นเปลือง memory
<div style={{ display: tab === 'A' ? 'block' : 'none' }}>
  <HeavyComponent />
</div>
<div style={{ display: tab === 'B' ? 'block' : 'none' }}>
  <HeavyComponent />
</div>`}</pre>
        </div>

        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            เดิม — unmount (ประหยัด memory แต่ state หาย)
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// mount/unmount ทุกครั้ง = state หาย
{tab === 'A' && <HeavyComponent />}
{tab === 'B' && <HeavyComponent />}`}</pre>
        </div>

        <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
          <p className="mb-2 font-medium text-primary">
            React 19 — &lt;Activity&gt; (state อยู่ + เลื่อน work ไปก่อนได้)
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// hidden = React หยุดการ render ที่ไม่จำเป็น
// แต่ state และ refs ยังคงอยู่ครบ
<Activity mode={tab === 'A' ? 'visible' : 'hidden'}>
  <HeavyComponent />
</Activity>
<Activity mode={tab === 'B' ? 'visible' : 'hidden'}>
  <HeavyComponent />
</Activity>`}</pre>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ActivityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Offscreen (Activity)
        </h2>
        <p className="text-muted-foreground">
          รักษา State และ DOM ไว้เบื้องหลังขณะสลับหน้าด้วย{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            &lt;Activity&gt;
          </code>
        </p>
      </div>

      <ComparisonDemo />
      <ActivityDemo />

      <Card>
        <CardHeader>
          <CardTitle>Key Concepts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: 'mode="visible"',
                desc: "แสดงผลปกติ React render และ paint เต็มที่",
              },
              {
                title: 'mode="hidden"',
                desc: "ซ่อน component แต่ state, refs, และ subscriptions ยังมีชีวิตอยู่",
              },
              {
                title: "Deferred rendering",
                desc: "React จะ pre-render hidden activity ตอนที่ browser ว่าง เพื่อให้สลับเร็วขึ้น",
              },
              {
                title: "ชื่อเดิม: Offscreen",
                desc: "เปลี่ยนชื่อเป็น Activity ใน React 19 rc ยัง import ผ่าน unstable_Activity",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border p-3"
              >
                <p className="mb-1 font-semibold text-foreground">
                  <code className="text-xs">{item.title}</code>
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

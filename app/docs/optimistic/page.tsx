"use client";

import { useOptimistic, useState, useTransition } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// --- Types ---
type Todo = { id: number; text: string; sending?: boolean };

// --- Simulate server save (delay 1.5s) ---
async function saveTodo(text: string): Promise<Todo> {
  await new Promise((r) => setTimeout(r, 1500));
  return { id: Date.now(), text };
}

// --- Demo: Optimistic Todo List ---
function OptimisticTodoDemo() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "เรียน React 19 Features" },
    { id: 2, text: "ทดลอง useOptimistic" },
  ]);
  const [optimisticTodos, addOptimistic] = useOptimistic(
    todos,
    (current, newItem: Todo) => [...current, newItem],
  );
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const text = (
      form.elements.namedItem("todo") as HTMLInputElement
    ).value.trim();
    if (!text) return;
    form.reset();

    // แสดงผลทันที (optimistic) ก่อน server ตอบกลับ
    const tempItem: Todo = { id: Date.now(), text, sending: true };

    startTransition(async () => {
      addOptimistic(tempItem);
      const saved = await saveTodo(text);
      setTodos((prev) => [...prev, saved]);
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Live Demo — Optimistic Todo</CardTitle>
        <CardDescription>
          รายการใหม่จะปรากฏทันที (สีจางลง) ระหว่างรอ server ยืนยัน 1.5 วินาที
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            name="todo"
            placeholder="เพิ่ม todo ใหม่..."
            className="flex-1 rounded-md border border-border bg-input/30 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
          <Button type="submit" disabled={isPending}>
            เพิ่ม
          </Button>
        </form>

        <ul className="space-y-2">
          {optimisticTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm transition-opacity ${
                todo.sending ? "opacity-50" : "opacity-100"
              }`}
            >
              <span
                className={`size-2 shrink-0 rounded-full ${
                  todo.sending ? "bg-yellow-400 animate-pulse" : "bg-green-500"
                }`}
              />
              {todo.text}
              {todo.sending && (
                <span className="ml-auto text-xs text-muted-foreground">
                  กำลังบันทึก...
                </span>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

// --- Comparison ---
function ComparisonDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>React 18 vs React 19</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            React 18 — Optimistic แบบ manual
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`// ต้อง manage state 2 ชั้นเอง
const [items, setItems] = useState([])
const [pending, setPending] = useState(false)

async function addItem(text) {
  // 1. เพิ่มทันที (optimistic)
  setItems(prev => [...prev, { text, pending: true }])
  try {
    const saved = await save(text)
    // 2. replace ด้วยข้อมูลจริง
    setItems(prev => prev.map(i =>
      i.pending ? saved : i
    ))
  } catch {
    // 3. rollback ถ้าผิดพลาด
    setItems(prev => prev.filter(i => !i.pending))
  }
}`}</pre>
        </div>

        <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
          <p className="mb-2 font-medium text-primary">
            React 19 — useOptimistic จัดการให้อัตโนมัติ
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`const [items, setItems] = useState([])

// optimisticItems = items + pending items รวมกัน
// React จะ rollback อัตโนมัติเมื่อ transition เสร็จ
const [optimisticItems, addOptimistic] = useOptimistic(
  items,
  (current, newItem) => [...current, newItem]
)

startTransition(async () => {
  addOptimistic({ text, pending: true }) // แสดงทันที
  const saved = await save(text)
  setItems(prev => [...prev, saved])     // commit จริง
})`}</pre>
        </div>
      </CardContent>
    </Card>
  );
}

export default function OptimisticPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Optimistic UI</h2>
        <p className="text-muted-foreground">
          ใช้{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            useOptimistic
          </code>{" "}
          อัปเดตหน้าจอทันทีระหว่างรอ Server ตอบกลับ
        </p>
      </div>

      <ComparisonDemo />
      <OptimisticTodoDemo />

      <Card>
        <CardHeader>
          <CardTitle>Key Concepts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-border p-3">
              <p className="mb-1 font-semibold text-foreground">Signature</p>
              <pre className="text-xs">{`const [optimistic, addOptimistic] =
  useOptimistic(state, updateFn)`}</pre>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="mb-1 font-semibold text-foreground">
                Auto Rollback
              </p>
              <p className="text-xs">
                เมื่อ transition เสร็จ React จะ replace optimistic state
                ด้วยค่าจริงจาก setState โดยอัตโนมัติ
              </p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="mb-1 font-semibold text-foreground">
                ต้องใช้ใน Transition
              </p>
              <p className="text-xs">
                ต้อง wrap การเรียก <code>addOptimistic</code> ไว้ใน{" "}
                <code>startTransition</code> หรือ form action เสมอ
              </p>
            </div>
            <div className="rounded-lg border border-border p-3">
              <p className="mb-1 font-semibold text-foreground">
                Error Handling
              </p>
              <p className="text-xs">
                ถ้า action โยน error, React จะ rollback optimistic state
                กลับเป็นค่าก่อนหน้าเอง
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

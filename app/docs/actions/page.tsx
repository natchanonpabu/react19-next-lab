// app/docs/actions/page.tsx
"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// --- Type ---
type FormState = {
  status: "idle" | "success" | "error";
  message: string;
};

// --- Action function ---
// signature: (prevState, formData) => newState
async function submitAction(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = formData.get("name") as string;

  // simulate async work (e.g. API call)
  await new Promise((r) => setTimeout(r, 1200));

  if (!name.trim()) {
    return { status: "error", message: "กรุณากรอกชื่อ" };
  }

  return { status: "success", message: `สวัสดี, ${name}! 🎉` };
}

const initialState: FormState = { status: "idle", message: "" };

// --- Demo 1: useActionState พื้นฐาน ---
function BasicDemo() {
  const [state, action, isPending] = useActionState(submitAction, initialState);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Basic useActionState</CardTitle>
        <CardDescription>
          Form จัดการ pending + result ด้วย hook เดียว
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* ส่ง action ให้ <form> โดยตรง — React 19 feature */}
        <form action={action} className="space-y-3">
          <input
            name="name"
            placeholder="ชื่อของคุณ"
            disabled={isPending}
            className="w-full rounded-md border border-border bg-input/30 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
          />

          <Button type="submit" disabled={isPending}>
            {isPending ? "กำลังส่ง..." : "ส่งข้อมูล"}
          </Button>

          {state.status === "success" && (
            <p className="text-sm text-green-600">{state.message}</p>
          )}
          {state.status === "error" && (
            <p className="text-sm text-destructive">{state.message}</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}

// --- Demo 2: เปรียบเทียบ React 18 vs React 19 ---
function ComparisonDemo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>React 18 vs React 19</CardTitle>
        <CardDescription>ทำเหมือนกัน แต่โค้ดสะอาดกว่า</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        {/* React 18 */}
        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            React 18 — ต้องใช้หลาย useState
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`const [isPending, setIsPending] = useState(false)
const [error, setError]       = useState("")
const [result, setResult]     = useState("")

async function handleSubmit(e) {
  e.preventDefault()
  setIsPending(true)
  try {
    const res = await submit(formData)
    setResult(res)
  } catch {
    setError("เกิดข้อผิดพลาด")
  } finally {
    setIsPending(false)
  }
}`}</pre>
        </div>

        {/* React 19 */}
        <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
          <p className="mb-2 font-medium text-primary">
            React 19 — hook เดียวจบ
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">{`const [state, action, isPending] = useActionState(
  async (prevState, formData) => {
    const res = await submit(formData)
    return { status: "success", data: res }
  },
  { status: "idle" }
)

// ใช้งาน
<form action={action}>...</form>`}</pre>
        </div>
      </CardContent>
    </Card>
  );
}

// --- Page ---
export default function ActionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          Actions & useActionState
        </h2>
        <p className="text-muted-foreground">
          จัดการ Form และ Pending state แบบ Native ไม่ต้องใช้ useState แยกตัว
        </p>
      </div>

      <ComparisonDemo />
      <BasicDemo />
    </div>
  );
}

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function BeforeAfterCard({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg bg-muted/40 p-4">
          <p className="mb-2 font-medium text-muted-foreground">
            Before — เขียนเอง
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">
            {before}
          </pre>
        </div>
        <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
          <p className="mb-2 font-medium text-primary">
            After — React Compiler ทำให้อัตโนมัติ
          </p>
          <pre className="overflow-x-auto text-xs text-foreground/80">
            {after}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
}

export default function CompilerPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">React Compiler</h2>
        <p className="text-muted-foreground">
          Auto-memoization อัตโนมัติ บอกลา{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">useMemo</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            useCallback
          </code>
          , และ{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            React.memo
          </code>{" "}
          ได้เลย
        </p>
      </div>

      {/* What is it */}
      <Card>
        <CardHeader>
          <CardTitle>React Compiler คืออะไร</CardTitle>
          <CardDescription>
            Babel/SWC plugin ที่วิเคราะห์โค้ดตอน build time แล้ว inject
            memoization ให้อัตโนมัติ
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <p className="font-semibold text-foreground">ทำงานอย่างไร</p>
              <ul className="list-disc space-y-1 pl-4 text-xs">
                <li>วิเคราะห์ component และ dependency ทั้งหมด</li>
                <li>
                  แทรก cache hint (
                  <code className="rounded bg-muted px-1">React.cache()</code>)
                  เองโดยอัตโนมัติ
                </li>
                <li>ปฏิบัติตาม Rules of React อย่างเคร่งครัด</li>
                <li>ไม่แตะโค้ดที่ compiler ไม่แน่ใจ (safe fallback)</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-semibold text-foreground">ข้อกำหนด</p>
              <ul className="list-disc space-y-1 pl-4 text-xs">
                <li>โค้ดต้องปฏิบัติตาม Rules of React</li>
                <li>ต้องใช้ React 19+ (หรือ 18 canary)</li>
                <li>รองรับ Next.js 15, Vite, Babel, Rsbuild</li>
                <li>
                  ยังเป็น Beta — ทดสอบด้วย{" "}
                  <code className="rounded bg-muted px-1">
                    react-compiler-healthcheck
                  </code>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Before/After examples */}
      <BeforeAfterCard
        title="ลา useMemo"
        before={`// ต้องระบุ dependency เอง และลืมได้ง่าย
const sortedList = useMemo(
  () => items.sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)`}
        after={`// Compiler วิเคราะห์ dependency ให้เองและ cache อัตโนมัติ
const sortedList = items.sort((a, b) =>
  a.name.localeCompare(b.name)
)`}
      />

      <BeforeAfterCard
        title="ลา useCallback"
        before={`// ต้อง wrap ทุก handler ที่ส่งลง child
const handleClick = useCallback(() => {
  doSomething(id)
}, [id])

return <Button onClick={handleClick} />`}
        after={`// เขียนตรงๆ ได้เลย Compiler จะ stable ให้
function handleClick() {
  doSomething(id)
}

return <Button onClick={handleClick} />`}
      />

      <BeforeAfterCard
        title="ลา React.memo"
        before={`// ต้อง wrap component เองเพื่อกัน re-render
const ExpensiveList = React.memo(function ExpensiveList({ items }) {
  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
})`}
        after={`// Component ธรรมดา — Compiler จะ skip re-render ให้เองเมื่อ props ไม่เปลี่ยน
function ExpensiveList({ items }) {
  return <ul>{items.map(i => <li key={i.id}>{i.name}</li>)}</ul>
}`}
      />

      {/* Setup */}
      <Card>
        <CardHeader>
          <CardTitle>ติดตั้งใน Next.js 15</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-lg bg-muted/40 p-4">
            <p className="mb-2 font-medium text-muted-foreground">
              1. ติดตั้ง package
            </p>
            <pre className="text-xs text-foreground/80">{`npm install babel-plugin-react-compiler`}</pre>
          </div>
          <div className="rounded-lg bg-muted/40 p-4">
            <p className="mb-2 font-medium text-muted-foreground">
              2. เปิดใน next.config.ts
            </p>
            <pre className="text-xs text-foreground/80">{`import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    reactCompiler: true,
  },
}

export default nextConfig`}</pre>
          </div>
          <div className="rounded-lg bg-muted/40 p-4">
            <p className="mb-2 font-medium text-muted-foreground">
              3. ตรวจสอบความพร้อมก่อน (แนะนำ)
            </p>
            <pre className="text-xs text-foreground/80">{`npx react-compiler-healthcheck@latest`}</pre>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ESLint Plugin</CardTitle>
          <CardDescription>
            ช่วยตรวจจับโค้ดที่ละเมิด Rules of React ซึ่ง Compiler พึ่งพา
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg bg-muted/40 p-4 text-xs text-foreground/80">{`npm install eslint-plugin-react-compiler

// eslint.config.mjs
import reactCompiler from 'eslint-plugin-react-compiler'

export default [
  {
    plugins: { 'react-compiler': reactCompiler },
    rules: {
      'react-compiler/react-compiler': 'error',
    },
  },
]`}</pre>
        </CardContent>
      </Card>
    </div>
  );
}

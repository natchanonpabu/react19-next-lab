import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import {
  ArrowRight,
  Zap,
  FormInput,
  Activity,
  Cpu,
  Tag,
  MousePointer2,
} from "lucide-react";

export default function Home() {
  // รวมฟีเจอร์หลัก (Main) และฟีเจอร์ย่อย (Hooks) เข้าด้วยกัน
  const features = [
    {
      title: "Actions & useActionState",
      description:
        "จัดการ Form และ Pending state แบบ Native ไม่ต้องใช้ useState แยกตัว",
      link: "/docs/actions",
      icon: <FormInput className="w-5 h-5 text-blue-500" />,
      tag: "Forms",
    },
    {
      title: "Optimistic UI",
      description:
        "ใช้ useOptimistic อัปเดตหน้าจอทันทีระหว่างรอ Server ตอบกลับ",
      link: "/docs/optimistic",
      icon: <Zap className="w-5 h-5 text-yellow-500" />,
      tag: "UX",
    },
    {
      title: "The 'use' Hook",
      description:
        "อ่านค่าจาก Promise หรือ Context ได้โดยตรงแม้จะอยู่ใน Conditional",
      link: "/docs/use-hook",
      icon: <Activity className="w-5 h-5 text-green-500" />,
      tag: "Data",
    },
    {
      title: "React Compiler",
      description:
        "Auto-memoization อัตโนมัติ บอกลา useMemo และ useCallback ได้เลย",
      link: "/docs/compiler",
      icon: <Cpu className="w-5 h-5 text-purple-500" />,
      tag: "Performance",
    },
    {
      title: "Offscreen (Activity)",
      description:
        "รักษา State และ DOM ไว้เบื้องหลังขณะสลับหน้าด้วย <Activity />",
      link: "/docs/activity",
      icon: <MousePointer2 className="w-5 h-5 text-orange-500" />,
      tag: "Navigation",
    },
    {
      title: "Native Metadata",
      description:
        "จัดการ <title> และ <meta> ได้จากทุกที่ ไม่ต้องพึ่ง Library เสริม",
      link: "/docs/metadata",
      icon: <Tag className="w-5 h-5 text-pink-500" />,
      tag: "SEO",
    },
  ];

  return (
    <div className="container mx-auto py-12 px-4">
      {/* 1. New Feature: Native Metadata (ใส่ได้เลยใน Component) */}
      <title>React 19 Study Lab | Learn New Features</title>
      <meta
        name="description"
        content="พื้นที่ทดลองฟีเจอร์ใหม่ล่าสุดของ React 19"
      />

      <header className="text-center mb-16">
        <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground mb-4">
          React 19 Ready 🚀
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl mb-4 bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          React 19 Study Lab 🧪
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          อ้างอิงฟีเจอร์ล่าสุด: ตั้งแต่โครงสร้างพื้นฐานอย่าง{" "}
          <strong>Server Components</strong> ไปจนถึง <strong>New Hooks</strong>
        </p>
      </header>

      {/* 2. Grid Layout แบ่งตามฟีเจอร์ที่ลิสต์ไว้ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((item) => (
          <Card
            key={item.link}
            className="flex flex-col justify-between hover:shadow-lg transition-shadow border-2 hover:border-primary/20"
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="p-2 bg-muted rounded-lg">{item.icon}</div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">
                  {item.tag}
                </span>
              </div>
              <CardTitle className="mt-4">{item.title}</CardTitle>
              <CardDescription className="leading-relaxed">
                {item.description}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button
                asChild
                variant="ghost"
                className="w-full group hover:bg-primary hover:text-white"
              >
                <Link href={item.link}>
                  สำรวจฟีเจอร์นี้{" "}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

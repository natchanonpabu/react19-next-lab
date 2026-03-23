import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// React 19: <title> และ <meta> สามารถอยู่ใน component ได้เลย
// Next.js จะ hoist ขึ้นไปที่ <head> อัตโนมัติ
export default function MetadataPage() {
  return (
    <div className="space-y-6">
      {/* Native Metadata — วางตรงนี้ได้เลยใน component */}
      <title>Native Metadata | React 19 Study Lab</title>
      <meta
        name="description"
        content="วิธีใช้ Native Metadata ใน React 19 โดยไม่ต้องพึ่ง next/head หรือ react-helmet"
      />

      <div>
        <h2 className="text-2xl font-bold tracking-tight">Native Metadata</h2>
        <p className="text-muted-foreground">
          จัดการ{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            &lt;title&gt;
          </code>{" "}
          และ{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-xs">
            &lt;meta&gt;
          </code>{" "}
          ได้จากทุกที่ ไม่ต้องพึ่ง Library เสริม
        </p>
      </div>

      {/* Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>เดิม vs React 19</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
          <div className="rounded-lg bg-muted/40 p-4">
            <p className="mb-2 font-medium text-muted-foreground">
              React 18 — ต้องใช้ next/head หรือ react-helmet
            </p>
            <pre className="overflow-x-auto text-xs text-foreground/80">{`// Next.js Pages Router
import Head from 'next/head'

export default function Page() {
  return (
    <>
      <Head>
        <title>My Page</title>
        <meta name="description" content="..." />
      </Head>
      <main>...</main>
    </>
  )
}

// หรือใน App Router ต้องใช้ export const metadata = {}
export const metadata = {
  title: 'My Page',
  description: '...',
}`}</pre>
          </div>

          <div className="rounded-lg bg-primary/5 p-4 ring-1 ring-primary/20">
            <p className="mb-2 font-medium text-primary">
              React 19 — วางใน JSX ได้เลย ไม่ต้องมี wrapper
            </p>
            <pre className="overflow-x-auto text-xs text-foreground/80">{`// วางตรงไหนก็ได้ใน component tree
// React จะ hoist ขึ้น <head> อัตโนมัติ
export default function Page() {
  return (
    <div>
      <title>My Page</title>
      <meta name="description" content="..." />
      <main>...</main>
    </div>
  )
}

// หรือแม้แต่ใน nested component
function ArticleHeader({ title, description }) {
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <h1>{title}</h1>
    </>
  )
}`}</pre>
          </div>
        </CardContent>
      </Card>

      {/* Dynamic metadata */}
      <Card>
        <CardHeader>
          <CardTitle>Dynamic Metadata</CardTitle>
          <CardDescription>
            เปลี่ยน title ตาม route หรือ data ได้ใน component โดยตรง
          </CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg bg-muted/40 p-4 text-xs text-foreground/80">{`// app/blog/[slug]/page.tsx
async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await fetchPost(params.slug)

  return (
    <article>
      {/* Dynamic — ไม่ต้องใช้ generateMetadata() เสมอไป */}
      <title>{post.title} | My Blog</title>
      <meta name="description" content={post.excerpt} />
      <meta property="og:title" content={post.title} />
      <meta property="og:image" content={post.coverImage} />

      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  )
}`}</pre>
        </CardContent>
      </Card>

      {/* Stylesheet + Script hoisting */}
      <Card>
        <CardHeader>
          <CardTitle>Stylesheet & Script Hoisting</CardTitle>
          <CardDescription>
            React 19 ยัง hoist{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">
              &lt;link&gt;
            </code>{" "}
            และ{" "}
            <code className="rounded bg-muted px-1 py-0.5 text-xs">
              &lt;script&gt;
            </code>{" "}
            ได้ด้วย
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <pre className="overflow-x-auto rounded-lg bg-muted/40 p-4 text-xs text-foreground/80">{`function Component() {
  return (
    <div>
      {/* hoist ไปที่ <head> + deduplicate อัตโนมัติ */}
      <link rel="stylesheet" href="/fonts/custom.css" precedence="default" />

      {/* preload resource ล่วงหน้า */}
      <link rel="preload" href="/images/hero.jpg" as="image" />

      {/* script จะ hoist และ run แค่ครั้งเดียว แม้ component render หลายรอบ */}
      <script src="https://analytics.example.com/script.js" async />

      <main>content here</main>
    </div>
  )
}`}</pre>
        </CardContent>
      </Card>

      {/* Key points */}
      <Card>
        <CardHeader>
          <CardTitle>สิ่งที่ควรรู้</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                title: "Deduplication",
                desc: "React จะ deduplicate tag เดียวกันอัตโนมัติ ไม่ต้องกลัว title ซ้ำเมื่อ component ถูก render หลายที่",
              },
              {
                title: "Server + Client",
                desc: "ทำงานได้ทั้ง Server Components และ Client Components — SSR render ลงใน <head> โดยตรง",
              },
              {
                title: "ใน Next.js App Router",
                desc: "ใช้ควบคู่กับ generateMetadata() ได้ — สำหรับ static metadata ยังแนะนำใช้ generateMetadata API",
              },
              {
                title: "precedence ใน <link>",
                desc: 'prop "precedence" บอก React ถึงลำดับการ inject stylesheet เพื่อจัดการ CSS specificity',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-border p-3 text-sm"
              >
                <p className="mb-1 font-semibold">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

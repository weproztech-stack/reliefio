// app/blog/[slug]/page.tsx
import Link from 'next/link';

export default function SingleBlogPage({ params }: { params: { slug: string } }) {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-6 font-sans">
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-3xl border border-slate-200/60 shadow-sm space-y-4">
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">Article Node</span>
        <h1 className="text-3xl font-black text-slate-950 tracking-tight capitalize">
          {params.slug.replace(/-/g, ' ')}
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed">
          This is a dynamic dynamic placeholder layout for the article slug code. API connection nodes will replace this paragraph context during the next engineering turn.
        </p>
        <div className="pt-4 border-t border-slate-100">
          <Link href="/blog" className="text-sm font-bold text-indigo-600 hover:underline">
            ← Back to Knowledge Hub
          </Link>
        </div>
      </div>
    </div>
  );
}
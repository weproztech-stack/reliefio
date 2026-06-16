// app/blog/page.tsx
import Link from 'next/link';

export const metadata = {
  title: "Medical Insights & Health Tech Blog | Reliefio",
  description: "Stay updated with expert medical insights, physiotherapy guides, and advanced healthcare technology analysis.",
};

// Static Blog Mock Data Matrix (Scalable for future API Integration)
const mockBlogs = [
  {
    id: 1,
    slug: "revolutionizing-home-diagnostics-30-minute-delivery",
    title: "How On-Demand Lab Diagnostics Are Changing Patient Care Models",
    excerpt: "An inside look into the logistical and medical architecture that enables 30-minute doorstep sample collection safely and accurately.",
    category: "Health Tech",
    date: "June 15, 2026",
    readTime: "4 min read",
    author: "Mohammad Atif"
  },
  {
    id: 2,
    slug: "importance-of-early-physiotherapy-rehabilitation",
    title: "The Critical Role of Early Physiotherapy in Musculoskeletal Recovery",
    excerpt: "Delayed physical therapy can lead to chronic structural issues. Clinical experts break down why immediate post-injury intervention is essential.",
    category: "Physiotherapy",
    date: "June 10, 2026",
    readTime: "6 min read",
    author: "Zaid Zaheer, BPT"
  },
  {
    id: 3,
    slug: "telehealth-vs-in-person-doctor-consultations",
    title: "Balancing Telehealth and Home Doctor Visits for Chronic Illness",
    excerpt: "Discover how combining virtual specialist screening with on-demand physical assessments optimizes clinical outcomes for elderly patients.",
    category: "Medical Care",
    date: "June 05, 2026",
    readTime: "5 min read",
    author: "Reliefio Medical Board"
  },
  {
    id: 4,
    slug: "preventative-healthcare-trends-to-watch",
    title: "Why Preventative Health Screenings are the Future of Longevity",
    excerpt: "Regular tracking of biomakers through diagnostic profiles is shifting healthcare from reactive disease management to proactive longevity mapping.",
    category: "Diagnostics",
    date: "May 28, 2026",
    readTime: "7 min read",
    author: "Mohammad Atif"
  }
];

export default function BlogListingPage() {
  return (
    <div className="w-full bg-slate-50 text-slate-900 font-sans antialiased py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        
        {/* Blog Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            Reliefio Knowledge Hub
          </span>
          <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Medical Insights & Digital Health
          </h1>
          <p className="text-slate-600 text-lg">
            Expert opinions, medical breakthroughs, and actionable physical recovery guides written by healthcare professionals.
          </p>
        </div>

        {/* Featured Post (First item in array) */}
        {mockBlogs.length > 0 && (
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-sm hover:shadow-md transition duration-300 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3 text-xs font-semibold text-indigo-600">
                <span className="bg-indigo-50 px-2.5 py-1 rounded-md">{mockBlogs[0].category}</span>
                <span>•</span>
                <span className="text-slate-500">{mockBlogs[0].date}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight hover:text-indigo-600 transition-colors">
                <Link href={`/blog/${mockBlogs[0].slug}`}>{mockBlogs[0].title}</Link>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {mockBlogs[0].excerpt}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <div className="text-xs text-slate-500">
                  By <strong className="text-slate-800 font-medium">{mockBlogs[0].author}</strong> ({mockBlogs[0].readTime})
                </div>
                <Link href={`/blog/${mockBlogs[0].slug}`} className="text-sm font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 group">
                  Read Article <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5 h-48 lg:h-full min-h-[200px] bg-gradient-to-br from-indigo-900 to-slate-950 rounded-2xl flex items-center justify-center p-6 text-center text-white/20 text-6xl font-black select-none">
              Featured 📑
            </div>
          </div>
        )}

        {/* Regular Grid Layout (Remaining Posts) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockBlogs.slice(1).map((blog) => (
            <article 
              key={blog.id} 
              className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm hover:shadow-xl hover:border-indigo-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xs font-semibold text-emerald-600">
                  <span className="bg-emerald-50 px-2.5 py-1 rounded-md">{blog.category}</span>
                  <span>•</span>
                  <span className="text-slate-500">{blog.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-950 tracking-tight hover:text-indigo-600 transition-colors line-clamp-2">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                  {blog.excerpt}
                </p>
              </div>
              
              <div className="flex items-center justify-between pt-6 border-t border-slate-100 mt-6">
                <div className="text-xs text-slate-500">
                  By <span className="text-slate-700 font-medium">{blog.author}</span>
                </div>
                <Link href={`/blog/${blog.slug}`} className="text-xs font-bold text-indigo-600 hover:text-indigo-700 inline-flex items-center gap-1 group">
                  Read <span className="transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
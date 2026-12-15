
import { createClient } from "@/utils/supabase/server";

export const instant = false;

const events = [
  { date: "15", month: "DEC", name: "Holiday Member Dinner", detail: "6:00 PM · Main Dining Room", type: "Dining" },
  { date: "18", month: "DEC", name: "Men's Golf League", detail: "9:00 AM · Golf Course", type: "Golf" },
  { date: "21", month: "DEC", name: "Winter Wine Tasting", detail: "5:30 PM · Clubhouse", type: "Social" },
];

const announcements = [
  { title: "Holiday Club Hours", detail: "View our updated holiday operating schedule.", time: "Today" },
  { title: "Course Maintenance Update", detail: "The practice green will reopen this Friday.", time: "Yesterday" },
  { title: "New Dining Menu", detail: "Our winter menu is now available.", time: "Dec 12" },
];

const navigation = [
  "Dashboard",
  "Members",
  "Golf Operations",
  "Dining",
  "Events",
  "Communications",
  "Reports",
  "Settings",
];

export default async function Home() {
  const supabase = await createClient();

  const { data: club, error } = await supabase
    .from("clubs")
    .select("name")
    .eq("slug", "demo-country-club")
    .single();

  const clubName = club?.name ?? "Clubhouse Demo";
  
  return (
    <main className="min-h-screen bg-[#f5f6f3] text-[#24342c] md:flex">
      <aside className="w-full bg-[#183b2d] p-6 text-white md:min-h-screen md:w-64">
        <div className="mb-10">
          <div className="text-2xl font-bold tracking-wide">CLUBHOUSE</div>
          <div className="mt-1 text-xs tracking-[0.2em] text-emerald-200">CLUB MANAGEMENT</div>
        </div>
        <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-emerald-200">Workspace</div>
        <nav className="space-y-2">
          {navigation.map((item, index) => (
            <div key={item} className={`rounded-lg px-4 py-3 text-sm ${index === 0 ? "bg-white/15 font-semibold text-white" : "text-emerald-50 hover:bg-white/10"}`}>
              {item}
            </div>
          ))}
        </nav>
        <div className="mt-12 border-t border-white/15 pt-5 text-xs text-emerald-200">
          DEVELOPMENT PREVIEW<br />
          <span className="mt-2 inline-block text-white">{clubName}</span>
        </div>
      </aside>

      <section className="min-w-0 flex-1 p-6 md:p-10">
        <header className="mb-9 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-sm text-gray-500">Tuesday, December 15, 2026</div>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">Good morning, Club Manager</h1>
            <p className="mt-2 text-sm text-gray-500">Here's what's happening at your club today.</p>
          </div>
          <div className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm shadow-sm">
            {clubName}
          </div>
        </header>

        {error && (
  <div className="mb-6 rounded-lg bg-red-50 p-4 text-sm text-red-700">
    <strong>Supabase Error:</strong> {error.message}
    <div className="mt-2">Code: {error.code}</div>
  </div>
)}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Total Members", value: "842", note: "Active memberships" },
            { label: "On Club Grounds", value: "126", note: "Today's activity" },
            { label: "Upcoming Events", value: "8", note: "Next 30 days" },
            { label: "Announcements", value: "4", note: "Currently published" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="text-sm text-gray-500">{stat.label}</div>
              <div className="mt-3 text-3xl font-semibold">{stat.value}</div>
              <div className="mt-2 text-xs text-gray-400">{stat.note}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Upcoming Events</h2>
              <span className="text-sm text-emerald-700">View calendar →</span>
            </div>
            <div className="space-y-5">
              {events.map((event) => (
                <div key={event.name} className="flex gap-4 border-b border-gray-100 pb-5 last:border-0 last:pb-0">
                  <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg bg-[#edf3ed]">
                    <span className="text-lg font-bold">{event.date}</span>
                    <span className="text-[10px] font-semibold tracking-widest text-gray-500">{event.month}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium">{event.name}</div>
                    <div className="mt-1 text-sm text-gray-500">{event.detail}</div>
                    <span className="mt-2 inline-block rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">{event.type}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Club Announcements</h2>
              <span className="text-sm text-emerald-700">View all →</span>
            </div>
            <div className="space-y-5">
              {announcements.map((item) => (
                <div key={item.title} className="border-b border-gray-100 pb-5 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium">{item.title}</h3>
                    <span className="shrink-0 text-xs text-gray-400">{item.time}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-gray-500">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl bg-[#e8efe8] p-5">
          <div className="font-semibold text-[#244b36]">Welcome to Clubhouse</div>
          <p className="mt-1 text-sm text-[#526b59]">
            Your club's management workspace. Club identity is now retrieved from your Supabase database. Other dashboard information is still sample data.
          </p>
        </div>

        <footer className="mt-8 text-center text-xs text-gray-400">
          CLUBHOUSE · DEVELOPMENT PREVIEW · SAMPLE DATA ONLY
        </footer>
      </section>
    </main>
  );
}

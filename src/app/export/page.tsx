import Navbar from "@/components/Navbar";

const sampleSessions = [
  {
    classTitle: "Woodshop Basics",
    date: "Jan 12, 2027",
    startTime: "9:00 AM",
    endTime: "12:00 PM",
    room: "Woodshop",
    instructor: "Jamie Rivera",
  },
];

export default function ExportPage() {
  return (
    <main className="min-h-screen bg-stone-50">
      <Navbar />
      <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-800">CSV export</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">Export preview</h1>
        <p className="mt-3 max-w-2xl leading-7 text-stone-600">
          Review the fields that will be included when scheduled classes are exported to CSV.
        </p>
        <div className="mt-8 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <caption className="sr-only">Sample scheduled class ready for export</caption>
              <thead className="border-b border-stone-200 bg-stone-100 text-xs uppercase tracking-wide text-stone-600">
                <tr>
                  {["Class title", "Date", "Start time", "End time", "Room", "Instructor"].map((heading) => (
                    <th key={heading} scope="col" className="px-5 py-3 font-semibold">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-stone-700">
                {sampleSessions.map((session) => (
                  <tr key={`${session.classTitle}-${session.date}`}>
                    <td className="px-5 py-4 font-medium text-stone-950">{session.classTitle}</td>
                    <td className="px-5 py-4">{session.date}</td>
                    <td className="px-5 py-4">{session.startTime}</td>
                    <td className="px-5 py-4">{session.endTime}</td>
                    <td className="px-5 py-4">{session.room}</td>
                    <td className="px-5 py-4">{session.instructor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

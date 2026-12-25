const JOBS = [
  { title: "See what sold", text: "Daily sales and orders for each machine, recorded as they happen." },
  { title: "Know when to restock", text: "Reminders when a machine is running low, so you only travel when you need to." },
  { title: "Manage products and orders", text: "Look after products, orders and equipment in one place, from a computer." },
];

export default function Software() {
  return (
    <section className="bg-ice">
      <div className="page py-20 lg:py-28">
        <h2 className="max-w-[22ch]">Run every machine from your desk</h2>
        <dl className="mt-10 grid gap-10 md:grid-cols-3">
          {JOBS.map((j) => (
            <div key={j.title}>
              <dt><h3>{j.title}</h3></dt>
              <dd className="mt-2 max-w-[40ch] text-slate">{j.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

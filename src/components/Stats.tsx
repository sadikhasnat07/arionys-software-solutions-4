export default function Stats() {
  const stats = [
    { label: "Projects Completed", value: "250+" },
    { label: "Happy Clients", value: "120+" },
    { label: "Success Rate", value: "99%" },
    { label: "Team Members", value: "45+" },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-background/50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl font-bold gradient-text mb-2">{stat.value}</div>
              <div className="text-foreground/50 font-medium uppercase tracking-wider text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

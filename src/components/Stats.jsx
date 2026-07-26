const Stats = () => {
  const stats = [
    { label: "Projects Delivered", value: "450+" },
    { label: "Brands Elevated", value: "50+" },
    { label: "Impressions Generated", value: "12M+" },
    { label: "Client Retention", value: "98%" }
  ];

  return (
    <section className="bg-primary text-white py-16 md:py-20 border-y border-white/10">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 text-center divide-x-0 lg:divide-x lg:divide-white/10">
          {stats.map((stat, idx) => (
            <div key={idx} className={`flex flex-col space-y-2 reveal-hidden delay-${(idx + 1) * 100}`}>
              <span className="text-5xl md:text-6xl font-bold tracking-tight">{stat.value}</span>
              <span className="text-white/60 font-medium tracking-wide uppercase text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

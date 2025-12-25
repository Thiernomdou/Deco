"use client";

export default function StatsSection() {
  const stats = [
    {
      value: "1000",
      label: "designs générés",
    },
    {
      value: "+ 150 k",
      label: "utilisateurs",
    },
    {
      value: "En activité depuis",
      subValue: "2024",
    },
    {
      value: "4",
      label: "styles disponibles",
    },
  ];

  return (
    <section className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center border-r border-gray-100 last:border-r-0 pr-8 last:pr-0"
            >
              <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              {stat.subValue && (
                <div className="text-2xl sm:text-3xl font-bold text-orange-500 mb-2">
                  {stat.subValue}
                </div>
              )}
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


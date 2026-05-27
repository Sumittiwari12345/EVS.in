import { stats } from '../../data/site'
import { Counter } from '../ui/Counter'

export function StatsSection() {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-display font-bold text-evs-navy mb-2">
                <Counter end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-sm text-evs-slate font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

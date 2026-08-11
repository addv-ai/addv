import { STATS } from "@/lib/content";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { Reveal } from "@/components/motion/reveal";

export function StatsRow() {
  return (
    <Reveal className="border-border bg-border grid gap-px overflow-hidden rounded-2xl border sm:grid-cols-2 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <div key={s.label} className="bg-card p-7 sm:p-8">
          <p className="text-primary text-[clamp(2.3rem,4.2vw,3.2rem)] leading-none font-extrabold tracking-[-0.045em]">
            <NumberTicker value={s.value} delay={i * 90} />
          </p>
          <p className="text-foreground-subtle font-mono-label mt-4">{s.label}</p>
          <p className="text-foreground-muted mt-2 text-[0.89rem] leading-relaxed">{s.detail}</p>
        </div>
      ))}
    </Reveal>
  );
}

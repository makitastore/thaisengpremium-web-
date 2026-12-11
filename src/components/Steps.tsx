export function Steps({ steps }: { steps: { title: string; body: React.ReactNode }[] }) {
  return (
    <ol className="space-y-8">
      {steps.map((s, i) => (
        <li key={s.title} className="flex gap-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-lg text-white">
            {i + 1}
          </span>
          <div className="pt-1.5">
            <h2 className="text-[20px] font-medium">{s.title}</h2>
            <div className="mt-2 leading-relaxed text-muted">{s.body}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

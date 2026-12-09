/** Screen title + one-line hint at the top of each auth card. */
export function AuthHeading({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="mb-6">
      <h1 className="text-xl font-strong text-ink">{title}</h1>
      <p className="mt-1 text-md text-muted">{hint}</p>
    </div>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-24">
      <div className="ratio text-terracotta mb-3">Errata</div>
      <h1 className="font-display text-[clamp(5rem,15vw,12rem)] font-light leading-[0.85] text-forest tracking-tightest">
        404.
      </h1>
      <p className="text-ink-soft text-lg mt-6 max-w-prose">
        That page doesn&rsquo;t exist — or it has moved.
      </p>
      <div className="mt-8 flex gap-3 flex-wrap">
        <Link href="/" className="btn btn-primary">
          ← Back to overview
        </Link>
        <Link href="/modules" className="btn btn-secondary">
          Course outline
        </Link>
      </div>
    </div>
  );
}

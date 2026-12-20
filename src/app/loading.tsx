export default function Loading() {
  return (
    <div className="bg-navy-dark min-h-[70vh] flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-white/20 border-t-gold-soft animate-spin" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
          Loading…
        </p>
      </div>
    </div>
  );
}

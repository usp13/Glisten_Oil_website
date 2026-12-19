export default function Loading() {
  return (
    <div className="bg-white min-h-[60vh] flex items-center justify-center px-4">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-[#E7DDD0] border-t-[#9A6324] animate-spin" />
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9A6324]">
          Loading…
        </p>
      </div>
    </div>
  );
}

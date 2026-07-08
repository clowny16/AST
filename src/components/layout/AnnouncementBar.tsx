'use client';

export function AnnouncementBar() {
  return (
    <div className="bg-black text-white py-2 text-center overflow-hidden">
      <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] announcement-pulse">
        Complimentary Shipping on Orders Over $250
      </p>
    </div>
  );
}
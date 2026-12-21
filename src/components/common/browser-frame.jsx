import React from "react";

const BrowserFrame = ({ url, children, className = "" }) => (
  <div
    className={`overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(21,18,27,0.28)] ${className}`}
  >
    <div className="flex items-center gap-3 border-b border-line bg-sand px-4 py-2.5">
      <div className="flex shrink-0 gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
      </div>
      <div className="mx-auto min-w-0 max-w-[16rem] flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-xs text-mute">
        {url}
      </div>
      <div className="hidden w-12 shrink-0 sm:block" aria-hidden="true" />
    </div>
    {children}
  </div>
);

export default BrowserFrame;

"use client";

import { Button } from "@/components/ui/button";

export default function Error() {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-6">
        <h1 className="text-3xl md:text-4xl font-light">Something went wrong</h1>
        <p className="text-white/70">
          We couldn&apos;t load the page. Please try again.
        </p>
        <Button
          onClick={() => window.location.reload()}
          className="px-8 py-4 font-light tracking-widest uppercase text-xs border border-white/20 hover:bg-white hover:text-black transition-all duration-500 bg-transparent text-white"
        >
          Reload
        </Button>
      </div>
    </div>
  );
}

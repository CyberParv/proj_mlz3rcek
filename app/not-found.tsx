import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-6">
        <h1 className="text-3xl md:text-4xl font-light">Page not found</h1>
        <p className="text-white/70">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Button
          className="px-8 py-4 font-light tracking-widest uppercase text-xs border border-white/20 hover:bg-white hover:text-black transition-all duration-500 bg-transparent text-white"
          asChild
        >
          <a href="/">Return Home</a>
        </Button>
      </div>
    </div>
  );
}

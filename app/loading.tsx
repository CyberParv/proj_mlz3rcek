import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="w-full max-w-xl space-y-6 px-6">
        <Skeleton className="h-10 w-3/4 bg-white/10" />
        <Skeleton className="h-6 w-full bg-white/10" />
        <Skeleton className="h-64 w-full bg-white/10" />
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Package } from "lucide-react";

export function Header() {
  return (
    <header className="border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-14 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center justify-between gap-3 group">
            {/* <div className="p-2 bg-gradient-hero rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
              <Package className="h-6 w-6 text-white" />
            </div> */}
            <img src="/Brand-Clamp.png" alt="logo" className="w-[120px] sm:w-40" />
          </Link>

          <div>
            <h1 className="text-base sm:text-xl font-bold text-foreground">Service Tracker</h1>
            <p className="text-[10px] sm:text-xs text-muted-foreground">Track your services—no login required</p>
          </div>
        </div>
      </div>
    </header>
  );
}

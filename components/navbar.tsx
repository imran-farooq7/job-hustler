// import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from "@/components/ui/button";
import { UserButton } from "@clerk/nextjs";

export default function Navbar() {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <span className="text-xl font-bold text-gray-900">Job Hustler</span>

        {/* User Avatar and Info */}
        <UserButton />
      </div>
    </header>
  );
}

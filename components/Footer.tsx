import { profile } from "@/lib/profile";
import LiquidHeart from "./micro/LiquidHeart";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-8 pb-24 dark:border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="flex items-center justify-center gap-1.5 text-center text-neutral-600 dark:text-neutral-400">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built with
          </span>
          <LiquidHeart />
          <span>using Next.js &amp; TailwindCSS</span>
        </p>
      </div>
    </footer>
  );
}

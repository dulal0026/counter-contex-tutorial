import Link from "next/link";
import ThemeToggle from "@/components/ThemeToogle";

export default function Header() {
  return (
    <header
      className="flex items-center justify-between
                 border-b p-4
                 bg-white dark:bg-gray-900
                 text-gray-900 dark:text-white
                 dark:border-gray-700"
    >
      <Link href="/" className="text-xl font-bold">
        React Context
      </Link>

      <ThemeToggle />
    </header>
  );
}
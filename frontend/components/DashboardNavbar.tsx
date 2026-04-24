import ThemeToggle from "@/components/ThemeToggle";

export default function DashboardNavbar() {
  return (
    <div className="flex items-center justify-between p-4 border-b
                    bg-white text-gray-900
                    dark:bg-gray-900 dark:text-gray-100 dark:border-gray-800">
      <div className="font-bold">لوحة التحكم</div>
      <ThemeToggle />
    </div>
  );
}

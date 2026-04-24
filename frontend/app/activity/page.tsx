"use client";

import ProtectedPage from "@/components/ProtectedPage";
import { useActivity } from "@/hooks/useActivity";
import TimelineItem from "@/components/TimelineItem";

export default function ActivityPage() {
  const { items, loading } = useActivity();

  return (
    <ProtectedPage>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Activity Timeline</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
            {items.length ? (
              items.map((item, i) => <TimelineItem key={i} item={item} />)
            ) : (
              <p>No activity found.</p>
            )}
          </div>
        )}
      </div>
    </ProtectedPage>
  );
}

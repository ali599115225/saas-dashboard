import { Bell, AlertTriangle, FileDiff, Activity } from "lucide-react";

export default function TimelineItem({ item }) {
  return (
    <div className="border-l-4 pl-4 mb-6 relative">
      <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-blue-600"></div>

      {item.type === "log" && (
        <div>
          <p className="font-bold flex items-center gap-2">
            <Activity size={16} /> Log: {item.action}
          </p>
          <pre className="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded mt-1">
            {item.details}
          </pre>
        </div>
      )}

      {item.type === "audit" && (
        <div>
          <p className="font-bold flex items-center gap-2">
            <FileDiff size={16} /> Audit: {item.action}
          </p>
          <p className="text-xs text-gray-500">Before / After</p>
        </div>
      )}

      {item.type === "error" && (
        <div>
          <p className="font-bold text-red-600 flex items-center gap-2">
            <AlertTriangle size={16} /> Error: {item.message}
          </p>
          <p className="text-xs text-gray-500">{item.route}</p>
        </div>
      )}

      {item.type === "notification" && (
        <div>
          <p className="font-bold flex items-center gap-2">
            <Bell size={16} /> {item.title}
          </p>
          <p className="text-sm">{item.message}</p>
        </div>
      )}

      <p className="text-xs text-gray-400 mt-1">
        {new Date(item.createdAt).toLocaleString()}
      </p>
    </div>
  );
}

"use client";

import { useState } from "react";
import { globalSearch } from "@/lib/search";

export default function GlobalSearchBox() {
  const [q, setQ] = useState("");
  const [results, setResults] = useState<any>(null);

  const search = async (value: string) => {
    setQ(value);
    if (value.length < 2) return;

    const res = await globalSearch(value);
    setResults(res.data);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto">
      <input
        type="text"
        placeholder="Search everything..."
        className="w-full border p-2 rounded"
        value={q}
        onChange={(e) => search(e.target.value)}
      />

      {results && (
        <div className="absolute top-12 left-0 w-full bg-white shadow-lg rounded p-4 z-50">
          {/* Users */}
          {results.users?.length > 0 && (
            <div>
              <h3 className="font-bold mb-2">Users</h3>
              {results.users.map((u: any) => (
                <div key={u.id} className="p-2 border-b">
                  {u.name} — {u.email}
                </div>
              ))}
            </div>
          )}

          {/* Logs */}
          {results.logs?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-bold mb-2">Logs</h3>
              {results.logs.map((l: any) => (
                <div key={l.id} className="p-2 border-b">
                  {l.action}
                </div>
              ))}
            </div>
          )}

          {/* Sessions */}
          {results.sessions?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-bold mb-2">Sessions</h3>
              {results.sessions.map((s: any) => (
                <div key={s.id} className="p-2 border-b">
                  IP: {s.ip}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

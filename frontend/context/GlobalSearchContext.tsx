"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { globalSearch } from "@/lib/search";

type GlobalSearchContextType = {
  openSearch: () => void;
};

const GlobalSearchContext = createContext<GlobalSearchContextType>({
  openSearch: () => {},
});

export function GlobalSearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setQ("");
    setResults(null);
  };

  const handleSearch = async (value: string) => {
    setQ(value);
    if (value.length < 2) {
      setResults(null);
      return;
    }
    setLoading(true);
    const res = await globalSearch(value);
    setResults(res.data);
    setLoading(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <GlobalSearchContext.Provider value={{ openSearch: handleOpen }}>
      {children}

      {open && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center bg-black/40 pt-24">
          <div className="w-full max-w-xl rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg">
            <div className="border-b border-gray-200 dark:border-gray-800 px-4 py-2 flex items-center gap-2">
              <input
                autoFocus
                value={q}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search users, logs, sessions..."
                className="w-full bg-transparent outline-none text-sm text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500"
              />
              <button
                onClick={handleClose}
                className="text-xs text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
              >
                Esc
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto px-4 py-3 text-sm">
              {loading && <p className="text-gray-500">Searching...</p>}

              {!loading && !results && q.length < 2 && (
                <p className="text-gray-500">
                  Type at least 2 characters to search.
                </p>
              )}

              {!loading && results && (
                <div className="space-y-4">
                  {results.users?.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-700 dark:text-gray-200">
                        Users
                      </h3>
                      <div className="space-y-1">
                        {results.users.map((u: any) => (
                          <div
                            key={u.id}
                            className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200"
                          >
                            {u.name} — {u.email}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.logs?.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-700 dark:text-gray-200">
                        Logs
                      </h3>
                      <div className="space-y-1">
                        {results.logs.map((l: any) => (
                          <div
                            key={l.id}
                            className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200"
                          >
                            {l.action}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.sessions?.length > 0 && (
                    <div>
                      <h3 className="font-semibold mb-1 text-gray-700 dark:text-gray-200">
                        Sessions
                      </h3>
                      <div className="space-y-1">
                        {results.sessions.map((s: any) => (
                          <div
                            key={s.id}
                            className="px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200"
                          >
                            IP: {s.ip}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {!results.users?.length &&
                    !results.logs?.length &&
                    !results.sessions?.length && (
                      <p className="text-gray-500">No results found.</p>
                    )}
                </div>
              )}
            </div>

            <div className="border-t border-gray-200 dark:border-gray-800 px-4 py-2 text-[11px] text-gray-500 flex justify-between">
              <span>Press Esc to close</span>
              <span>Ctrl + K</span>
            </div>
          </div>
        </div>
      )}
    </GlobalSearchContext.Provider>
  );
}

export const useGlobalSearch = () => useContext(GlobalSearchContext);

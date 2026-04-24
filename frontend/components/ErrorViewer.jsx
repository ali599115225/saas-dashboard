export default function ErrorViewer({ error }) {
  return (
    <div className="text-sm">
      <p className="font-bold mb-2">Message</p>
      <pre className="bg-red-50 dark:bg-red-900 p-3 rounded text-red-700 dark:text-red-300">
        {error.message}
      </pre>

      <p className="font-bold mt-4 mb-2">Stack Trace</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded whitespace-pre-wrap">
        {error.stack}
      </pre>

      <p className="font-bold mt-4 mb-2">Request Data</p>
      <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded whitespace-pre-wrap">
        {JSON.stringify(
          {
            route: error.route,
            method: error.method,
            body: JSON.parse(error.body || "{}"),
            query: JSON.parse(error.query || "{}"),
            params: JSON.parse(error.params || "{}"),
          },
          null,
          2
        )}
      </pre>
    </div>
  );
}

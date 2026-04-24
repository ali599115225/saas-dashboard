export default function DiffViewer({ before, after }) {
  const beforeObj = before ? JSON.parse(before) : {};
  const afterObj = after ? JSON.parse(after) : {};

  const keys = Array.from(
    new Set([...Object.keys(beforeObj), ...Object.keys(afterObj)])
  );

  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <h3 className="font-bold mb-2">Before</h3>
        <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded">
          {JSON.stringify(beforeObj, null, 2)}
        </pre>
      </div>

      <div>
        <h3 className="font-bold mb-2">After</h3>
        <pre className="bg-gray-100 dark:bg-gray-800 p-3 rounded">
          {JSON.stringify(afterObj, null, 2)}
        </pre>
      </div>
    </div>
  );
}

export default function GeneralTab({ settings, save }) {
  const [siteName, setSiteName] = useState(settings.siteName || "");
  const [siteDescription, setSiteDescription] = useState(settings.siteDescription || "");

  return (
    <div className="flex flex-col gap-4">
      <input
        className="border p-2 rounded"
        placeholder="Site Name"
        value={siteName}
        onChange={(e) => setSiteName(e.target.value)}
      />

      <textarea
        className="border p-2 rounded"
        placeholder="Site Description"
        value={siteDescription}
        onChange={(e) => setSiteDescription(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => save({ siteName, siteDescription })}
      >
        Save
      </button>
    </div>
  );
}

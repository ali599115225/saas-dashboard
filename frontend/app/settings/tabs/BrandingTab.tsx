export default function BrandingTab({ settings, save }) {
  const [logo, setLogo] = useState(settings.logo || "");
  const [favicon, setFavicon] = useState(settings.favicon || "");

  return (
    <div className="flex flex-col gap-4">
      <input
        className="border p-2 rounded"
        placeholder="Logo URL"
        value={logo}
        onChange={(e) => setLogo(e.target.value)}
      />

      <input
        className="border p-2 rounded"
        placeholder="Favicon URL"
        value={favicon}
        onChange={(e) => setFavicon(e.target.value)}
      />

      <button
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() => save({ logo, favicon })}
      >
        Save
      </button>
    </div>
  );
}

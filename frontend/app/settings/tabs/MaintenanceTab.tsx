export default function MaintenanceTab({ settings, save }) {
  const [maintenance, setMaintenance] = useState(settings.maintenance || "off");

  return (
    <div className="flex flex-col gap-4">
      <select className="border p-2 rounded" value={maintenance} onChange={(e) => setMaintenance(e.target.value)}>
        <option value="off">Off</option>
        <option value="on">On</option>
      </select>

      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => save({ maintenance })}>
        Save
      </button>
    </div>
  );
}

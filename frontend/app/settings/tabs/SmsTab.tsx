export default function SmsTab({ settings, save }) {
  const [smsKey, setSmsKey] = useState(settings.smsKey || "");
  const [smsSecret, setSmsSecret] = useState(settings.smsSecret || "");

  return (
    <div className="flex flex-col gap-4">
      <input className="border p-2 rounded" placeholder="SMS Key" value={smsKey} onChange={(e) => setSmsKey(e.target.value)} />
      <input className="border p-2 rounded" placeholder="SMS Secret" value={smsSecret} onChange={(e) => setSmsSecret(e.target.value)} />

      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => save({ smsKey, smsSecret })}>
        Save
      </button>
    </div>
  );
}

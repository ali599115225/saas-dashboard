export default function SecurityTab({ settings, save }) {
  const [sessionTimeout, setSessionTimeout] = useState(settings.sessionTimeout || "30");
  const [passwordPolicy, setPasswordPolicy] = useState(settings.passwordPolicy || "");

  return (
    <div className="flex flex-col gap-4">
      <input className="border p-2 rounded" placeholder="Session Timeout (minutes)" value={sessionTimeout} onChange={(e) => setSessionTimeout(e.target.value)} />
      <input className="border p-2 rounded" placeholder="Password Policy" value={passwordPolicy} onChange={(e) => setPasswordPolicy(e.target.value)} />

      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => save({ sessionTimeout, passwordPolicy })}>
        Save
      </button>
    </div>
  );
}

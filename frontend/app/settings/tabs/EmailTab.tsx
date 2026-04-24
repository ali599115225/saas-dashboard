export default function EmailTab({ settings, save }) {
  const [smtpHost, setSmtpHost] = useState(settings.smtpHost || "");
  const [smtpUser, setSmtpUser] = useState(settings.smtpUser || "");
  const [smtpPass, setSmtpPass] = useState(settings.smtpPass || "");

  return (
    <div className="flex flex-col gap-4">
      <input className="border p-2 rounded" placeholder="SMTP Host" value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} />
      <input className="border p-2 rounded" placeholder="SMTP User" value={smtpUser} onChange={(e) => setSmtpUser(e.target.value)} />
      <input className="border p-2 rounded" placeholder="SMTP Password" value={smtpPass} onChange={(e) => setSmtpPass(e.target.value)} />

      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => save({ smtpHost, smtpUser, smtpPass })}>
        Save
      </button>
    </div>
  );
}

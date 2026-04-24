export default function ApiTab({ settings, save }) {
  const [publicKey, setPublicKey] = useState(settings.publicKey || "");
  const [secretKey, setSecretKey] = useState(settings.secretKey || "");

  return (
    <div className="flex flex-col gap-4">
      <input className="border p-2 rounded" placeholder="Public Key" value={publicKey} onChange={(e) => setPublicKey(e.target.value)} />
      <input className="border p-2 rounded" placeholder="Secret Key" value={secretKey} onChange={(e) => setSecretKey(e.target.value)} />

      <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => save({ publicKey, secretKey })}>
        Save
      </button>
    </div>
  );
}

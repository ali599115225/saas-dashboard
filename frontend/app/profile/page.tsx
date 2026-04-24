"use client";

import { useState, useEffect } from "react";
import ProtectedPage from "@/components/ProtectedPage";
import { useProfile } from "@/hooks/useProfile";

export default function ProfilePage() {
  const {
    profile,
    activity,
    loading,
    activityLoading,
    message,
    saveProfile,
    savePassword,
    saveAvatar,
    saveTwoFactor,
  } = useProfile();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [avatar, setAvatar] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name || "");
      setEmail(profile.email || "");
      setAvatar(profile.avatar || "");
      setTwoFactorEnabled(!!profile.twoFactorEnabled);
    }
  }, [profile]);

  return (
    <ProtectedPage>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>

        {message && (
          <div className="mb-4 p-3 bg-green-600 text-white rounded">
            {message}
          </div>
        )}

        {loading || !profile ? (
          <p>Loading...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Avatar + Basic Info */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow flex flex-col gap-4 lg:col-span-1">
              <h2 className="text-xl font-bold mb-2">Avatar & Info</h2>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-300 overflow-hidden">
                  {avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={avatar}
                      alt="Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">
                      No Avatar
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <input
                    className="border p-2 rounded w-full text-sm"
                    placeholder="Avatar URL"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                  />
                  <button
                    className="mt-2 px-3 py-1 bg-blue-600 text-white text-xs rounded"
                    onClick={() => saveAvatar(avatar)}
                  >
                    Save Avatar
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3 mt-4">
                <input
                  className="border p-2 rounded"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  className="border p-2 rounded"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                  onClick={() => saveProfile({ name, email })}
                >
                  Save Profile
                </button>
              </div>
            </div>

            {/* Password + 2FA */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow flex flex-col gap-4 lg:col-span-1">
              <h2 className="text-xl font-bold mb-2">Security</h2>

              <div className="flex items-center justify-between border p-3 rounded">
                <div>
                  <p className="font-semibold">Two-Factor Authentication</p>
                  <p className="text-sm text-gray-500">
                    Add an extra layer of security to your account.
                  </p>
                </div>

                <button
                  className={`px-3 py-1 text-xs rounded ${
                    twoFactorEnabled
                      ? "bg-green-600 text-white"
                      : "bg-gray-300 dark:bg-gray-700"
                  }`}
                  onClick={() => {
                    const next = !twoFactorEnabled;
                    setTwoFactorEnabled(next);
                    saveTwoFactor(next);
                  }}
                >
                  {twoFactorEnabled ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                <input
                  type="password"
                  className="border p-2 rounded"
                  placeholder="Current Password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />

                <input
                  type="password"
                  className="border p-2 rounded"
                  placeholder="New Password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />

                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded"
                  onClick={() =>
                    savePassword({ currentPassword, newPassword })
                  }
                >
                  Change Password
                </button>
              </div>
            </div>

            {/* Activity Log */}
            <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow flex flex-col gap-4 lg:col-span-1">
              <h2 className="text-xl font-bold mb-2">Activity Log</h2>

              {activityLoading ? (
                <p>Loading activity...</p>
              ) : activity.length ? (
                <div className="max-h-80 overflow-y-auto text-sm">
                  {activity.map((log) => (
                    <div
                      key={log.id}
                      className="border-b dark:border-gray-800 py-2"
                    >
                      <p className="font-semibold">{log.action}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(log.createdAt).toLocaleString()} — IP:{" "}
                        {log.ip}
                      </p>
                      {log.details && (
                        <pre className="mt-1 text-xs whitespace-pre-wrap">
                          {log.details}
                        </pre>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-500">No activity found.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </ProtectedPage>
  );
}

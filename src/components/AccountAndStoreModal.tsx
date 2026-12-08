"use client";

import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Database,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { SubjectPack } from "@/types/study";

interface DeviceSessionItem {
  id: string;
  device_label: string;
  last_active_at: string;
}

interface AuthUser {
  id: string;
  username: string;
  displayName: string;
  role: string;
  maxDevices: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
  dbMode: "local-first" | "neon-postgres" | "checking";
  subjects: SubjectPack[];
  unlockedCodes: string[];
  onUnlockSubjectLocal: (code: string) => void;
  onRefreshAuth: () => void;
}

export function AccountAndStoreModal({
  open,
  onClose,
  dbMode,
  subjects,
  unlockedCodes,
  onUnlockSubjectLocal,
  onRefreshAuth,
}: Props) {
  const [tab, setTab] = useState<"login" | "store" | "admin">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [devices, setDevices] = useState<DeviceSessionItem[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [limitConflict, setLimitConflict] = useState<DeviceSessionItem[] | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const [keyInput, setKeyInput] = useState("");
  const [adminSecret, setAdminSecret] = useState("");
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [keySubject, setKeySubject] = useState("BAI702");
  const [generatedKeys, setGeneratedKeys] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.authenticated) {
          setUser(data.user);
          setDevices(data.devices || []);
          setCurrentSessionId(data.currentSessionId || null);
        } else {
          setUser(null);
        }
      })
      .catch(() => {});
  }, [open]);

  if (!open) return null;

  const handleLogin = async (forceReplaceOldest = false) => {
    setErrMsg(null);
    setStatusMsg(null);
    setLimitConflict(null);

    if (dbMode !== "neon-postgres") {
      if (!username.trim()) {
        setErrMsg("Enter a username to test Local Demo Login.");
        return;
      }
      const simDevices: DeviceSessionItem[] = JSON.parse(
        window.localStorage.getItem(`vtu_sim_devices_${username}`) || "[]"
      );
      if (simDevices.length >= 2 && !forceReplaceOldest) {
        setLimitConflict(simDevices);
        setErrMsg("Local Simulator: 2/2 active devices reached for this credential.");
        return;
      }
      const updated = forceReplaceOldest ? simDevices.slice(1) : simDevices;
      const newDev: DeviceSessionItem = {
        id: `sim-${Date.now()}`,
        device_label: navigator.userAgent.includes("Windows") ? "Browser on Windows" : "Current Browser",
        last_active_at: new Date().toISOString(),
      };
      const finalDevs = [...updated, newDev];
      window.localStorage.setItem(`vtu_sim_devices_${username}`, JSON.stringify(finalDevs));
      setUser({
        id: "local-demo",
        username,
        displayName: username,
        role: "admin",
        maxDevices: 2,
      });
      setDevices(finalDevs);
      setCurrentSessionId(newDev.id);
      setStatusMsg("Signed in (Local Demo Mode). Set DATABASE_URL for live Neon Postgres enforcement.");
      return;
    }

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, forceReplaceOldest }),
    });
    const data = await res.json();
    if (res.status === 409 && data.code === "DEVICE_LIMIT_REACHED") {
      setLimitConflict(data.activeDevices || []);
      setErrMsg(data.error);
      return;
    }
    if (!res.ok) {
      setErrMsg(data.error || "Sign in failed");
      return;
    }
    setUser(data.user);
    setCurrentSessionId(data.currentSessionId);
    setStatusMsg("Signed in with Neon Postgres device-session lock active.");
    onRefreshAuth();
    const me = await fetch("/api/auth/me").then((r) => r.json());
    setDevices(me.devices || []);
  };

  const handleRevokeDevice = async (sessionId: string) => {
    if (dbMode !== "neon-postgres" && user) {
      const next = devices.filter((d) => d.id !== sessionId);
      setDevices(next);
      window.localStorage.setItem(`vtu_sim_devices_${user.username}`, JSON.stringify(next));
      return;
    }
    await fetch("/api/auth/me", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    });
    setDevices((d) => d.filter((item) => item.id !== sessionId));
  };

  const handleLogout = async () => {
    if (dbMode === "neon-postgres") {
      await fetch("/api/auth/logout", { method: "POST" });
    }
    setUser(null);
    setDevices([]);
    onRefreshAuth();
  };

  const handleRedeemKey = async () => {
    setErrMsg(null);
    setStatusMsg(null);
    const code = keyInput.trim().toUpperCase();
    if (!code) return;

    if (dbMode !== "neon-postgres") {
      if (code === "VTU-BAI702-DEMO" || code === "VTU-BAI703-DEMO" || generatedKeys.includes(code)) {
        const subj = code.includes("BAI703") ? "BAI703" : code.includes("BAI702") ? "BAI702" : keySubject;
        onUnlockSubjectLocal(subj);
        setStatusMsg(`Unlocked ${subj} locally. (In production, this validates against Neon license_keys.)`);
        setKeyInput("");
      } else {
        setErrMsg("Try VTU-BAI702-DEMO, VTU-BAI703-DEMO, or generate a key in Seller Admin.");
      }
      return;
    }

    const res = await fetch("/api/keys/redeem", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ keyCode: code }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrMsg(data.error || "Key redemption failed");
      return;
    }
    onUnlockSubjectLocal(data.subjectCode);
    setStatusMsg(data.message);
    setKeyInput("");
  };

  const handleAdminAction = async (action: "create_user" | "create_key") => {
    setErrMsg(null);
    setStatusMsg(null);
    if (dbMode !== "neon-postgres") {
      if (action === "create_key") {
        const fakeKey = `VTU-${keySubject}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
        setGeneratedKeys((k) => [fakeKey, ...k]);
        setStatusMsg(`Generated local test key: ${fakeKey}`);
      } else {
        setStatusMsg(`Local demo note: '${newUsername}' can log in in Local Demo Mode with max 2 devices.`);
      }
      return;
    }

    const res = await fetch("/api/admin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-admin-secret": adminSecret,
      },
      body: JSON.stringify(
        action === "create_user"
          ? { action, username: newUsername, password: newPassword, maxDevices: 2 }
          : { action, subjectCode: keySubject, maxRedemptions: 1 }
      ),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrMsg(data.error || "Admin request failed");
      return;
    }
    if (action === "create_key") {
      setGeneratedKeys((k) => [data.key.keyCode, ...k]);
      setStatusMsg(`Created Neon license key: ${data.key.keyCode}`);
    } else {
      setStatusMsg(`Created user '${data.user.username}' (max 2 devices).`);
      setNewUsername("");
      setNewPassword("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-zinc-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-2xl rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4" />
            <span className="font-bold text-sm">Account, 2-Device Lock & Store</span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-zinc-300 dark:border-zinc-700">
              {dbMode === "neon-postgres" ? "NEON POSTGRES LIVE" : "LOCAL-FIRST MODE"}
            </span>
          </div>
          <button onClick={onClose} className="cursor-pointer p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 pt-3 flex gap-4 border-b border-zinc-200 dark:border-zinc-800">
          {[
            { id: "login", label: "Login & 2-Device Lock" },
            { id: "store", label: "Unlock Packs (Keys)" },
            { id: "admin", label: "Seller Admin" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as "login" | "store" | "admin")}
              className={`cursor-pointer pb-2.5 text-xs font-bold border-b-2 transition ${
                tab === t.id
                  ? "border-zinc-950 text-zinc-950 dark:border-zinc-50 dark:text-zinc-50"
                  : "border-transparent text-zinc-500"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          {errMsg && (
            <div className="rounded-lg border border-zinc-950 dark:border-zinc-100 p-3 text-xs flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errMsg}</span>
            </div>
          )}
          {statusMsg && (
            <div className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-3 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{statusMsg}</span>
            </div>
          )}

          {tab === "login" && (
            <div className="space-y-4">
              {!user ? (
                <div className="space-y-3">
                  <p className="text-xs text-zinc-500">
                    Single-user credentials enforce a hard cap of <strong>2 active devices</strong> per account in Neon Postgres.
                  </p>
                  <input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Username (e.g. manoj_vtu)"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password (any in local demo mode)"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                  />
                  <button
                    onClick={() => handleLogin(false)}
                    className="cursor-pointer w-full py-2.5 rounded-lg bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 text-sm font-bold"
                  >
                    Sign In (Checks 2-Device Cap)
                  </button>

                  {limitConflict && (
                    <div className="p-3 rounded-lg border border-zinc-400 dark:border-zinc-600 space-y-2">
                      <div className="text-xs font-bold">
                        Active Devices Already Signed In ({limitConflict.length}/2):
                      </div>
                      {limitConflict.map((d) => (
                        <div key={d.id} className="text-xs flex justify-between font-mono text-zinc-500">
                          <span>{d.device_label}</span>
                          <span>{d.last_active_at.slice(0, 10)}</span>
                        </div>
                      ))}
                      <button
                        onClick={() => handleLogin(true)}
                        className="cursor-pointer w-full py-2 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
                      >
                        Sign Out Oldest Device & Continue Here
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div>
                      <div className="text-xs text-zinc-500">Signed in as</div>
                      <div className="font-bold text-sm">{user.username}</div>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-bold"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>

                  <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500 mb-2">
                      Active Device Sessions ({devices.length}/{user.maxDevices})
                    </div>
                    <div className="space-y-2">
                      {devices.map((d) => (
                        <div
                          key={d.id}
                          className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs"
                        >
                          <div className="flex items-center gap-2">
                            <Laptop className="w-4 h-4 text-zinc-500" />
                            <div>
                              <div className="font-semibold">
                                {d.device_label}{" "}
                                {d.id === currentSessionId && (
                                  <span className="font-mono text-[10px] underline">(THIS DEVICE)</span>
                                )}
                              </div>
                              <div className="text-zinc-500 font-mono">{d.last_active_at.slice(0, 16)}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRevokeDevice(d.id)}
                            className="cursor-pointer p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
                            title="Revoke device session"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === "store" && (
            <div className="space-y-4">
              <div className="space-y-2">
                {subjects.map((s) => {
                  const unlocked = s.isFree || unlockedCodes.includes(s.code);
                  return (
                    <div
                      key={s.code}
                      className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 flex items-center justify-between"
                    >
                      <div>
                        <div className="font-mono text-xs font-bold text-zinc-500">{s.code}</div>
                        <div className="text-sm font-bold">{s.title}</div>
                      </div>
                      {unlocked ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-[11px] font-mono font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" /> {s.isFree ? "FREE" : "UNLOCKED"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-zinc-300 dark:border-zinc-700 text-[11px] font-mono font-bold">
                          <Lock className="w-3.5 h-3.5" /> ₹{s.priceInr} · KEY
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <label className="block text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                  Redeem License Key
                </label>
                <div className="flex gap-2">
                  <input
                    value={keyInput}
                    onChange={(e) => setKeyInput(e.target.value)}
                    placeholder="Try VTU-BAI702-DEMO"
                    className="flex-1 px-3 py-2 text-sm font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900"
                  />
                  <button
                    onClick={handleRedeemKey}
                    className="cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
                  >
                    <KeyRound className="w-3.5 h-3.5" /> Unlock
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === "admin" && (
            <div className="space-y-4">
              {dbMode === "neon-postgres" && (
                <input
                  type="password"
                  value={adminSecret}
                  onChange={(e) => setAdminSecret(e.target.value)}
                  placeholder="ADMIN_SECRET (from Vercel / .env.local)"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                />
              )}

              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                  <UserPlus className="w-4 h-4" /> Issue Buyer Account (Max 2 Devices)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder="Student username"
                    className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                  />
                  <input
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Temp password (6+ chars)"
                    className="px-3 py-2 text-xs rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                  />
                </div>
                <button
                  onClick={() => handleAdminAction("create_user")}
                  className="cursor-pointer px-4 py-2 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
                >
                  Create Buyer Account
                </button>
              </div>

              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 space-y-2.5">
                <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-zinc-500">
                  <KeyRound className="w-4 h-4" /> Mint Single-Use License Key
                </div>
                <div className="flex gap-2">
                  <input
                    value={keySubject}
                    onChange={(e) => setKeySubject(e.target.value)}
                    placeholder="BAI702"
                    className="w-32 px-3 py-2 text-xs font-mono rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950"
                  />
                  <button
                    onClick={() => handleAdminAction("create_key")}
                    className="cursor-pointer px-4 py-2 rounded-lg bg-zinc-950 text-white dark:bg-zinc-50 dark:text-zinc-950 text-xs font-bold"
                  >
                    Generate Unlock Key
                  </button>
                </div>
                {generatedKeys.length > 0 && (
                  <div className="space-y-1 pt-2">
                    {generatedKeys.map((k) => (
                      <div key={k} className="font-mono text-xs px-2.5 py-1.5 rounded border border-zinc-200 dark:border-zinc-800">
                        {k}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


"use client";

import { useEffect, useState } from "react";
import { AppFrame, useSession, useMzEvent } from "@mz/ui-shared";
import { api } from "../lib/client";

type Notebook = { id: number; title: string; updatedAt: string };

export default function Home() {
  const { user: user, loading: sessionLoading } = useSession(); // base hook → /v1/me
  const greet = useMzEvent("greeting"); // child→parent event
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ notebooks: Notebook[] }>("/notebooks")
      .then((r) => setNotebooks(r.notebooks))
      .catch(() => {
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppFrame brand="app-one" basePath="/app-one">
      <h1 style={{ color: "#621247" }}>
        {sessionLoading ? "در حال خواندن…" : `سلام ${user?.username ?? ""} 👋`}
      </h1>
      <p style={{ color: "#666" }}>اسم از هوکِ بیس (react-query → /v1/me) آمده، نه از این اپ.</p>
      <div
        style={{
          background: "#d9f99d",
          border: "1px solid #65a30d",
          color: "#3f6212",
          borderRadius: 8,
          padding: "6px 12px",
          marginBottom: 12,
        }}
      >
        نسخه ۲ — این تغییر فقط در <strong>app-one</strong> است
      </div>
      <div style={{ marginBottom: 12 }}>
        <button
          type="button"
          onClick={() => greet.emit({ from: "app-one", msg: "سلام از اپ یک 👋" })}
          style={{ background: "#2b6cb0", color: "#fff", border: 0, borderRadius: 6, padding: "8px 14px", cursor: "pointer" }}
        >
          فرستادن پیام به والد (هدر بیس)
        </button>
        {greet.payload ? <span style={{ marginInlineStart: 10, color: "#333" }}>والد دریافت کرد: «{greet.payload.msg}»</span> : null}
      </div>
      <h2
        style={{
          color: "#621247",
        }}
      >
        یادداشت‌های من
      </h2>
      {loading ? <p>در حال بارگذاری…</p> : null}
      <ul>
        {notebooks.map((n) => (
          <li key={n.id}>
            {n.title}{" "}
            <span style={{ color: "#888" }}>
              {new Date(n.updatedAt).toLocaleDateString("fa-IR")}
            </span>
          </li>
        ))}
      </ul>
      <p>
        <a href="/app-two?from=app-one&id=5" style={{ color: "#2b6cb0" }}>
          برو به اپ دو (از app-one)
        </a>
      </p>
    </AppFrame>
  );
}

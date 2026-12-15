// صفحه‌ی اصلی app-one — «کلاینت»: یادداشت‌ها را با core از دروازه می‌گیرد
// و داخل AppFrame + UserMenu از ui-shared نشان می‌دهد.
// مرورگر کوکی sessionId را همراه fetch می‌فرستد؛ اگر ۴۰۱ بیاید، گارد مرکزی
// (lib/client.ts) به /app-one/login می‌فرستد.
"use client";

import { useEffect, useState } from "react";
import { AppFrame, UserMenu } from "@mz/ui-shared";
import { api } from "../lib/client";

type Notebook = { id: number; title: string; updatedAt: string };

export default function Home() {
  const [notebooks, setNotebooks] = useState<Notebook[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<{ notebooks: Notebook[] }>("/v1/notebooks")
      .then((r) => setNotebooks(r.notebooks))
      .catch(() => {
        /* گارد مرکزی ۴۰۱ در lib/client.ts هدایت را انجام می‌دهد */
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppFrame
      brand="app-one"
      basePath="/app-one"
      user={<UserMenu username="علی" />}
    >
      {/* نشانِ نسخه — فقط در app-one؛ تا استقلالِ به‌روزرسانی را ببینیم */}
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
      <h1
        style={{
          color: "#621247",
        }}
      >
        یادداشت‌های من
      </h1>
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

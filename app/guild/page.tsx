"use client";

import { useEffect } from "react";

export default function GuildPage() {
  useEffect(() => {
    const isLogin = localStorage.getItem("login");

    if (!isLogin) {
      window.location.href = "/login";
    }
  }, []);

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>⚔ 길드전 페이지</h1>

      <button
        style={styles.back}
        onClick={() => (window.location.href = "/")}
      >
        메인으로
      </button>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    height: "100vh",
    background: "#0f172a",
    color: "#fff",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: "28px",
    marginBottom: "20px",
  },

  back: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    background: "#3b82f6",
    color: "#fff",
    cursor: "pointer",
  },
};
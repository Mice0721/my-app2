"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const isLogin = localStorage.getItem("login");

    if (!isLogin) {
      window.location.href = "/login";
    }
  }, []);

  const goGuild = () => {
   window.location.href = "/deck";
  };

  const logout = () => {
    localStorage.removeItem("login");
    window.location.href = "/login";
  };

  return (
    <div style={styles.wrapper}>
      <div style={styles.overlay}>
        <div style={styles.container}>
          <h1 style={styles.title}>메인 로비</h1>

          <div style={styles.cardWrap}>
            <button style={styles.card} onClick={goGuild}>
              <div style={styles.cardTitle}>⚔ 길드전</div>
              <div style={styles.cardDesc}>
                길드 간 전투 및 기록 확인
              </div>
            </button>

            {/* 필요하면 카드 추가 가능 */}
            {/* <button style={styles.card}>다른 메뉴</button> */}
          </div>

          <button style={styles.logout} onClick={logout}>
            로그아웃
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    width: "100%",
    height: "100vh",
    background:
      "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #020617 100%)",
  },

  overlay: {
    width: "100%",
    height: "100%",
    backdropFilter: "blur(6px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  container: {
    textAlign: "center" as const,
    color: "#fff",
  },

  title: {
    fontSize: "32px",
    marginBottom: "40px",
    fontWeight: "bold",
  },

  cardWrap: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
  },

  card: {
    width: "220px",
    height: "120px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column" as const,
    justifyContent: "center",
    alignItems: "center",
    transition: "0.2s",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "6px",
  },

  cardDesc: {
    fontSize: "13px",
    opacity: 0.7,
  },

  logout: {
    marginTop: "40px",
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
  },
};
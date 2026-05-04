"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { data } = await supabase
      .from("allowed_users")
      .select("*")
      .eq("email", email.trim())
      .eq("password", password.trim())
      .maybeSingle();

    if (!data) {
      alert("승인 안된 계정 또는 정보 틀림");
      return;
    }

    localStorage.setItem("login", "true");

    alert("로그인 성공");
    window.location.href = "/";
  };

  const goSignup = () => {
    window.location.href = "/signup";
  };

  return (
    <div style={styles.background}>
      <div style={styles.box}>
        <h2 style={styles.title}>로그인</h2>

        <input
          style={styles.input}
          placeholder="아이디"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.loginBtn} onClick={login}>
          로그인
        </button>

        <button style={styles.signupBtn} onClick={goSignup}>
          회원가입
        </button>
      </div>
    </div>
  );
}

const styles = {
  background: {
    width: "100%",
    height: "100vh",
    backgroundImage: "url('/memorial.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  // 🔥 여기만 변경됨 (가로 늘림)
  box: {
    width: "380px", // ← 기존 320px → 380px
    padding: "30px",
    borderRadius: "10px",
    background: "#111827",
    display: "flex",
    flexDirection: "column" as const,
    gap: "12px",
    boxShadow: "0 0 20px rgba(0,0,0,0.8)",
  },

  title: {
    color: "#ffffff",
    textAlign: "center" as const,
  },

  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #555",
    background: "#ffffff",
    color: "#000000",
    outline: "none",
  },

  loginBtn: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#3b82f6",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },

  signupBtn: {
    padding: "10px",
    borderRadius: "6px",
    border: "none",
    background: "#10b981",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
  },
};
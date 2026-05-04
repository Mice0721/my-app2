"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await fetch("/api/admin/pending");
    const json = await res.json();

    if (json.data) {
      setUsers(json.data);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const approve = async (user) => {
    await fetch("/api/admin/approve", {
      method: "POST",
      body: JSON.stringify(user),
    });

    alert("승인 완료");
    loadUsers();
  };

  const reject = async (user) => {
    await fetch("/api/admin/reject", {
      method: "POST",
      body: JSON.stringify(user),
    });

    alert("거절 완료");
    loadUsers();
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>관리자 승인 페이지</h1>

      {users.length === 0 && <p>대기중인 회원 없음</p>}

      {users.map((user) => (
        <div
          key={user.id}
          style={{
            border: "1px solid #ccc",
            padding: 10,
            marginBottom: 10,
          }}
        >
          <p>아이디: {user.email}</p>
          <p>비번: {user.password}</p>

          <button onClick={() => approve(user)}>승인</button>
          <button onClick={() => reject(user)}>거절</button>
        </div>
      ))}
    </div>
  );
}
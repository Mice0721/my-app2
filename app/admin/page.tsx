'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'

// 👉 여기 너 이메일 넣어라 (관리자)
const ADMIN_EMAIL = 'tjdduq821@gmail.com'

export default function Admin() {
  const [email, setEmail] = useState('')
  const [users, setUsers] = useState<any[]>(([]))

  // 👉 처음 들어오면 관리자 체크
  useEffect(() => {
    checkAdmin()
  }, [])

  const checkAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    // 로그인 안되어 있으면 로그인으로
    if (!user) {
      window.location.href = '/login'
      return
    }

    // 🔥 관리자 아니면 튕김
    if (user.email !== ADMIN_EMAIL) {
      alert('관리자만 접근 가능')
      window.location.href = '/'
      return
    }

    // 관리자면 유저 목록 불러오기
    fetchUsers()
  }

  // 👉 유저 목록 가져오기
  const fetchUsers = async () => {
    const { data } = await supabase
      .from('allowed_users')
      .select('*')

    setUsers(data || [])
  }

  // 👉 유저 추가
  const addUser = async () => {
    if (!email) return alert('이메일 입력')

    const { error } = await supabase
      .from('allowed_users')
      .insert([{ email }])

    if (error) {
      alert('추가 실패')
    } else {
      alert('추가 완료')
      setEmail('')
      fetchUsers()
    }
  }

  // 👉 유저 삭제
  const deleteUser = async (email: string) => {
    const { error } = await supabase
      .from('allowed_users')
      .delete()
      .eq('email', email)

    if (error) {
      alert('삭제 실패')
    } else {
      alert('삭제 완료')
      fetchUsers()
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>관리자 페이지</h1>

      {/* 👉 유저 추가 */}
      <div style={{ marginBottom: '20px' }}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일 입력"
          style={{ marginRight: '10px' }}
        />
        <button onClick={addUser}>추가</button>
      </div>

      {/* 👉 유저 목록 */}
      <div>
        {users.map((user, i) => (
          <div key={i} style={{ marginBottom: '10px' }}>
            {user.email}
            <button
              onClick={() => deleteUser(user.email)}
              style={{ marginLeft: '10px' }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
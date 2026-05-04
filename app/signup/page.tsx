'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signup = async () => {
    if (!email || !password) {
      alert('아이디 / 비밀번호 입력')
      return
    }

    const { error } = await supabase
      .from('pending_users')
      .insert([{ email, password }])

    if (error) {
      alert('회원가입 실패')
    } else {
      alert('회원가입 신청 완료 (관리자 승인 대기)')
      window.location.href = '/login'
    }
  }

  return (
    <div style={{
      height: '100vh',
      backgroundImage: 'url(/memorial.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div style={{
        width: '340px',
        backgroundColor: 'rgba(0,0,0,0.7)',
        padding: '30px',
        borderRadius: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        <h2 style={{ color: 'white', textAlign: 'center' }}>회원가입</h2>

        <input
          placeholder="아이디"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: '12px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#fff',
            color: '#000'
          }}
        />

        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: '12px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#fff',
            color: '#000'
          }}
        />

        <button
          onClick={signup}
          style={{
            padding: '12px',
            backgroundColor: '#10b981',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
        >
          회원가입 신청
        </button>

        <button
          onClick={() => window.location.href = '/login'}
          style={{
            padding: '12px',
            backgroundColor: '#6b7280',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer'
          }}
        >
          로그인으로 돌아가기
        </button>
      </div>
    </div>
  )
}
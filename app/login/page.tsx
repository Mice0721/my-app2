'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')

  const login = async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        emailRedirectTo: 'http://localhost:3000'
      }
    })

    if (error) {
      console.log(error)
      alert(error.message)
    } else {
      alert('이메일 확인!')
    }
  }

  return (
    <div style={{
      backgroundImage: 'url(/memorial.png)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>

      <div style={{
        backgroundColor: '#1f2937',
        padding: '40px',
        borderRadius: '10px',
        textAlign: 'center',
        color: 'white',
        width: '300px'
      }}>

        <h1 style={{ marginBottom: '20px' }}>로그인</h1>

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="이메일 입력"
          style={{
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            backgroundColor: 'white',
            color: 'black'
          }}
        />

        <button
          onClick={login}
          style={{
            width: '100%',
            padding: '10px',
            borderRadius: '5px',
            border: 'none',
            backgroundColor: '#4CAF50',
            color: 'white',
            cursor: 'pointer'
          }}
        >
          로그인
        </button>

      </div>
    </div>
  )
}
'use client'

import { useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { user } } = await supabase.auth.getUser()

    // 로그인 안 되어 있으면
    if (!user) {
      window.location.href = '/login'
      return
    }

    // 🔥 허용된 사용자 체크
    const { data } = await supabase
      .from('allowed_users')
      .select('*')
      .eq('email', user.email)

    if (!data || data.length === 0) {
      alert('허용되지 않은 사용자입니다')
      await supabase.auth.signOut()
      window.location.href = '/login'
      return
    }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  return (
    <div style={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative'
    }}>

      {/* 🎮 가운데 버튼 */}
      <button
        onClick={() => window.location.href = '/deck'}
        style={{
          padding: '15px 30px',
          fontSize: '20px',
          cursor: 'pointer'
        }}
      >
        🎮 길드전
      </button>

      {/* 🔻 로그아웃 버튼 */}
      <button
        onClick={logout}
        style={{
          position: 'absolute',
          bottom: '30px',
          padding: '10px 20px',
          cursor: 'pointer'
        }}
      >
        로그아웃
      </button>

    </div>
  )
}
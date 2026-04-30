'use client'

import { useState } from 'react'

export default function DeckPage() {
  const characters = [
    { name: '기사', img: '/char1.png' },
    { name: '마법사', img: '/char2.png' },
    { name: '힐러', img: '/char3.png' },
    { name: '궁수', img: '/char4.png' }
  ]

  const [deck, setDeck] = useState<any[]>([])

  const addToDeck = (char: any) => {
    // 🔥 중복 방지
    if (deck.find(d => d.name === char.name)) {
      alert('이미 선택된 캐릭터')
      return
    }

    // 🔥 최대 3명 제한
    if (deck.length >= 3) {
      alert('최대 3명까지 선택 가능')
      return
    }

    setDeck([...deck, char])
  }

  // 🔥 삭제 기능
  const removeFromDeck = (index: number) => {
    setDeck(deck.filter((_, i) => i !== index))
  }

  return (
    <div style={{ display: 'flex', padding: '20px', gap: '50px' }}>

      {/* 왼쪽: 내 덱 */}
      <div>
        <h2>내 덱</h2>

        <div style={{ display: 'flex', gap: '10px' }}>
          {deck.map((c, i) => (
            <img
              key={i}
              src={c.img}
              alt={c.name}
              width={80}
              style={{ cursor: 'pointer', border: '2px solid red' }}
              onClick={() => removeFromDeck(i)} // 👉 클릭하면 삭제
              title="클릭하면 삭제"
            />
          ))}
        </div>

        <p style={{ marginTop: '10px' }}>
          👉 캐릭터 클릭하면 제거됨
        </p>
      </div>

      {/* 오른쪽: 캐릭터 목록 */}
      <div>
        <h2>캐릭터 선택</h2>

        <div style={{ display: 'flex', gap: '10px' }}>
          {characters.map((char, i) => (
            <img
              key={i}
              src={char.img}
              alt={char.name}
              width={80}
              style={{ cursor: 'pointer' }}
              onClick={() => addToDeck(char)}
            />
          ))}
        </div>
      </div>

    </div>
  )
}
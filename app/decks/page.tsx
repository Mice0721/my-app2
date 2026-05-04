"use client";

import { useState } from "react";
import { decks, Deck } from "../data/decks";

export default function DeckPage() {
  const [selectedDeck, setSelectedDeck] = useState<Deck | null>(null);

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        padding: 40,
        gap: 20,
      }}
    >
      {/* 왼쪽 덱 목록 */}
      <div
        style={{
          width: "35%",
          background: "#111827",
          padding: 20,
          borderRadius: 15,
          overflowY: "auto",
        }}
      >
        <h2 style={{ color: "#fff", marginBottom: 20 }}>
          ⚔ 길드전 덱
        </h2>

        {decks.map((deck, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedDeck(deck)}
            style={{
              display: "flex",
              gap: 5,
              padding: 10,
              marginBottom: 10,
              background:
                selectedDeck === deck ? "#1e293b" : "#1f2937",
              borderRadius: 10,
              cursor: "pointer",
            }}
          >
            {deck.members.map((img, i) => (
              <img
                key={i}
                src={`/${img}`}
                style={{
                  width: 55,
                  height: 55,
                  borderRadius: 8,
                }}
              />
            ))}
          </div>
        ))}
      </div>

      {/* 오른쪽 상세 */}
      <div
        style={{
          width: "65%",
          background: "#111827",
          padding: 30,
          borderRadius: 15,
        }}
      >
        {!selectedDeck && (
          <p style={{ color: "#aaa" }}>덱 선택해라</p>
        )}

        {selectedDeck && (
          <>
            <h2 style={{ color: "#fff" }}>
              {selectedDeck.name}
            </h2>

            {/* 카운터 덱 */}
            <h3 style={{ color: "#ddd", marginTop: 20 }}>
              카운터 덱
            </h3>

            <div style={{ display: "flex", gap: 15 }}>
              {selectedDeck.counter.members.map((img, i) => (
                <img
                  key={i}
                  src={`/${img}`}
                  style={{
                    width: 70,
                    height: 70,
                    borderRadius: 10,
                  }}
                />
              ))}
            </div>

            {/* 장비 */}
            <h3 style={{ color: "#ddd", marginTop: 30 }}>
              장비 추천
            </h3>

            {selectedDeck.counter.equipment.map((eq, i) => (
              <div key={i} style={{ color: "#bbb", marginBottom: 5 }}>
                {eq.hero} → {eq.gear.join(", ")}
              </div>
            ))}

            {/* 공략 */}
            <h3 style={{ color: "#ddd", marginTop: 30 }}>
              공략
            </h3>

            <p style={{ color: "#aaa" }}>
              {selectedDeck.counter.notes}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
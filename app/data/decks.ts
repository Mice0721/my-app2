export interface Deck {
  name: string;
  members: string[];
  counter: {
    members: string[];
    equipment: { hero: string; gear: string[] }[];
    notes: string;
  };
}

export const decks: Deck[] = [
  {
    name: "프레이라 덱",
    members: ["char1.png", "char2.png", "char3.png"],
    counter: {
      members: ["char2.png", "char3.png", "char1.png"],
      equipment: [
        { hero: "프레이라", gear: ["공격 세트", "치명 세트"] },
        { hero: "리나", gear: ["속도 세트", "생명 세트"] },
        { hero: "카린", gear: ["치명 세트", "공격 세트"] },
      ],
      notes: "초반에 버티다가 후반 폭딜로 밀어버리는 구조",
    },
  },
  {
    name: "방어형 덱",
    members: ["char2.png", "char3.png", "char1.png"],
    counter: {
      members: ["char1.png", "char2.png", "char3.png"],
      equipment: [
        { hero: "탱커", gear: ["방어 세트", "생명 세트"] },
        { hero: "힐러", gear: ["속도 세트", "회복 세트"] },
      ],
      notes: "지속전으로 가면 유리함",
    },
  },
];
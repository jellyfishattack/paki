"use client";

import Link from "next/link";
import { Plus, Search, Filter } from "lucide-react";

export default function MyPets() {
  const pets = [
    { id: 1, name: "버터스", species: "레오파드 게코", morph: "하이옐로우", age: "8개월", image: "🦎", color: "#FFD93D" },
    { id: 2, name: "토리", species: "볼파이썬", morph: "노멀", age: "1년 2개월", image: "🐍", color: "#8B7355" },
    { id: 3, name: "초코", species: "크레스티드 게코", morph: "달마시안", age: "5개월", image: "🦎", color: "#D2691E" },
    { id: 4, name: "구름", species: "블루텅스킹크", morph: "노던", age: "3개월", image: "🦎", color: "#87CEEB" },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F3]">
      <div className="bg-white px-6 pt-12 pb-6 sticky top-0 z-10 border-b border-[#E5E7E3]">
        <h1 className="text-[#2D3748] mb-4">내 파키</h1>

        <div className="flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF]" />
            <input
              type="text"
              placeholder="개체 이름, 종 검색"
              className="w-full pl-10 pr-4 py-3 bg-[#F5F7F3] rounded-xl border-none outline-none focus:ring-2 focus:ring-[#4A7C59]/20"
            />
          </div>
          <button className="bg-[#F5F7F3] p-3 rounded-xl hover:bg-[#E5E7E3] transition-colors">
            <Filter className="w-5 h-5 text-[#4A7C59]" />
          </button>
        </div>

        <div className="flex gap-2 mt-4">
          <button className="px-4 py-2 bg-[#4A7C59] text-white rounded-full text-sm">
            전체 ({pets.length})
          </button>
          <button className="px-4 py-2 bg-[#F5F7F3] text-[#718096] rounded-full text-sm hover:bg-[#E5E7E3]">
            게코 (2)
          </button>
          <button className="px-4 py-2 bg-[#F5F7F3] text-[#718096] rounded-full text-sm hover:bg-[#E5E7E3]">
            뱀 (1)
          </button>
        </div>
      </div>

      <div className="px-6 py-6 space-y-4">
        {pets.map((pet) => (
          <Link
            key={pet.id}
            href={`/pets/${pet.id}`}
            className="block bg-white rounded-2xl p-5 shadow-sm border border-[#E5E7E3] hover:shadow-md transition-all"
          >
            <div className="flex gap-4">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl"
                style={{ backgroundColor: pet.color + "20" }}
              >
                {pet.image}
              </div>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-[#2D3748] mb-1">{pet.name}</h3>
                    <p className="text-sm text-[#718096]">{pet.species}</p>
                  </div>
                  <span className="text-xs bg-[#E8F5EC] text-[#4A7C59] px-3 py-1 rounded-full">
                    {pet.age}
                  </span>
                </div>

                <div className="flex gap-2">
                  <span className="text-xs bg-[#F5F7F3] text-[#718096] px-2 py-1 rounded">
                    {pet.morph}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <button className="fixed bottom-24 right-6 bg-[#4A7C59] text-white rounded-full p-5 shadow-lg hover:bg-[#3D6849] transition-colors">
        <Plus className="w-7 h-7" />
      </button>
    </div>
  );
}

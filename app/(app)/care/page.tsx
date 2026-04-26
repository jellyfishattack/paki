"use client";

import { Bot, MapPin, MessageCircle, Stethoscope } from "lucide-react";
import Link from "next/link";

export default function Care() {
  const hospitals = [
    { name: "서울 이그조틱 동물병원", distance: "1.2km", species: "파충류 전문", available: true },
    { name: "강남 특수동물 클리닉", distance: "3.5km", species: "파충류/양서류", available: true },
    { name: "용산 엑조틱 센터", distance: "5.1km", species: "특수동물 전문", available: false },
  ];

  const qaList: { question: string; answers: number; time: string; urgent?: boolean }[] = [
    { question: "레오파드 게코 피딩 주기", answers: 12, time: "2시간 전" },
    { question: "볼파이썬 탈피 실패 도움", answers: 8, time: "5시간 전", urgent: true },
    { question: "크레게 칼슘제 추천 부탁", answers: 15, time: "1일 전" },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F3]">
      <div className="bg-white px-6 pt-12 pb-6 border-b border-[#E5E7E3]">
        <h1 className="text-[#2D3748]">케어 가이드</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="bg-gradient-to-br from-[#4A7C59] to-[#3D6849] rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-white mb-2">AI 파키 상담소</h2>
              <p className="text-sm text-[#B8D4C3]">24시간 건강 상담 가능</p>
            </div>
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-full">
              <Bot className="w-8 h-8 text-white" />
            </div>
          </div>
          <Link
            href="/ai-chat"
            className="block w-full bg-white text-[#4A7C59] py-3 rounded-xl font-medium hover:bg-[#F5F7F3] transition-colors text-center"
          >
            AI 상담 시작하기
          </Link>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#2D3748]">내 주변 병원</h3>
            <button className="text-sm text-[#4A7C59] font-medium flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              지도로 보기
            </button>
          </div>
          <div className="space-y-3">
            {hospitals.map((hospital, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-[#E5E7E3]">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="text-[#2D3748] mb-1">{hospital.name}</h4>
                    <p className="text-sm text-[#718096] mb-2">{hospital.species}</p>
                    <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {hospital.distance}
                      </span>
                      <span className={hospital.available ? "text-[#4A7C59]" : "text-[#E53E3E]"}>
                        {hospital.available ? "● 진료 가능" : "● 진료중"}
                      </span>
                    </div>
                  </div>
                  <Stethoscope className="w-5 h-5 text-[#4A7C59]" />
                </div>
                {hospital.available && (
                  <button className="w-full mt-3 bg-[#E8F5EC] text-[#4A7C59] py-2 rounded-lg text-sm font-medium hover:bg-[#D1EBD9] transition-colors">
                    예약 문의
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#2D3748]">Q&A 커뮤니티</h3>
            <button className="text-sm text-[#4A7C59] font-medium">전체보기 →</button>
          </div>
          <div className="space-y-3">
            {qaList.map((qa, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 shadow-sm border border-[#E5E7E3] hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-[#2D3748] flex-1">{qa.question}</h4>
                  {qa.urgent && (
                    <span className="text-xs bg-[#FFE8E8] text-[#E53E3E] px-2 py-1 rounded-full ml-2">
                      긴급
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 text-xs text-[#9CA3AF]">
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    답변 {qa.answers}
                  </span>
                  <span>{qa.time}</span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-[#4A7C59] text-white py-3 rounded-xl font-medium hover:bg-[#3D6849] transition-colors">
            질문 올리기
          </button>
        </div>
      </div>
    </div>
  );
}

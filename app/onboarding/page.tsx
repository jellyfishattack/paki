"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Check } from "lucide-react";

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [userType, setUserType] = useState<"beginner" | "breeder" | null>(null);
  const [selectedSpecies, setSelectedSpecies] = useState<string[]>([]);

  const species = [
    { id: "gecko", name: "게코", icon: "🦎" },
    { id: "snake", name: "뱀", icon: "🐍" },
    { id: "skink", name: "스킹크", icon: "🦎" },
    { id: "turtle", name: "거북", icon: "🐢" },
    { id: "frog", name: "양서류", icon: "🐸" },
    { id: "other", name: "기타", icon: "🦕" },
  ];

  const handleComplete = () => {
    localStorage.setItem("isOnboarded", "true");
    localStorage.setItem("userType", userType || "beginner");
    router.push("/");
  };

  const toggleSpecies = (speciesId: string) => {
    if (selectedSpecies.includes(speciesId)) {
      setSelectedSpecies(selectedSpecies.filter((id) => id !== speciesId));
    } else {
      setSelectedSpecies([...selectedSpecies, speciesId]);
    }
  };

  const steps = [
    {
      title: "파키에 오신 것을 환영합니다! 🎉",
      subtitle: "어떤 사육자이신가요?",
      content: (
        <div className="space-y-3">
          <button
            onClick={() => setUserType("beginner")}
            className={`w-full p-6 rounded-2xl border-2 transition-all ${
              userType === "beginner"
                ? "border-[#4A7C59] bg-[#E8F5EC]"
                : "border-[#E5E7E3] bg-white"
            }`}
          >
            <div className="text-5xl mb-3">🌱</div>
            <h3 className="text-[#2D3748] mb-2">초보 사육자</h3>
            <p className="text-sm text-[#718096]">
              처음 파충류를 키우거나 기록을 시작하고 싶어요
            </p>
          </button>

          <button
            onClick={() => setUserType("breeder")}
            className={`w-full p-6 rounded-2xl border-2 transition-all ${
              userType === "breeder"
                ? "border-[#4A7C59] bg-[#E8F5EC]"
                : "border-[#E5E7E3] bg-white"
            }`}
          >
            <div className="text-5xl mb-3">🏆</div>
            <h3 className="text-[#2D3748] mb-2">전문 브리더</h3>
            <p className="text-sm text-[#718096]">
              여러 개체를 사육하며 체계적인 관리가 필요해요
            </p>
          </button>
        </div>
      ),
      canNext: userType !== null,
    },
    {
      title: "어떤 종을 사육하시나요?",
      subtitle: "중복 선택 가능합니다",
      content: (
        <div className="grid grid-cols-2 gap-3">
          {species.map((s) => (
            <button
              key={s.id}
              onClick={() => toggleSpecies(s.id)}
              className={`p-6 rounded-2xl border-2 transition-all ${
                selectedSpecies.includes(s.id)
                  ? "border-[#4A7C59] bg-[#E8F5EC]"
                  : "border-[#E5E7E3] bg-white"
              }`}
            >
              <div className="text-4xl mb-2">{s.icon}</div>
              <p className="text-sm font-medium text-[#2D3748]">{s.name}</p>
              {selectedSpecies.includes(s.id) && (
                <div className="mt-2 w-5 h-5 bg-[#4A7C59] rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-3 h-3 text-white" strokeWidth={3} />
                </div>
              )}
            </button>
          ))}
        </div>
      ),
      canNext: selectedSpecies.length > 0,
    },
    {
      title: "준비 완료! 🎊",
      subtitle: "파키와 함께 체계적인 사육을 시작하세요",
      content: (
        <div className="space-y-6 text-center">
          <div className="bg-gradient-to-br from-[#4A7C59] to-[#3D6849] rounded-2xl p-8 text-white">
            <div className="text-6xl mb-4">✨</div>
            <h3 className="text-white text-xl mb-3">
              {userType === "beginner" ? "초보자 가이드" : "브리더 툴킷"}
            </h3>
            <p className="text-[#B8D4C3] text-sm">
              {userType === "beginner"
                ? "기본 사육 루틴과 AI 가이드로 안전하게 시작하세요"
                : "QR 관리, 혈통서 발급 등 전문 도구를 활용하세요"}
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#E5E7E3]">
              <div className="w-10 h-10 bg-[#E8F5EC] rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-[#4A7C59]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#2D3748]">체계적인 기록</p>
                <p className="text-xs text-[#718096]">피딩, 체중, 탈피 등 모든 것을 관리</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#E5E7E3]">
              <div className="w-10 h-10 bg-[#E8F5EC] rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-[#4A7C59]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#2D3748]">포토 캘린더</p>
                <p className="text-xs text-[#718096]">성장 과정을 사진으로 기록</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-white rounded-xl border border-[#E5E7E3]">
              <div className="w-10 h-10 bg-[#E8F5EC] rounded-full flex items-center justify-center">
                <Check className="w-5 h-5 text-[#4A7C59]" />
              </div>
              <div>
                <p className="text-sm font-medium text-[#2D3748]">AI 건강 상담</p>
                <p className="text-xs text-[#718096]">24시간 언제든지 질문하세요</p>
              </div>
            </div>
          </div>
        </div>
      ),
      canNext: true,
    },
  ];

  const currentStep = steps[step];

  return (
    <div className="min-h-screen bg-[#F5F7F3] flex flex-col">
      <div className="bg-white px-6 pt-12 pb-6 border-b border-[#E5E7E3]">
        <div className="flex gap-2 mb-6">
          {steps.map((_, idx) => (
            <div
              key={idx}
              className={`flex-1 h-1 rounded-full transition-all ${
                idx <= step ? "bg-[#4A7C59]" : "bg-[#E5E7E3]"
              }`}
            />
          ))}
        </div>
        <h1 className="text-[#2D3748] mb-2">{currentStep.title}</h1>
        <p className="text-sm text-[#718096]">{currentStep.subtitle}</p>
      </div>

      <div className="flex-1 px-6 py-8 overflow-auto">{currentStep.content}</div>

      <div className="sticky bottom-0 bg-white border-t border-[#E5E7E3] px-6 py-4">
        <button
          onClick={() => {
            if (step < steps.length - 1) {
              setStep(step + 1);
            } else {
              handleComplete();
            }
          }}
          disabled={!currentStep.canNext}
          className="w-full bg-[#4A7C59] text-white py-4 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3D6849] transition-colors flex items-center justify-center gap-2"
        >
          {step < steps.length - 1 ? "다음" : "시작하기"}
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useParams, Link } from "react-router";
import { ArrowLeft, Camera, Edit, Calendar, TrendingUp, Apple, Scale, Activity } from "lucide-react";

export function PetDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<"calendar" | "growth" | "records">("calendar");

  const calendarDays = Array.from({ length: 30 }, (_, i) => {
    const hasRecord = Math.random() > 0.6;
    return {
      day: i + 1,
      hasRecord,
      hasFeed: hasRecord && Math.random() > 0.5,
      hasPhoto: hasRecord && Math.random() > 0.7,
    };
  });

  const growthData = [
    { month: "1월", weight: 45 },
    { month: "2월", weight: 52 },
    { month: "3월", weight: 58 },
    { month: "4월", weight: 65 },
  ];

  const recentRecords = [
    { date: "2026-04-26", type: "피딩", detail: "밀웜 10마리", icon: Apple },
    { date: "2026-04-24", type: "체중", detail: "65g (+2g)", icon: Scale },
    { date: "2026-04-22", type: "피딩", detail: "귀뚜라미 8마리", icon: Apple },
    { date: "2026-04-20", type: "탈피", detail: "성공적으로 완료", icon: Activity },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F3]">
      <div className="bg-gradient-to-b from-[#FFD93D] to-[#FFE89A] px-6 pt-12 pb-8">
        <div className="flex justify-between items-start mb-6">
          <Link to="/pets" className="p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#2D3748]" />
          </Link>
          <button className="p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-colors">
            <Edit className="w-5 h-5 text-[#2D3748]" />
          </button>
        </div>

        <div className="flex items-end gap-6 mb-6">
          <div className="w-28 h-28 bg-white/40 backdrop-blur-sm rounded-3xl flex items-center justify-center text-7xl border-4 border-white/60">
            🦎
          </div>
          <div className="flex-1 pb-2">
            <h1 className="text-[#2D3748] mb-1">버터스</h1>
            <p className="text-[#5A4A2A] mb-2">레오파드 게코</p>
            <div className="flex gap-2">
              <span className="text-xs bg-white/60 backdrop-blur-sm text-[#2D3748] px-3 py-1 rounded-full">
                하이옐로우
              </span>
              <span className="text-xs bg-white/60 backdrop-blur-sm text-[#2D3748] px-3 py-1 rounded-full">
                8개월
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-3 text-center border border-white/40">
            <p className="text-2xl font-semibold text-[#2D3748] mb-1">65g</p>
            <p className="text-xs text-[#5A4A2A]">현재 체중</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-3 text-center border border-white/40">
            <p className="text-2xl font-semibold text-[#2D3748] mb-1">18cm</p>
            <p className="text-xs text-[#5A4A2A]">전장</p>
          </div>
          <div className="bg-white/40 backdrop-blur-sm rounded-xl p-3 text-center border border-white/40">
            <p className="text-2xl font-semibold text-[#2D3748] mb-1">2일</p>
            <p className="text-xs text-[#5A4A2A]">마지막 피딩</p>
          </div>
        </div>
      </div>

      <div className="bg-white px-6 py-4 border-b border-[#E5E7E3] sticky top-0 z-10">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("calendar")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "calendar"
                ? "bg-[#4A7C59] text-white"
                : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            <Calendar className="w-4 h-4 inline-block mr-1" />
            포토 캘린더
          </button>
          <button
            onClick={() => setActiveTab("growth")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "growth"
                ? "bg-[#4A7C59] text-white"
                : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            <TrendingUp className="w-4 h-4 inline-block mr-1" />
            성장 그래프
          </button>
          <button
            onClick={() => setActiveTab("records")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "records"
                ? "bg-[#4A7C59] text-white"
                : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            기록 일지
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === "calendar" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[#2D3748]">2026년 4월</h3>
              <button className="text-sm text-[#4A7C59] font-medium">이번 달</button>
            </div>
            <div className="grid grid-cols-7 gap-2 mb-3">
              {["일", "월", "화", "수", "목", "금", "토"].map((day) => (
                <div key={day} className="text-center text-xs text-[#9CA3AF] py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day) => (
                <div
                  key={day.day}
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center text-sm relative ${
                    day.hasRecord
                      ? "bg-[#E8F5EC] border-2 border-[#4A7C59]"
                      : "bg-white border border-[#E5E7E3]"
                  }`}
                >
                  <span className={day.hasRecord ? "text-[#4A7C59] font-medium" : "text-[#718096]"}>
                    {day.day}
                  </span>
                  {day.hasPhoto && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#FFD93D] rounded-full border-2 border-white" />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-4 text-xs text-[#718096]">
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-[#E8F5EC] border-2 border-[#4A7C59] rounded" />
                <span>기록 있음</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-3 h-3 bg-[#FFD93D] rounded-full" />
                <span>사진 있음</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "growth" && (
          <div>
            <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm border border-[#E5E7E3]">
              <h3 className="text-[#2D3748] mb-4">체중 변화</h3>
              <div className="h-48 flex items-end justify-around gap-2">
                {growthData.map((data, idx) => {
                  const height = (data.weight / 70) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center">
                      <span className="text-sm text-[#4A7C59] font-medium mb-2">{data.weight}g</span>
                      <div
                        className="w-full bg-gradient-to-t from-[#4A7C59] to-[#6BA577] rounded-t-lg transition-all"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-[#718096] mt-2">{data.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E5E7E3]">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#718096] mb-1">이번 달 증가량</p>
                  <p className="text-2xl font-semibold text-[#4A7C59]">+7g</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-[#718096] mb-1">평균 증가율</p>
                  <p className="text-lg font-semibold text-[#2D3748]">5.2g/월</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "records" && (
          <div className="space-y-3">
            {recentRecords.map((record, idx) => {
              const Icon = record.icon;
              return (
                <div key={idx} className="bg-white rounded-xl p-4 shadow-sm border border-[#E5E7E3]">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#E8F5EC] rounded-lg">
                      <Icon className="w-5 h-5 text-[#4A7C59]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-[#2D3748]">{record.type}</span>
                        <span className="text-xs text-[#9CA3AF]">{record.date}</span>
                      </div>
                      <p className="text-sm text-[#718096]">{record.detail}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <button className="fixed bottom-24 right-6 bg-[#4A7C59] text-white rounded-full p-5 shadow-lg hover:bg-[#3D6849] transition-colors">
        <Camera className="w-7 h-7" />
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Camera, Edit, Calendar, TrendingUp, Apple, Scale, Activity, Plus, Check, MoreVertical, Trash2, Droplet, ThermometerSun, ClipboardList } from "lucide-react";
import { AddTaskModal } from "@/components/AddTaskModal";

export default function PetDetail() {
  const { id } = useParams<{ id: string }>();
  void id;
  const [activeTab, setActiveTab] = useState<"calendar" | "growth" | "records" | "tasks">("tasks");
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [showMenuId, setShowMenuId] = useState<number | null>(null);
  const [tasks, setTasks] = useState([
    { id: 1, icon: Apple, label: "피딩", time: "오후 8:00", urgent: true, completed: false, repeat: "2일마다" },
    { id: 2, icon: Droplet, label: "물그릇 교체", time: "오전 10:00", urgent: false, completed: true, repeat: "매일" },
    { id: 3, icon: ThermometerSun, label: "온습도 체크", time: "오전 9:00", urgent: false, completed: false, repeat: "매일" },
  ]);

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = (newTask: any) => {
    const task = {
      id: Date.now(),
      ...newTask,
      completed: false,
    };
    setTasks([...tasks, task]);
  };

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    setShowMenuId(null);
  };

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
          <Link href="/pets" className="p-2 bg-white/30 backdrop-blur-sm rounded-full hover:bg-white/50 transition-colors">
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
              activeTab === "calendar" ? "bg-[#4A7C59] text-white" : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            <Calendar className="w-4 h-4 inline-block mr-1" />
            포토 캘린더
          </button>
          <button
            onClick={() => setActiveTab("growth")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "growth" ? "bg-[#4A7C59] text-white" : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            <TrendingUp className="w-4 h-4 inline-block mr-1" />
            성장 그래프
          </button>
          <button
            onClick={() => setActiveTab("tasks")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "tasks" ? "bg-[#4A7C59] text-white" : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            <ClipboardList className="w-4 h-4 inline-block mr-1" />
            할 일
          </button>
          <button
            onClick={() => setActiveTab("records")}
            className={`flex-1 py-2 rounded-lg transition-colors ${
              activeTab === "records" ? "bg-[#4A7C59] text-white" : "text-[#718096] hover:bg-[#F5F7F3]"
            }`}
          >
            기록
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

        {activeTab === "tasks" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[#2D3748]">버터스의 할 일</h3>
              <button
                onClick={() => setIsAddTaskOpen(true)}
                className="flex items-center gap-1 text-sm text-[#4A7C59] font-medium hover:bg-[#E8F5EC] px-3 py-1.5 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                추가
              </button>
            </div>
            <div className="space-y-3">
              {tasks.map((task) => {
                const Icon = task.icon;
                return (
                  <div
                    key={task.id}
                    className={`bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border transition-all relative ${
                      task.completed ? "border-[#4A7C59] bg-[#F5F9F7]" : "border-[#E5E7E3]"
                    }`}
                  >
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        task.completed
                          ? "bg-[#4A7C59] border-[#4A7C59]"
                          : "border-[#D1D5DB] hover:border-[#4A7C59]"
                      }`}
                    >
                      {task.completed && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                    </button>

                    <div className={`p-2 rounded-lg ${task.urgent && !task.completed ? "bg-[#FFE8E8]" : "bg-[#E8F5EC]"}`}>
                      <Icon className={`w-5 h-5 ${task.urgent && !task.completed ? "text-[#E53E3E]" : "text-[#4A7C59]"}`} />
                    </div>

                    <div className="flex-1">
                      <p className={`font-medium transition-all ${
                        task.completed ? "text-[#9CA3AF] line-through" : "text-[#2D3748]"
                      }`}>
                        {task.label}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-sm text-[#718096]">{task.time}</p>
                        {task.repeat && (
                          <>
                            <span className="text-[#D1D5DB]">·</span>
                            <span className="text-xs text-[#9CA3AF]">{task.repeat}</span>
                          </>
                        )}
                      </div>
                    </div>

                    {task.urgent && !task.completed && (
                      <span className="text-xs bg-[#E53E3E] text-white px-2 py-1 rounded-full">
                        urgent
                      </span>
                    )}

                    <div className="relative">
                      <button
                        onClick={() => setShowMenuId(showMenuId === task.id ? null : task.id)}
                        className="p-1 hover:bg-[#F5F7F3] rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-4 h-4 text-[#9CA3AF]" />
                      </button>

                      {showMenuId === task.id && (
                        <>
                          <div
                            className="fixed inset-0 z-10"
                            onClick={() => setShowMenuId(null)}
                          />
                          <div className="absolute right-0 top-8 bg-white rounded-lg shadow-lg border border-[#E5E7E3] py-1 z-20 min-w-[120px]">
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-[#E53E3E] hover:bg-[#FFE8E8] transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                              삭제
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
              {tasks.length === 0 && (
                <div className="text-center py-12 text-[#9CA3AF]">
                  <ClipboardList className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>등록된 할 일이 없습니다</p>
                  <p className="text-sm mt-1">버터스만의 루틴을 추가해보세요</p>
                </div>
              )}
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

      <AddTaskModal
        isOpen={isAddTaskOpen}
        onClose={() => setIsAddTaskOpen(false)}
        onAdd={addTask}
      />
    </div>
  );
}

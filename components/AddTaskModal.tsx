"use client";

import { X, Apple, Droplet, ThermometerSun, Scale, Activity, Calendar, type LucideIcon } from "lucide-react";
import { useState } from "react";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: {
    label: string;
    time: string;
    icon: any;
    urgent: boolean;
    repeat: string;
  }) => void;
}

export function AddTaskModal({ isOpen, onClose, onAdd }: AddTaskModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [customLabel, setCustomLabel] = useState("");
  const [customTime, setCustomTime] = useState("");
  const [selectedIcon, setSelectedIcon] = useState<LucideIcon>(() => Apple);
  const [repeat, setRepeat] = useState("매일");

  const taskTemplates = [
    { id: "feeding", label: "피딩", icon: Apple, time: "오후 8:00", repeat: "2일마다" },
    { id: "water", label: "물그릇 교체", icon: Droplet, time: "오전 10:00", repeat: "매일" },
    { id: "temp", label: "온습도 체크", icon: ThermometerSun, time: "오전 9:00", repeat: "매일" },
    { id: "weight", label: "체중 측정", icon: Scale, time: "", repeat: "주 1회" },
    { id: "clean", label: "사육장 청소", icon: Activity, time: "", repeat: "주 1회" },
  ];

  const icons = [
    { icon: Apple, name: "먹이" },
    { icon: Droplet, name: "물" },
    { icon: ThermometerSun, name: "온도" },
    { icon: Scale, name: "체중" },
    { icon: Activity, name: "활동" },
    { icon: Calendar, name: "일정" },
  ];

  const handleSubmit = () => {
    if (selectedTemplate) {
      const template = taskTemplates.find((t) => t.id === selectedTemplate);
      if (template) {
        onAdd({
          label: template.label,
          time: template.time,
          icon: template.icon,
          urgent: false,
          repeat: template.repeat,
        });
      }
    } else if (customLabel) {
      onAdd({
        label: customLabel,
        time: customTime,
        icon: selectedIcon,
        urgent: false,
        repeat: repeat,
      });
    }

    setSelectedTemplate(null);
    setCustomLabel("");
    setCustomTime("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#E5E7E3] px-6 py-4 flex items-center justify-between">
          <h2 className="text-[#2D3748]">할 일 추가</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F5F7F3] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#718096]" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div>
            <h3 className="text-[#2D3748] mb-3">추천 루틴</h3>
            <p className="text-sm text-[#718096] mb-4">
              파충류 사육에 필요한 기본 루틴을 제공합니다
            </p>
            <div className="space-y-2">
              {taskTemplates.map((template) => {
                const Icon = template.icon;
                return (
                  <button
                    key={template.id}
                    onClick={() => {
                      setSelectedTemplate(template.id);
                      setCustomLabel("");
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                      selectedTemplate === template.id
                        ? "border-[#4A7C59] bg-[#E8F5EC]"
                        : "border-[#E5E7E3] hover:border-[#4A7C59]/50"
                    }`}
                  >
                    <div className="p-2 bg-white rounded-lg">
                      <Icon className="w-5 h-5 text-[#4A7C59]" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-medium text-[#2D3748]">{template.label}</p>
                      <p className="text-xs text-[#718096]">
                        {template.time && `${template.time} · `}
                        {template.repeat}
                      </p>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedTemplate === template.id
                          ? "border-[#4A7C59] bg-[#4A7C59]"
                          : "border-[#D1D5DB]"
                      }`}
                    >
                      {selectedTemplate === template.id && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5E7E3]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-sm text-[#718096]">또는</span>
            </div>
          </div>

          <div>
            <h3 className="text-[#2D3748] mb-3">직접 만들기</h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#718096] mb-2">할 일 이름</label>
                <input
                  type="text"
                  placeholder="예: 버터스 피딩"
                  value={customLabel}
                  onChange={(e) => {
                    setCustomLabel(e.target.value);
                    setSelectedTemplate(null);
                  }}
                  className="w-full px-4 py-3 bg-[#F5F7F3] rounded-xl border-2 border-transparent focus:border-[#4A7C59] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-[#718096] mb-2">시간 (선택)</label>
                <input
                  type="time"
                  value={customTime}
                  onChange={(e) => setCustomTime(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F5F7F3] rounded-xl border-2 border-transparent focus:border-[#4A7C59] outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-[#718096] mb-2">아이콘</label>
                <div className="grid grid-cols-6 gap-2">
                  {icons.map(({ icon: Icon, name }) => (
                    <button
                      key={name}
                      onClick={() => setSelectedIcon(Icon)}
                      className={`aspect-square rounded-xl flex items-center justify-center border-2 transition-all ${
                        selectedIcon === Icon
                          ? "border-[#4A7C59] bg-[#E8F5EC]"
                          : "border-[#E5E7E3] hover:border-[#4A7C59]/50"
                      }`}
                    >
                      <Icon className="w-5 h-5 text-[#4A7C59]" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#718096] mb-2">반복</label>
                <div className="grid grid-cols-4 gap-2">
                  {["매일", "격일", "주 1회", "월 1회"].map((option) => (
                    <button
                      key={option}
                      onClick={() => setRepeat(option)}
                      className={`py-2 rounded-lg text-sm transition-all ${
                        repeat === option
                          ? "bg-[#4A7C59] text-white"
                          : "bg-[#F5F7F3] text-[#718096]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-[#E5E7E3] px-6 py-4">
          <button
            onClick={handleSubmit}
            disabled={!selectedTemplate && !customLabel}
            className="w-full bg-[#4A7C59] text-white py-3 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3D6849] transition-colors"
          >
            추가하기
          </button>
        </div>
      </div>
    </div>
  );
}

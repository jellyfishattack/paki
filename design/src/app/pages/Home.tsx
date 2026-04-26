import { useState } from "react";
import { Plus, QrCode, Camera, Apple, Droplet, ThermometerSun, Check, MoreVertical, Trash2 } from "lucide-react";
import { Link } from "react-router";
import { AddTaskModal } from "../components/AddTaskModal";
import { QuickActionModal } from "../components/QuickActionModal";
import { QRScanModal } from "../components/QRScanModal";

export function Home() {
  const mockPets = [
    { id: 1, name: "버터스", species: "레오파드 게코", lastFed: "2시간 전", image: "🦎" },
    { id: 2, name: "토리", species: "볼파이썬", lastFed: "5일 전", image: "🐍" },
  ];

  const [tasks, setTasks] = useState([
    { id: 1, icon: Apple, label: "버터스 피딩 시간", time: "오후 8:00", urgent: true, completed: false, repeat: "2일마다" },
    { id: 2, icon: Droplet, label: "토리 물그릇 교체", time: "완료", urgent: false, completed: true, repeat: "매일" },
    { id: 3, icon: ThermometerSun, label: "온습도 체크", time: "진행중", urgent: false, completed: false, repeat: "매일" },
  ]);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [isQRScanOpen, setIsQRScanOpen] = useState(false);
  const [showMenuId, setShowMenuId] = useState<number | null>(null);

  const toggleTask = (taskId: number) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = (newTask: any) => {
    const task = {
      id: Date.now(),
      ...newTask,
      completed: false,
      urgent: false,
    };
    setTasks([...tasks, task]);
  };

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId));
    setShowMenuId(null);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-[#4A7C59] to-[#F5F7F3] pt-0">
      <div className="bg-[#4A7C59] text-white px-6 pt-12 pb-8 rounded-b-[32px]">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-[#B8D4C3] mb-1">안녕하세요</p>
            <h1 className="text-white">오늘도 파키와 함께 🦎</h1>
          </div>
          <button className="bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors">
            <Camera className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
          <div className="flex items-center gap-3 mb-3">
            <ThermometerSun className="w-5 h-5 text-[#FFD93D]" />
            <span className="text-sm">사육장 환경</span>
          </div>
          <div className="flex gap-6">
            <div>
              <p className="text-2xl font-semibold">26°C</p>
              <p className="text-xs text-[#B8D4C3]">온도</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-2xl font-semibold">65%</p>
              <p className="text-xs text-[#B8D4C3]">습도</p>
            </div>
            <div className="w-px bg-white/20" />
            <div>
              <p className="text-sm text-[#B8D4C3] mt-1">✓ 정상 범위</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#2D3748]">오늘 할 일</h3>
            <button
              onClick={() => setIsAddModalOpen(true)}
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
                    task.completed
                      ? 'border-[#4A7C59] bg-[#F5F9F7]'
                      : 'border-[#E5E7E3]'
                  }`}
                >
                  <button
                    onClick={() => toggleTask(task.id)}
                    className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      task.completed
                        ? 'bg-[#4A7C59] border-[#4A7C59]'
                        : 'border-[#D1D5DB] hover:border-[#4A7C59]'
                    }`}
                  >
                    {task.completed && <Check className="w-4 h-4 text-white" strokeWidth={3} />}
                  </button>

                  <div className={`p-2 rounded-lg ${task.urgent && !task.completed ? 'bg-[#FFE8E8]' : 'bg-[#E8F5EC]'}`}>
                    <Icon className={`w-5 h-5 ${task.urgent && !task.completed ? 'text-[#E53E3E]' : 'text-[#4A7C59]'}`} />
                  </div>

                  <div className="flex-1">
                    <p className={`font-medium transition-all ${
                      task.completed
                        ? 'text-[#9CA3AF] line-through'
                        : 'text-[#2D3748]'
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
          </div>
        </div>


        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[#2D3748]">내 파키</h3>
            <Link to="/pets" className="text-sm text-[#4A7C59] font-medium">
              전체보기 →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {mockPets.map((pet) => (
              <Link
                key={pet.id}
                to={`/pets/${pet.id}`}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#E5E7E3] hover:shadow-md transition-shadow"
              >
                <div className="text-6xl mb-2 text-center">{pet.image}</div>
                <h4 className="text-[#2D3748] mb-1">{pet.name}</h4>
                <p className="text-xs text-[#718096] mb-2">{pet.species}</p>
                <div className="flex items-center gap-1 text-xs text-[#4A7C59] bg-[#E8F5EC] px-2 py-1 rounded-full w-fit">
                  <Apple className="w-3 h-3" />
                  <span>{pet.lastFed}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsQRScanOpen(true)}
        className="fixed bottom-24 right-6 bg-[#4A7C59] text-white rounded-full p-4 shadow-lg hover:bg-[#3D6849] transition-colors hover:scale-110 active:scale-95"
      >
        <QrCode className="w-7 h-7" />
      </button>

      <button
        onClick={() => setIsQuickActionOpen(true)}
        className="fixed bottom-24 right-24 bg-white text-[#4A7C59] rounded-full p-4 shadow-lg border-2 border-[#4A7C59] hover:bg-[#F5F7F3] transition-colors hover:scale-110 active:scale-95"
      >
        <Plus className="w-7 h-7" />
      </button>

      <AddTaskModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={addTask}
      />

      <QuickActionModal
        isOpen={isQuickActionOpen}
        onClose={() => setIsQuickActionOpen(false)}
      />

      <QRScanModal
        isOpen={isQRScanOpen}
        onClose={() => setIsQRScanOpen(false)}
      />
    </div>
  );
}

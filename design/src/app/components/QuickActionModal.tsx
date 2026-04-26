import { X, Apple, Scale, Camera, Scan } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router";

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickActionModal({ isOpen, onClose }: QuickActionModalProps) {
  const navigate = useNavigate();
  const [selectedPet, setSelectedPet] = useState("");
  const [feedAmount, setFeedAmount] = useState("");
  const [weight, setWeight] = useState("");

  const pets = [
    { id: 1, name: "버터스", image: "🦎" },
    { id: 2, name: "토리", image: "🐍" },
  ];

  const handleQuickFeed = () => {
    if (selectedPet && feedAmount) {
      // 실제로는 데이터 저장
      alert(`${selectedPet}에게 ${feedAmount} 피딩 기록 완료!`);
      onClose();
    }
  };

  const handleQuickWeight = () => {
    if (selectedPet && weight) {
      alert(`${selectedPet} 체중 ${weight}g 기록 완료!`);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center sm:justify-center">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-3xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-[#E5E7E3] px-6 py-4 flex items-center justify-between">
          <h2 className="text-[#2D3748]">빠른 기록</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#F5F7F3] rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-[#718096]" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6">
          <div>
            <label className="block text-sm text-[#718096] mb-3">개체 선택</label>
            <div className="grid grid-cols-2 gap-3">
              {pets.map((pet) => (
                <button
                  key={pet.id}
                  onClick={() => setSelectedPet(pet.name)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedPet === pet.name
                      ? "border-[#4A7C59] bg-[#E8F5EC]"
                      : "border-[#E5E7E3] hover:border-[#4A7C59]/50"
                  }`}
                >
                  <div className="text-4xl mb-2">{pet.image}</div>
                  <p className="text-sm font-medium text-[#2D3748]">{pet.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-[#F5F7F3] rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-white rounded-lg">
                  <Apple className="w-5 h-5 text-[#4A7C59]" />
                </div>
                <h3 className="text-[#2D3748]">피딩 기록</h3>
              </div>
              <input
                type="text"
                placeholder="예: 밀웜 10마리"
                value={feedAmount}
                onChange={(e) => setFeedAmount(e.target.value)}
                className="w-full px-4 py-3 bg-white rounded-lg border-2 border-transparent focus:border-[#4A7C59] outline-none mb-3"
              />
              <button
                onClick={handleQuickFeed}
                disabled={!selectedPet || !feedAmount}
                className="w-full bg-[#4A7C59] text-white py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3D6849] transition-colors"
              >
                피딩 기록하기
              </button>
            </div>

            <div className="bg-[#F5F7F3] rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-white rounded-lg">
                  <Scale className="w-5 h-5 text-[#4A7C59]" />
                </div>
                <h3 className="text-[#2D3748]">체중 기록</h3>
              </div>
              <div className="flex gap-2 mb-3">
                <input
                  type="number"
                  placeholder="65"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="flex-1 px-4 py-3 bg-white rounded-lg border-2 border-transparent focus:border-[#4A7C59] outline-none"
                />
                <div className="px-4 py-3 bg-white rounded-lg border-2 border-transparent text-[#718096]">
                  g
                </div>
              </div>
              <button
                onClick={handleQuickWeight}
                disabled={!selectedPet || !weight}
                className="w-full bg-[#4A7C59] text-white py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3D6849] transition-colors"
              >
                체중 기록하기
              </button>
            </div>

            <div className="bg-[#F5F7F3] rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-white rounded-lg">
                  <Camera className="w-5 h-5 text-[#4A7C59]" />
                </div>
                <h3 className="text-[#2D3748]">사진 업로드</h3>
              </div>
              <button
                disabled={!selectedPet}
                className="w-full bg-white text-[#4A7C59] py-3 rounded-lg font-medium border-2 border-dashed border-[#4A7C59] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E8F5EC] transition-colors"
              >
                사진 선택하기
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

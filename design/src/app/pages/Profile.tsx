import { Award, FileText, Settings, Download, QrCode, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

export function Profile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("로그아웃 하시겠습니까?")) {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("isOnboarded");
      localStorage.removeItem("userType");
      navigate("/auth");
    }
  };
  const stats = [
    { label: "사육 개체", value: "4", unit: "마리" },
    { label: "누적 기록", value: "127", unit: "회" },
    { label: "활동 일수", value: "63", unit: "일" },
  ];

  const badges = [
    { name: "꾸준한 기록왕", icon: "📝", earned: true },
    { name: "건강 관리 마스터", icon: "💚", earned: true },
    { name: "사진 콜렉터", icon: "📸", earned: true },
    { name: "브리더 인증", icon: "🏆", earned: false },
  ];

  const menuItems = [
    { icon: Award, label: "브리더 인증", desc: "전문 브리더 등록" },
    { icon: QrCode, label: "QR 코드 관리", desc: "일괄 생성 및 출력" },
    { icon: Download, label: "데이터 내보내기", desc: "엑셀 파일로 다운로드" },
    { icon: FileText, label: "혈통서 발급", desc: "디지털 혈통서 생성" },
    { icon: Settings, label: "설정", desc: "알림, 테마, 계정 관리" },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F3]">
      <div className="bg-gradient-to-b from-[#4A7C59] to-[#6BA577] px-6 pt-12 pb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center text-4xl border-4 border-white/40">
            👤
          </div>
          <div>
            <h2 className="text-white mb-1">파키 브리더</h2>
            <p className="text-sm text-[#B8D4C3]">paki_lover@email.com</p>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
          <div className="grid grid-cols-3 divide-x divide-white/30">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-2xl font-semibold text-white mb-1">{stat.value}</p>
                <p className="text-xs text-[#B8D4C3]">
                  {stat.label} <span className="text-white">{stat.unit}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div>
          <h3 className="text-[#2D3748] mb-4">내 배지</h3>
          <div className="grid grid-cols-4 gap-3">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className={`aspect-square rounded-xl flex flex-col items-center justify-center p-2 ${
                  badge.earned
                    ? "bg-white border-2 border-[#4A7C59] shadow-sm"
                    : "bg-white/50 border border-[#E5E7E3] opacity-50"
                }`}
              >
                <div className="text-3xl mb-1">{badge.icon}</div>
                <p className="text-xs text-center text-[#2D3748] leading-tight">
                  {badge.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-[#2D3748] mb-4">브리더 툴킷</h3>
          <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5E7E3]">
            {menuItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  className="w-full flex items-center gap-4 p-4 hover:bg-[#F5F7F3] transition-colors border-b border-[#E5E7E3] last:border-b-0"
                >
                  <div className="p-2 bg-[#E8F5EC] rounded-lg">
                    <Icon className="w-5 h-5 text-[#4A7C59]" />
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="text-[#2D3748] mb-0.5">{item.label}</h4>
                    <p className="text-xs text-[#718096]">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#9CA3AF]" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#FFD93D] to-[#FFE89A] rounded-2xl p-6">
          <h3 className="text-[#2D3748] mb-2">프리미엄 플랜</h3>
          <p className="text-sm text-[#5A4A2A] mb-4">
            무제한 개체 등록, AI 상담 우선권, 혈통서 무료 발급
          </p>
          <button className="w-full bg-[#4A7C59] text-white py-3 rounded-xl font-medium hover:bg-[#3D6849] transition-colors">
            프리미엄 가입하기
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="w-full text-sm text-[#9CA3AF] py-3 hover:text-[#718096] transition-colors"
        >
          로그아웃
        </button>
      </div>
    </div>
  );
}

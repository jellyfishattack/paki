"use client";

import { useRouter } from "next/navigation";

export default function Auth() {
  const router = useRouter();

  const handleSocialLogin = (_provider: string) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("isOnboarded", "false");
    router.push("/onboarding");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4A7C59] to-[#3D6849] flex flex-col items-center justify-center px-6">
      <div className="text-center mb-12">
        <div className="text-7xl mb-6 animate-bounce">🦎</div>
        <h1 className="text-white text-3xl mb-2">파키 PAKI</h1>
        <p className="text-[#B8D4C3]">파충류 사육 기록의 새로운 시작</p>
      </div>

      <div className="w-full max-w-sm space-y-3">
        <button
          onClick={() => handleSocialLogin("kakao")}
          className="w-full bg-[#FEE500] text-[#000000] py-4 rounded-xl font-medium flex items-center justify-center gap-3 hover:bg-[#FDD835] transition-colors"
        >
          <div className="w-6 h-6 bg-[#000000] rounded-full flex items-center justify-center">
            <span className="text-[#FEE500] text-xs">K</span>
          </div>
          카카오로 시작하기
        </button>

        <button
          onClick={() => handleSocialLogin("google")}
          className="w-full bg-white text-[#2D3748] py-4 rounded-xl font-medium flex items-center justify-center gap-3 hover:bg-[#F5F7F3] transition-colors"
        >
          <svg className="w-6 h-6" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Google로 시작하기
        </button>

        <button
          onClick={() => handleSocialLogin("naver")}
          className="w-full bg-[#03C75A] text-white py-4 rounded-xl font-medium flex items-center justify-center gap-3 hover:bg-[#02B350] transition-colors"
        >
          <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
            <span className="text-[#03C75A] font-bold text-sm">N</span>
          </div>
          네이버로 시작하기
        </button>
      </div>

      <div className="mt-12 text-center">
        <p className="text-[#B8D4C3] text-sm mb-2">
          로그인하면 서비스 이용약관 및 개인정보처리방침에 동의하게 됩니다
        </p>
      </div>

      <div className="mt-8 flex gap-6 text-xs text-[#B8D4C3]">
        <button className="hover:text-white transition-colors">이용약관</button>
        <span>·</span>
        <button className="hover:text-white transition-colors">개인정보처리방침</button>
      </div>
    </div>
  );
}

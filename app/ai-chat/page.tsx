"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Send, Camera, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { AuthGuard } from "@/components/AuthGuard";

interface Message {
  id: number;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

function AIChatInner() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "안녕하세요! 파키 AI 상담소입니다 🦎\n\n파충류 사육에 대해 무엇이든 물어보세요. 건강 상태, 피딩, 온습도 관리 등 도움을 드릴게요!",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const quickQuestions = [
    "레오파드 게코 피딩 주기는?",
    "탈피가 잘 안돼요",
    "온도를 어떻게 맞춰야 하나요?",
    "칼슘 제제 사용법",
  ];

  const aiResponses: { [key: string]: string } = {
    "레오파드 게코": "레오파드 게코의 경우:\n\n• 성체: 2-3일마다 피딩\n• 유체: 매일 또는 격일\n• 먹이: 밀웜, 귀뚜라미, 듀비아\n• 칼슘 더스팅 필수\n\n체중을 주기적으로 체크하며 조절하는 것이 좋습니다!",
    "탈피": "탈피가 잘 안 될 때:\n\n1. 습도 체크 (60-70% 유지)\n2. 습박스 제공\n3. 미지근한 물에 10-15분 목욕\n4. 절대 억지로 벗기지 마세요\n\n탈피가 계속 실패하면 병원 방문을 권장드립니다.",
    "온도": "파충류 종에 따라 다르지만:\n\n• 온점: 30-35°C\n• 냉점: 24-27°C\n• 야간: 22-24°C\n\n온도 구배를 만들어 개체가 선택할 수 있게 해주세요. 서모스탯 사용을 권장합니다!",
    "칼슘": "칼슘 제제 사용법:\n\n• 매 피딩마다 더스팅\n• D3 포함 제품: 주 2-3회\n• D3 무첨가 제품: 매번 사용 가능\n• 물그릇에 칼슘 파우더 비치\n\nUVB 조명과 함께 사용하면 더 효과적입니다!",
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      let aiText = "질문 주셔서 감사합니다!\n\n";

      const foundKey = Object.keys(aiResponses).find((key) =>
        input.toLowerCase().includes(key.toLowerCase())
      );

      if (foundKey) {
        aiText += aiResponses[foundKey];
      } else {
        aiText +=
          "구체적인 증상이나 상황을 더 자세히 말씀해 주시면 더 정확한 답변을 드릴 수 있습니다.\n\n사진을 첨부하시면 더욱 도움이 됩니다!";
      }

      aiText += "\n\n💡 급한 경우 '케어' 탭에서 가까운 병원을 찾아보세요.";

      const aiMessage: Message = {
        id: Date.now() + 1,
        text: aiText,
        sender: "ai",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-screen flex flex-col bg-[#F5F7F3]">
      <div className="bg-gradient-to-r from-[#4A7C59] to-[#3D6849] px-6 py-4 flex items-center gap-3">
        <Link href="/care" className="p-2 hover:bg-white/10 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
        <div className="flex-1">
          <h2 className="text-white">AI 파키 상담소</h2>
          <p className="text-xs text-[#B8D4C3]">24시간 건강 상담</p>
        </div>
        <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
          <span className="text-2xl">🤖</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.sender === "user"
                  ? "bg-[#4A7C59] text-white"
                  : "bg-white border border-[#E5E7E3] text-[#2D3748]"
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.sender === "user" ? "text-[#B8D4C3]" : "text-[#9CA3AF]"
                }`}
              >
                {message.timestamp.toLocaleTimeString("ko-KR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#E5E7E3] rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce delay-100" />
                <div className="w-2 h-2 bg-[#9CA3AF] rounded-full animate-bounce delay-200" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {messages.length === 1 && (
        <div className="px-6 pb-4">
          <p className="text-xs text-[#718096] mb-3">자주 묻는 질문</p>
          <div className="grid grid-cols-2 gap-2">
            {quickQuestions.map((question, idx) => (
              <button
                key={idx}
                onClick={() => setInput(question)}
                className="text-left text-xs bg-white border border-[#E5E7E3] rounded-lg px-3 py-2 hover:border-[#4A7C59] hover:bg-[#E8F5EC] transition-colors"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white border-t border-[#E5E7E3] px-6 py-4">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-[#F5F7F3] rounded-lg transition-colors">
            <Camera className="w-5 h-5 text-[#718096]" />
          </button>
          <button className="p-2 hover:bg-[#F5F7F3] rounded-lg transition-colors">
            <ImageIcon className="w-5 h-5 text-[#718096]" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="증상이나 궁금한 점을 입력하세요..."
            className="flex-1 px-4 py-3 bg-[#F5F7F3] rounded-xl border-none outline-none focus:ring-2 focus:ring-[#4A7C59]/20"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-3 bg-[#4A7C59] text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3D6849] transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      <style>{`
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
      `}</style>
    </div>
  );
}

export default function AIChatPage() {
  return (
    <AuthGuard>
      <AIChatInner />
    </AuthGuard>
  );
}

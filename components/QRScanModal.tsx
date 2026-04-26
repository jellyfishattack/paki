"use client";

import { X, Scan, Camera } from "lucide-react";

interface QRScanModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QRScanModal({ isOpen, onClose }: QRScanModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
      <div className="flex items-center justify-between px-6 py-4">
        <h2 className="text-white">QR 코드 스캔</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative w-full max-w-sm aspect-square mb-8">
          <div className="absolute inset-0 border-4 border-white/30 rounded-3xl">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#4A7C59] rounded-tl-3xl" />
            <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-[#4A7C59] rounded-tr-3xl" />
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-[#4A7C59] rounded-bl-3xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#4A7C59] rounded-br-3xl" />
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="animate-pulse">
              <Scan className="w-24 h-24 text-white/50" />
            </div>
          </div>

          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#4A7C59] animate-scan-line" />
          </div>
        </div>

        <div className="text-center mb-8">
          <p className="text-white text-lg mb-2">개체 QR 코드를 스캔하세요</p>
          <p className="text-white/60 text-sm">
            사육장에 부착된 QR 코드를 화면 중앙에 맞춰주세요
          </p>
        </div>

        <div className="w-full max-w-sm space-y-3">
          <button
            onClick={() => {
              alert("QR 코드 스캔 중...\n(데모에서는 실제 카메라를 사용하지 않습니다)");
              onClose();
            }}
            className="w-full bg-[#4A7C59] text-white py-4 rounded-xl font-medium hover:bg-[#3D6849] transition-colors flex items-center justify-center gap-2"
          >
            <Camera className="w-5 h-5" />
            카메라 시작하기 (데모)
          </button>

          <button
            onClick={onClose}
            className="w-full bg-white/10 text-white py-4 rounded-xl font-medium hover:bg-white/20 transition-colors"
          >
            수동으로 개체 선택
          </button>
        </div>

        <div className="mt-8">
          <p className="text-white/40 text-xs text-center">
            💡 브리더 툴킷에서 QR 코드를 일괄 생성할 수 있습니다
          </p>
        </div>
      </div>

      <style>{`
        @keyframes scan-line {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(400px);
          }
        }
        .animate-scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

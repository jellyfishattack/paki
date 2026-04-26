import { ShoppingBag, Award, Package } from "lucide-react";

export function Market() {
  const premiumPets = [
    {
      name: "슈퍼 하이포 탠저린",
      species: "레오파드 게코",
      price: "280,000원",
      breeder: "파키 브리더",
      verified: true,
      image: "🦎",
      color: "#FF8C42"
    },
    {
      name: "파이볼드 모하비",
      species: "볼파이썬",
      price: "650,000원",
      breeder: "엑조틱 팜",
      verified: true,
      image: "🐍",
      color: "#8B7355"
    },
  ];

  const products = [
    { name: "생먹이 정기구독", desc: "밀웜/귀뚜라미 월 배송", price: "29,000원/월" },
    { name: "파충류 칼슘 제제", desc: "레파시 칼슘 플러스 LoD", price: "18,500원" },
    { name: "온습도 자동조절기", desc: "스마트 서모스탯", price: "89,000원" },
  ];

  return (
    <div className="min-h-full bg-[#F5F7F3]">
      <div className="bg-white px-6 pt-12 pb-6 border-b border-[#E5E7E3]">
        <h1 className="text-[#2D3748] mb-2">마켓</h1>
        <p className="text-sm text-[#718096]">신뢰할 수 있는 분양과 용품</p>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#2D3748]">프리미엄 분양</h3>
            <button className="text-sm text-[#4A7C59] font-medium">
              전체보기 →
            </button>
          </div>
          <div className="space-y-4">
            {premiumPets.map((pet, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#E5E7E3] hover:shadow-md transition-shadow"
              >
                <div
                  className="h-32 flex items-center justify-center text-6xl"
                  style={{ backgroundColor: pet.color + '20' }}
                >
                  {pet.image}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-[#2D3748] mb-1">{pet.name}</h4>
                      <p className="text-sm text-[#718096] mb-2">{pet.species}</p>
                    </div>
                    {pet.verified && (
                      <div className="flex items-center gap-1 text-xs text-[#4A7C59] bg-[#E8F5EC] px-2 py-1 rounded-full">
                        <Award className="w-3 h-3" />
                        <span>인증</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#E5E7E3]">
                    <div>
                      <p className="text-xs text-[#718096] mb-1">브리더</p>
                      <p className="text-sm text-[#2D3748]">{pet.breeder}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-semibold text-[#4A7C59]">{pet.price}</p>
                    </div>
                  </div>
                  <button className="w-full mt-3 bg-[#4A7C59] text-white py-2 rounded-xl font-medium hover:bg-[#3D6849] transition-colors">
                    혈통서 확인하기
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#2D3748]">파키 샵</h3>
            <button className="text-sm text-[#4A7C59] font-medium">
              전체보기 →
            </button>
          </div>
          <div className="space-y-3">
            {products.map((product, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl p-4 shadow-sm border border-[#E5E7E3] hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <div className="w-16 h-16 bg-[#E8F5EC] rounded-xl flex items-center justify-center">
                  {idx === 0 ? (
                    <Package className="w-8 h-8 text-[#4A7C59]" />
                  ) : (
                    <ShoppingBag className="w-8 h-8 text-[#4A7C59]" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="text-[#2D3748] mb-1">{product.name}</h4>
                  <p className="text-xs text-[#718096] mb-2">{product.desc}</p>
                  <p className="text-sm font-semibold text-[#4A7C59]">{product.price}</p>
                </div>
                <button className="px-4 py-2 bg-[#E8F5EC] text-[#4A7C59] rounded-lg text-sm font-medium hover:bg-[#D1EBD9] transition-colors">
                  구매
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#4A7C59] to-[#3D6849] rounded-2xl p-6 text-white">
          <h3 className="text-white mb-2">맞춤 용품 추천</h3>
          <p className="text-sm text-[#B8D4C3] mb-4">
            사육 기록을 분석해 필요한 용품을 추천해 드려요
          </p>
          <button className="w-full bg-white text-[#4A7C59] py-3 rounded-xl font-medium hover:bg-[#F5F7F3] transition-colors">
            추천 받기
          </button>
        </div>
      </div>
    </div>
  );
}

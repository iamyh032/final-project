import { useState } from "react";
import { type Page } from "../App";

interface Props {
  navigate: (page: Page) => void;
}

const routines = [
  { id: 1, icon: "", bg: "#eff6ff", iconColor: "#60a5fa", label: "물 한잔 마시기" },
  { id: 2, icon: "", bg: "#fff7ed", iconColor: "#fb923c", label: "이불 한쪽만 정리하기" },
  { id: 3, icon: "", bg: "#eaf2e8", iconColor: "#a8c69f", label: "창문 열고 공기 마시기" },
  { id: 4, icon: "", bg: "#fefce8", iconColor: "#eab308", label: "햇빛 1분 보기" },
  { id: 5, icon: "", bg: "#faf5ff", iconColor: "#c084fc", label: "세수만 하기" },
  { id: 6, icon: "", bg: "#fff0e5", iconColor: "#ffb088", label: "책상 위 물건 하나 치우기" },
];

export function RoutinePageView({ navigate }: Props) {
  const [checked, setChecked] = useState<number[]>([2]);

  const toggle = (id: number) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div
      className="bg-[#fffdf9] flex flex-col isolate items-start relative w-full"
      style={{ minHeight: "calc(100dvh - 64px)" }}
      data-name="Routine Page"
    >
      {/* Header */}
      <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] sticky top-0 shrink-0 w-full z-[2]">
        <div className="flex flex-col items-start pb-[16px] pt-[48px] px-[24px]">
          <div className="flex gap-[12px] items-center w-full">
            <button onClick={() => navigate("home")} className="py-[8px] cursor-pointer">
              <span className="text-[#8a8a8a] text-[16px]">{``}</span>
            </button>
            <div className="flex flex-col items-start pt-[4px]">
              <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#ff9e8e] text-[36px]">
                <p className="leading-[40px]">오늘의 작은 루틴</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="relative shrink-0 w-full z-[1]">
        <div className="flex flex-col gap-[24px] items-start px-[24px] py-[8px]">
          {/* Subtitle */}
          <div className="flex flex-col items-start pb-[8px] pt-[7.25px] w-full">
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#4a4a4a] text-[18px] w-full">
              <p className="leading-[29.25px] mb-0">거창하지 않아도 괜찮아요.</p>
              <p className="leading-[29.25px]">지금 할 수 있는 가장 작은 행동을 골라보세요.</p>
            </div>
          </div>

          {/* Routine grid */}
          <div className="grid grid-cols-2 gap-[16px] w-full">
            {routines.map((r) => {
              const isChecked = checked.includes(r.id);
              return (
                <button
                  key={r.id}
                  onClick={() => toggle(r.id)}
                  className={`h-[82px] relative rounded-[28px] text-left cursor-pointer transition-all ${
                    isChecked ? "bg-[#ffece9]" : "bg-white"
                  }`}
                >
                  <div
                    aria-hidden
                    className={`absolute border border-solid inset-0 pointer-events-none rounded-[28px] ${
                      isChecked ? "border-[#ff9e8e]" : "border-[#f3f4f6]"
                    }`}
                  />
                  <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
                  <div className="flex items-center justify-between p-[20px] relative size-full">
                    <div className="flex gap-[16px] items-center">
                      <div
                        className="flex items-center justify-center rounded-[9999px] size-[40px]"
                        style={{ backgroundColor: r.bg }}
                      >
                        <span style={{ color: r.iconColor }} className="text-[16px]">
                          {r.icon}
                        </span>
                      </div>
                      <div
                        className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#4a4a4a] text-[16px]"
                        style={{ maxWidth: "100px" }}
                      >
                        <p className="leading-[24px] whitespace-normal break-keep">{r.label}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center rounded-[9999px] size-[28px] relative shrink-0">
                      <div
                        aria-hidden
                        className={`absolute border-2 border-solid inset-0 pointer-events-none rounded-[9999px] ${
                          isChecked ? "border-[#ff9e8e]" : "border-[#e5e7eb]"
                        }`}
                      />
                      {isChecked && (
                        <span className="text-[#ff9e8e] text-[12px]">{``}</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom section */}
          <div className="flex flex-col gap-[24px] items-start pt-[16px] w-full">
            {/* Encouragement box */}
            <div className="bg-[rgba(234,242,232,0.5)] relative rounded-[28px] w-full">
              <div aria-hidden className="absolute border border-[rgba(168,198,159,0.2)] border-solid inset-0 pointer-events-none rounded-[28px]" />
              <div className="flex flex-col items-center p-[24px]">
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#a8c69f] text-[16px] text-center">
                  <p className="leading-[24px] mb-0">충분해요. 오늘의 작은 시도도</p>
                  <p className="leading-[24px]">분명한 회복이에요.</p>
                </div>
              </div>
            </div>

            {/* Done button */}
            <button
              onClick={() => navigate("garden")}
              className="bg-[#ff9e8e] flex gap-[8px] h-[64px] items-center justify-center relative rounded-[28px] w-full cursor-pointer"
            >
              <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
              <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[18px] text-center text-white">
                <p className="leading-[28px]">이만큼 했어요</p>
              </div>
              <span className="text-white text-[18px]">{``}</span>
            </button>

            {/* Sub buttons */}
            <div className="flex flex-col gap-[12px] items-start pb-[32px] w-full">
              <button
                onClick={() => navigate("garden")}
                className="flex gap-[8px] items-center justify-center py-[16px] relative rounded-[28px] w-full cursor-pointer"
              >
                <div aria-hidden className="absolute border-2 border-[#a8c69f] border-solid inset-0 pointer-events-none rounded-[28px]" />
                <span className="text-[#a8c69f] text-[16px]">{``}</span>
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#a8c69f] text-[16px] text-center">
                  <p className="leading-[24px]">정원 보러가기</p>
                </div>
              </button>
              <button
                onClick={() => navigate("home")}
                className="flex gap-[8px] items-center justify-center py-[16px] w-full cursor-pointer"
              >
                <span className="text-[#8a8a8a] text-[14px]">{``}</span>
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#8a8a8a] text-[16px] text-center">
                  <p className="leading-[24px]">홈으로 돌아가기</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

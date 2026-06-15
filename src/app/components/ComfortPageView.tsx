import { useState } from "react";
import { type Page } from "../App";

interface Props {
  navigate: (page: Page) => void;
}

const messages = [
  "아무것도 못 한 날처럼 보여도,\n버틴 것만으로도\n충분히 의미가 있어요.",
  "오늘 하루도 무사히 지나갔어요.\n그것만으로도 대단해요.",
  "완벽하지 않아도 괜찮아요.\n지금 이 순간 충분히 잘하고 있어요.",
  "천천히 가도 괜찮아요.\n당신만의 속도가 있으니까요.",
  "힘든 날도 지나가요.\n오늘도 함께 버텨줘서 고마워요.",
];

export function ComfortPageView({ navigate }: Props) {
  const [msgIndex, setMsgIndex] = useState(0);

  const nextMessage = () => {
    setMsgIndex((prev) => (prev + 1) % messages.length);
  };

  const lines = messages[msgIndex].split("\n");

  return (
    <div
      className="bg-[#fffdf9] flex flex-col isolate items-start relative w-full"
      style={{ minHeight: "calc(100dvh - 64px)" }}
      data-name="Comfort Page"
    >
      {/* Header */}
      <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] sticky top-0 shrink-0 w-full z-[3]">
        <div className="flex flex-col items-start pb-[8px] pt-[48px] px-[24px]">
          <div className="flex gap-[12px] items-center w-full">
            <button onClick={() => navigate("home")} className="py-[8px] cursor-pointer">
              <span className="text-[#8a8a8a] text-[16px]">{``}</span>
            </button>
            <div className="flex flex-col items-start pt-[4px]">
              <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#ff9e8e] text-[36px]">
                <p className="leading-[40px]">토닥 메시지</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="relative shrink-0 w-full z-[2]">
        {/* Subtitle */}
        <div className="flex flex-col items-start px-[32px] pb-[32px] pt-[15.125px] w-full">
          <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#8a8a8a] text-[18px] w-full">
            <p className="leading-[29.25px] mb-0">오늘의 나에게 필요한 말을</p>
            <p className="leading-[29.25px]">천천히 읽어보세요.</p>
          </div>
        </div>

        {/* Message card */}
        <div className="px-[32px] py-[24px] w-full">
          <div
            className="relative rounded-[32px] w-full"
            style={{ backgroundImage: "linear-gradient(135.185deg, rgb(255, 249, 242) 0%, rgb(255, 240, 229) 100%)" }}
          >
            <div className="flex flex-col items-center justify-center overflow-hidden rounded-[inherit] px-[40px] pb-[85.87px] pt-[85.88px] relative">
              {/* Open quote */}
              <div className="absolute flex flex-col items-center left-[33px] opacity-20 top-[33px]">
                <span className="text-[#ff9e8e] text-[36px]">{``}</span>
              </div>
              {/* Close quote */}
              <div className="absolute bottom-[33px] flex flex-col items-center opacity-20 right-[33px]">
                <span className="text-[#ff9e8e] text-[36px]">{``}</span>
              </div>
              {/* Blue blur deco */}
              <div className="absolute bg-[rgba(225,240,247,0.3)] blur-[32px] bottom-[-39px] left-[-39px] rounded-[9999px] size-[160px]" />
              {/* Content */}
              <div className="flex flex-col gap-[32px] items-center relative">
                <span className="text-[rgba(255,158,142,0.4)] text-[24px]">{``}</span>
                <div className="flex flex-col items-center">
                  <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#4a4a4a] text-[24px] text-center">
                    {lines.map((line, i) => (
                      <p key={i} className="leading-[39px]">{line}</p>
                    ))}
                  </div>
                </div>
                <div className="bg-[rgba(255,158,142,0.2)] h-[2px] rounded-[9999px] w-[32px]" />
              </div>
            </div>
            <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_-15px_rgba(255,158,142,0.15)]" />
          </div>
        </div>

        {/* Next message button */}
        <div className="flex justify-center px-[32px] pb-[32px] w-full">
          <button
            onClick={nextMessage}
            className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex gap-[8px] items-center px-[24px] py-[12px] relative rounded-[9999px] cursor-pointer"
          >
            <div aria-hidden className="absolute border border-[#ffece9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
            <span className="text-[#ffece9] text-[14px]">{``}</span>
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#ffece9] text-[16px] text-center">
              <p className="leading-[24px]">다른 문장 보기</p>
            </div>
          </button>
        </div>

        {/* Bottom buttons */}
        <div className="flex flex-col gap-[16px] items-start pt-[64px] px-[32px] pb-[32px] w-full">
          <button
            onClick={() => navigate("routine")}
            className="bg-white h-[64px] relative rounded-[32px] w-full cursor-pointer"
          >
            <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[32px]" />
            <div className="flex items-center justify-between px-[24px] relative size-full">
              <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[32px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
              <div className="flex gap-[16px] items-center">
                <div className="bg-[#eaf2e8] flex items-center justify-center rounded-[9999px] size-[40px]">
                  <span className="text-[#a8c69f] text-[16px]">{``}</span>
                </div>
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#4a4a4a] text-[16px] text-center">
                  <p className="leading-[24px]">작은 루틴 하러가기</p>
                </div>
              </div>
              <span className="text-[#d1d5db] text-[12px]">{``}</span>
            </div>
          </button>

          <button
            onClick={() => navigate("garden")}
            className="bg-white h-[64px] relative rounded-[32px] w-full cursor-pointer"
          >
            <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[32px]" />
            <div className="flex items-center justify-between px-[24px] relative size-full">
              <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[32px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
              <div className="flex gap-[16px] items-center">
                <div className="bg-[#eaf2e8] flex items-center justify-center rounded-[9999px] size-[40px]">
                  <span className="text-[#a8c69f] text-[16px]">{``}</span>
                </div>
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#4a4a4a] text-[16px] text-center">
                  <p className="leading-[24px]">정원 보러가기</p>
                </div>
              </div>
              <span className="text-[#d1d5db] text-[12px]">{``}</span>
            </div>
          </button>

          <button
            onClick={() => navigate("home")}
            className="flex gap-[8px] items-center justify-center py-[24px] w-full cursor-pointer"
          >
            <span className="text-[#8a8a8a] text-[14px]">{``}</span>
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#8a8a8a] text-[16px] text-center">
              <p className="leading-[24px]">홈으로 돌아가기</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

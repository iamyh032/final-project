import { type Page } from "../App";
import gardenImg from "../../imports/GardenPage-1/e56a57e8d81f90414b09cfc3d9203c1a30410bfe.png";

interface Props {
  navigate: (page: Page) => void;
}

export function GardenPageView({ navigate }: Props) {
  return (
    <div
      className="bg-[#fffdf9] flex flex-col isolate items-start relative w-full"
      style={{ minHeight: "calc(100dvh - 64px)" }}
      data-name="Garden Page"
    >
      {/* Header */}
      <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] sticky top-0 shrink-0 w-full z-[3]">
        <div className="flex flex-col items-start pb-[16px] pt-[48px] px-[24px]">
          <div className="flex gap-[12px] items-center w-full">
            <button onClick={() => navigate("home")} className="py-[8px] cursor-pointer">
              <span className="text-[#8a8a8a] text-[16px]">{``}</span>
            </button>
            <div className="flex flex-col items-start pt-[4px]">
              <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#a8c69f] text-[36px]">
                <p className="leading-[40px]">나의 작은 정원</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="relative shrink-0 w-full z-[2]">
        {/* Subtitle */}
        <div className="flex flex-col items-start px-[24px] pb-[16px] pt-[15.125px] w-full">
          <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#4a4a4a] text-[18px] w-full">
            <p className="leading-[29.25px] mb-0">오늘의 작은 행동들이</p>
            <p className="leading-[29.25px]">조용히 정원에 생기를 더하고 있어요.</p>
          </div>
        </div>

        {/* Garden illustration */}
        <div className="px-[24px] pb-[8px] pt-[8px] w-full">
          <div className="h-[327px] relative rounded-[28px] w-full overflow-hidden">
            <div aria-hidden className="absolute bg-gradient-to-b from-[rgba(239,246,255,0.5)] inset-0 pointer-events-none rounded-[28px] to-[rgba(234,242,232,0.3)]" />
            {/* Yellow blur decoration */}
            <div className="absolute bg-[rgba(254,249,195,0.5)] blur-[32px] right-[-39px] rounded-[9999px] size-[160px] top-[-39px]">
              <div className="absolute bg-[rgba(255,255,255,0)] right-0 rounded-[9999px] shadow-[0px_0px_60px_20px_rgba(255,236,179,0.4)] size-[160px] top-0" />
            </div>
            {/* Garden image */}
            <div className="absolute inset-0 flex items-end justify-center pb-[48px]">
              <img
                alt="나의 작은 정원"
                className="object-contain"
                src={gardenImg.src}
                style={{ height: "80%", width: "85%" }}
              />
            </div>
            {/* Cloud decorations */}
            <div className="absolute flex flex-col items-start left-1/4 opacity-60 top-1/4">
              <span className="text-white text-[30px]">{``}</span>
            </div>
            <div className="absolute flex flex-col items-start left-[65%] opacity-40 top-[33%]">
              <span className="text-white text-[24px]">{``}</span>
            </div>
            <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_2px_4px_1px_rgba(0,0,0,0.05)]" />
            <div aria-hidden className="absolute border border-[rgba(255,255,255,0.5)] border-solid inset-0 pointer-events-none rounded-[28px]" />
          </div>
        </div>

        {/* Quote section */}
        <div className="px-[24px] pb-[40px] pt-[8px] w-full">
          <div className="flex flex-col gap-[8px] items-center px-[16px] w-full">
            <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#4a4a4a] text-[30px] text-center whitespace-nowrap">
              <p className="leading-[36px]">작은 새싹 하나도 회복의 흔적이에요.</p>
            </div>
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#8a8a8a] text-[16px] text-center">
              <p className="leading-[24px]">오늘의 정원은 이만큼이면 충분해요.</p>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-[12px] items-start px-[24px] pb-[32px] w-full">
          <button
            onClick={() => navigate("routine")}
            className="bg-white flex gap-[8px] h-[64px] items-center justify-center relative rounded-[28px] w-full cursor-pointer"
          >
            <div aria-hidden className="absolute border-2 border-[rgba(255,158,142,0.3)] border-solid inset-0 pointer-events-none rounded-[28px]" />
            <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
            <span className="text-[#ff9e8e] text-[16px]">{``}</span>
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#ff9e8e] text-[18px] text-center">
              <p className="leading-[28px]">루틴 다시 보기</p>
            </div>
          </button>

          <button
            onClick={() => navigate("comfort")}
            className="bg-[#a8c69f] h-[64px] flex items-center justify-center relative rounded-[28px] w-full cursor-pointer"
          >
            <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[18px] text-center text-white">
              <p className="leading-[28px]">토닥 메시지 받기</p>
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
  );
}

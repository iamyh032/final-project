import { type Page } from "../App";

interface Props {
  navigate: (page: Page) => void;
}

export function HomePageView({ navigate }: Props) {
  return (
    <div
      className="bg-[#fffdf9] flex flex-col isolate items-start relative w-full"
      style={{ minHeight: "calc(100dvh - 64px)" }}
      data-name="Home Page"
    >
      {/* Header */}
      <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] sticky top-0 shrink-0 w-full z-[2]">
        <div className="flex flex-col items-start pb-[16px] pt-[48px] px-[24px]">
          <div className="flex items-center justify-between w-full">
            <div className="flex flex-col font-['Nanum_Pen_Script',sans-serif] justify-center leading-[0] text-[#ff9e8e] text-[48px] tracking-[1.2px]">
              <p className="leading-[48px]">토닥토닥</p>
            </div>
            <div className="bg-[#ffece9] flex items-center justify-center rounded-[9999px] size-[40px]">
              <div className="flex flex-col font-['Font_Awesome_5_Free',sans-serif] justify-center leading-[0] text-[#ff9e8e] text-[18px] text-center">
                <p className="leading-[28px]">{``}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="relative shrink-0 w-full z-[1]">
        <div className="flex flex-col gap-[24px] items-start px-[24px] py-[16px]">
          {/* Greeting */}
          <div className="flex flex-col gap-[8px] items-start py-[16px] w-full">
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[#4a4a4a] text-[22px] w-full">
              <p className="leading-[30.25px] mb-0">오늘은 아주 작은 것</p>
              <p className="leading-[30.25px]">하나만 해도 충분해요.</p>
            </div>
            <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-[350] justify-center leading-[0] text-[#8a8a8a] text-[14px] w-full">
              <p className="leading-[20px]">천천히, 당신의 속도대로 나아가요.</p>
            </div>
          </div>

          {/* Routine card */}
          <div className="bg-white relative rounded-[28px] w-full shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="absolute bg-[#ffece9] opacity-50 right-[-39px] rounded-bl-[9999px] size-[128px] top-[-39px]" />
            <div className="flex flex-col items-start justify-center p-[24px] relative">
              <div className="flex flex-col h-[64px] items-start pb-[16px] w-[48px]">
                <div className="bg-[#ffece9] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center rounded-[9999px] size-[48px]">
                  <span className="text-[#ff9e8e] text-[20px]">{``}</span>
                </div>
              </div>
              <div className="flex flex-col items-start pb-[8px] w-full">
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#4a4a4a] text-[20px] w-full">
                  <p className="leading-[28px]">오늘의 작은 루틴</p>
                </div>
              </div>
              <div className="h-[69.5px] relative w-full">
                <div className="absolute flex flex-col items-start left-0 right-0 top-[-0.63px]">
                  <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-[350] justify-center leading-[0] text-[#8a8a8a] text-[14px] w-[140.56px]">
                    <p className="leading-[22.75px] mb-0">부담 없는 초소형 루틴을</p>
                    <p className="leading-[22.75px]">하나 골라볼 수 있어요.</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate("routine")}
                className="bg-[#ff9e8e] flex gap-[8px] items-center justify-center px-[16px] py-[8px] rounded-[9999px] cursor-pointer"
              >
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[14px] text-center text-white">
                  <p className="leading-[20px]">루틴 보기</p>
                </div>
                <span className="text-white text-[12px]">{``}</span>
              </button>
            </div>
            <div aria-hidden className="absolute border border-[rgba(249,250,251,0.5)] border-solid inset-0 pointer-events-none rounded-[28px]" />
          </div>

          {/* Garden card */}
          <div className="bg-white relative rounded-[28px] w-full shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]">
            <div className="absolute bg-[#eaf2e8] opacity-50 right-[-39px] rounded-bl-[9999px] size-[128px] top-[-39px]" />
            <div className="flex flex-col items-start justify-center p-[24px] relative">
              <div className="flex flex-col h-[64px] items-start pb-[16px] w-[48px]">
                <div className="bg-[#eaf2e8] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center rounded-[9999px] size-[48px]">
                  <span className="text-[#a8c69f] text-[20px]">{``}</span>
                </div>
              </div>
              <div className="flex flex-col items-start pb-[8px] w-full">
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#4a4a4a] text-[20px] w-full">
                  <p className="leading-[28px]">나의 작은 정원</p>
                </div>
              </div>
              <div className="h-[69.5px] relative w-full">
                <div className="absolute flex flex-col items-start left-0 right-0 top-[-0.63px]">
                  <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-[350] justify-center leading-[0] text-[#8a8a8a] text-[14px] w-[127.67px]">
                    <p className="leading-[22.75px] mb-0">오늘의 작은 행동이</p>
                    <p className="leading-[22.75px]">정원에 생기를 더해요.</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => navigate("garden")}
                className="bg-[#a8c69f] flex gap-[8px] items-center justify-center px-[16px] py-[8px] rounded-[9999px] cursor-pointer"
              >
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-medium justify-center leading-[0] text-[14px] text-center text-white">
                  <p className="leading-[20px]">정원 가기</p>
                </div>
                <span className="text-white text-[12px]">{``}</span>
              </button>
            </div>
            <div aria-hidden className="absolute border border-[rgba(249,250,251,0.5)] border-solid inset-0 pointer-events-none rounded-[28px]" />
          </div>

          {/* Message card */}
          <div
            className="relative rounded-[28px] w-full shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)] mb-[8px]"
            style={{ backgroundImage: "linear-gradient(146.371deg, rgb(255, 249, 242) 0%, rgb(255, 240, 229) 100%)" }}
          >
            <div className="flex flex-col items-start justify-center p-[24px] relative">
              {/* Icon */}
              <div className="absolute flex flex-col h-[72px] items-start left-[110.5px] pb-[16px] top-[8px] w-[56px]">
                <div className="bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center rounded-[9999px] size-[56px]">
                  <span className="text-[#ffb088] text-[24px]">{``}</span>
                </div>
              </div>
              {/* Title */}
              <div className="absolute flex flex-col items-start left-[89.69px] pb-[8px] top-[80px]">
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-bold justify-center leading-[0] text-[#d97d54] text-[20px] text-center w-[97.763px]">
                  <p className="leading-[28px]">토닥 메시지</p>
                </div>
              </div>
              {/* Desc */}
              <div className="flex flex-col items-center w-full pt-[120px]">
                <div className="flex flex-col font-['Noto_Sans_KR',sans-serif] font-[350] justify-center leading-[0] text-[#b38b7a] text-[14px] text-center">
                  <p className="leading-[22.75px] mb-0">자책하지 않도록</p>
                  <p className="leading-[22.75px]">다정한 문장을 받아요.</p>
                </div>
              </div>
            </div>
            <div aria-hidden className="absolute border border-[rgba(255,247,237,0.5)] border-solid inset-0 pointer-events-none rounded-[28px]" />
          </div>
        </div>
      </div>
    </div>
  );
}

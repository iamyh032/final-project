function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF015`}</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ff9e8e] text-[11px] tracking-[5.4893px] whitespace-nowrap">
        <p className="leading-[16.5px]">홈</p>
      </div>
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF274`}</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.752px] whitespace-nowrap">
        <p className="leading-[16.5px]">루틴</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[10px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF4D8`}</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.752px] whitespace-nowrap">
        <p className="leading-[16.5px]">정원</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container5 />
      <Container6 />
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[10px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF0E0`}</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.3115px] whitespace-nowrap">
        <p className="leading-[16.5px]">메시지</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container7 />
      <Container8 />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex items-center justify-between max-w-[448px] relative shrink-0 w-full" data-name="Container">
      <Link />
      <Link1 />
      <Link2 />
      <Link3 />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,253,249,0.85)] bottom-0 content-stretch flex flex-col items-start left-0 pt-[16px] px-[24px] right-0 z-[3]" data-name="Nav">
      <div aria-hidden className="absolute border-[rgba(243,244,246,0.5)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-5px_20px_0px_rgba(0,0,0,0.03)]" />
      <Container />
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 1">
      <div className="[word-break:break-word] flex flex-col font-['Nanum_Pen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[48px] tracking-[1.2px] w-[112.115px]">
        <p className="leading-[48px]">토닥토닥</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[18px] text-center tracking-[8.9824px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF0F3`}</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ffece9] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Button">
      <Container10 />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Heading />
      <Button />
    </div>
  );
}

function Header() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] relative shrink-0 w-full z-[2]" data-name="Header">
      <div className="content-stretch flex flex-col items-start pb-[16px] pt-[48px] px-[24px] relative size-full">
        <Container9 />
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[22px] w-full">
        <p className="leading-[30.25px] mb-0">오늘은 아주 작은 것</p>
        <p className="leading-[30.25px]">하나만 해도 충분해요.</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[14px] w-full">
        <p className="leading-[20px]">천천히, 당신의 속도대로 나아가요.</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start py-[16px] relative shrink-0 w-full" data-name="Section">
      <Container11 />
      <Container12 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[20px] tracking-[10px] whitespace-nowrap">
        <p className="leading-[20px]">{`\uF4D8`}</p>
      </div>
    </div>
  );
}

function BackgroundShadow() {
  return (
    <div className="bg-[#ffece9] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background+Shadow">
      <Container14 />
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start pb-[16px] relative shrink-0 w-[48px]" data-name="Margin">
      <BackgroundShadow />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[20px] w-full">
        <p className="leading-[28px]">오늘의 작은 루틴</p>
      </div>
    </div>
  );
}

function Heading2Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Heading 2:margin">
      <Heading1 />
    </div>
  );
}

function Container15() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-0.63px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[14px] w-[140.56px]">
        <p className="leading-[22.75px] mb-0">부담 없는 초소형 루틴을</p>
        <p className="leading-[22.75px]">하나 골라볼 수 있어요.</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[69.5px] relative shrink-0 w-full" data-name="Margin">
      <Container15 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[5.9883px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF054`}</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#ff9e8e] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white w-[55.623px]">
        <p className="leading-[20px]">루틴 보기</p>
      </div>
      <Container17 />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Background />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Margin />
      <Heading2Margin />
      <Margin1 />
      <Container16 />
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-white relative rounded-[28px] shrink-0 w-full" data-name="Section">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[24px] relative size-full">
          <div className="absolute bg-[#ffece9] opacity-50 right-[-39px] rounded-bl-[9999px] size-[128px] top-[-39px]" data-name="Background" />
          <Container13 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(249,250,251,0.5)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a8c69f] text-[20px] w-[20.125px]">
        <p className="leading-[20px]">{`\uF06C`}</p>
      </div>
    </div>
  );
}

function BackgroundShadow1() {
  return (
    <div className="bg-[#eaf2e8] content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background+Shadow">
      <Container19 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start pb-[16px] relative shrink-0 w-[48px]" data-name="Margin">
      <BackgroundShadow1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[20px] w-full">
        <p className="leading-[28px]">나의 작은 정원</p>
      </div>
    </div>
  );
}

function Heading2Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full" data-name="Heading 2:margin">
      <Heading2 />
    </div>
  );
}

function Container20() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[-0.63px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[14px] w-[127.67px]">
        <p className="leading-[22.75px] mb-0">오늘의 작은 행동이</p>
        <p className="leading-[22.75px]">정원에 생기를 더해요.</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[69.5px] relative shrink-0 w-full" data-name="Margin">
      <Container20 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[5.9883px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF054`}</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#a8c69f] content-stretch flex gap-[8px] items-center justify-center px-[16px] py-[8px] relative rounded-[9999px] shrink-0" data-name="Background">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[14px] text-center text-white w-[55.623px]">
        <p className="leading-[20px]">정원 가기</p>
      </div>
      <Container22 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <Background1 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Margin2 />
      <Heading2Margin1 />
      <Margin3 />
      <Container21 />
    </div>
  );
}

function Section2() {
  return (
    <div className="bg-white relative rounded-[28px] shrink-0 w-full" data-name="Section">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[24px] relative size-full">
          <div className="absolute bg-[#eaf2e8] opacity-50 right-[-39px] rounded-bl-[9999px] size-[128px] top-[-39px]" data-name="Background" />
          <Container18 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(249,250,251,0.5)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffb088] text-[24px] text-center tracking-[12px] whitespace-nowrap">
        <p className="leading-[24px]">{`\uF2B6`}</p>
      </div>
    </div>
  );
}

function BackgroundShadow2() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex items-center justify-center relative rounded-[9999px] shrink-0 size-[56px]" data-name="Background+Shadow">
      <Container24 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[72px] items-start left-[110.5px] pb-[16px] top-[8px] w-[56px]" data-name="Margin">
      <BackgroundShadow2 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Heading 2">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#d97d54] text-[20px] text-center w-[97.763px]">
        <p className="leading-[28px]">토닥 메시지</p>
      </div>
    </div>
  );
}

function Heading2Margin2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[89.69px] pb-[8px] top-[80px]" data-name="Heading 2:margin">
      <Heading3 />
    </div>
  );
}

function Container25() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center left-1/2 top-[115.38px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:DemiLight',sans-serif] font-[350] justify-center leading-[0] relative shrink-0 text-[#b38b7a] text-[14px] text-center w-[127.67px]">
        <p className="leading-[22.75px] mb-0">자책하지 않도록</p>
        <p className="leading-[22.75px]">다정한 문장을 받아요.</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="h-[169.5px] relative shrink-0 w-full" data-name="Container">
      <Margin4 />
      <Heading2Margin2 />
      <Container25 />
    </div>
  );
}

function Section3() {
  return (
    <div className="relative rounded-[28px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(146.371deg, rgb(255, 249, 242) 0%, rgb(255, 240, 229) 100%)" }} data-name="Section">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center p-[24px] relative size-full">
          <Container23 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[rgba(255,247,237,0.5)] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" />
    </div>
  );
}

function Main() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Main">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] relative size-full">
        <Section />
        <Section1 />
        <Section2 />
        <Section3 />
        <div className="h-[24px] relative shrink-0 w-full" data-name="Rectangle" />
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-[#fffdf9] content-stretch flex flex-col isolate items-start pb-[96px] relative size-full" data-name="Home Page">
      <Nav />
      <Header />
      <Main />
    </div>
  );
}
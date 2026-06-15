function Link() {
  return (
    <div className="content-stretch flex flex-col items-start py-[8px] relative shrink-0" data-name="Link">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8a8a8a] text-[16px] tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF053`}</p>
      </div>
    </div>
  );
}

function Heading1Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Heading 1:margin">
      <div className="[word-break:break-word] flex flex-col font-['Nanum_Pen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[36px] tracking-[0.1055px] whitespace-nowrap">
        <p className="leading-[40px]">토닥 메시지</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Container">
      <Link />
      <Heading1Margin />
    </div>
  );
}

function Header() {
  return (
    <div className="backdrop-blur-[6px] bg-[rgba(255,253,249,0.9)] relative shrink-0 w-full z-[3]" data-name="Header">
      <div className="content-stretch flex flex-col items-start pb-[8px] pt-[48px] px-[24px] relative size-full">
        <Container />
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[18px] w-full">
        <p className="leading-[29.25px] mb-0">오늘의 나에게 필요한 말을</p>
        <p className="leading-[29.25px]">천천히 읽어보세요.</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] pb-[32px] pt-[15.125px] right-[32px] top-0" data-name="Section">
      <Container1 />
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffece9] text-[14px] text-center tracking-[7px] whitespace-nowrap">
        <p className="leading-[20px]">{`\uF2F9`}</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#ffece9] text-[16px] text-center w-[97.432px]">
        <p className="leading-[24px]">다른 문장 보기</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white content-stretch drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] flex gap-[8px] items-center px-[24px] py-[12px] relative rounded-[9999px] shrink-0" data-name="Button">
      <div aria-hidden className="absolute border border-[#ffece9] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container2 />
      <Container3 />
    </div>
  );
}

function ButtonMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[102.86px] pt-[32px] top-[543.25px]" data-name="Button:margin">
      <Button />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col items-center left-[33px] opacity-20 top-[33px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[36px] text-center w-[31.697px]">
        <p className="leading-[40px]">{`\uF10D`}</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute bottom-[33px] content-stretch flex flex-col items-center opacity-20 right-[33px]" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[36px] text-center w-[31.697px]">
        <p className="leading-[40px]">{`\uF10E`}</p>
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Nanum_Pen:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#4a4a4a] text-[24px] text-center tracking-[0.0469px] whitespace-nowrap">
        <p className="leading-[39px] mb-0">아무것도 못 한 날처럼 보여도,</p>
        <p className="leading-[39px] mb-0">버틴 것만으로도</p>
        <p className="leading-[39px]">충분히 의미가 있어요.</p>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[24px] text-[rgba(255,158,142,0.4)] text-center tracking-[12px] whitespace-nowrap">
        <p className="leading-[32px]">{`\uF004`}</p>
      </div>
      <Container7 />
      <div className="bg-[rgba(255,158,142,0.2)] h-[2px] relative rounded-[9999px] shrink-0 w-[32px]" data-name="Horizontal Divider" />
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="relative rounded-[32px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(135.185deg, rgb(255, 249, 242) 0%, rgb(255, 240, 229) 100%)" }} data-name="Background+Border+Shadow">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-center justify-center pb-[85.87px] pt-[85.88px] px-[40px] relative size-full">
          <Container4 />
          <Container5 />
          <div className="absolute bg-[rgba(225,240,247,0.3)] blur-[32px] bottom-[-39px] left-[-39px] rounded-[9999px] size-[160px]" data-name="Overlay+Blur" />
          <Container6 />
        </div>
      </div>
      <div aria-hidden className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[32px] shadow-[0px_20px_40px_-15px_rgba(255,158,142,0.15)]" />
    </div>
  );
}

function Section1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] py-[24px] right-[32px] top-[106.5px]" data-name="Section">
      <BackgroundBorderShadow />
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a8c69f] text-[16px] text-center tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF274`}</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#eaf2e8] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container9 />
    </div>
  );
}

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] text-center w-[126.73px]">
        <p className="leading-[24px]">작은 루틴 하러가기</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background />
      <Container10 />
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] text-center tracking-[5.9883px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF054`}</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white h-[64px] relative rounded-[32px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[32px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)] top-0" data-name="Button:shadow" />
          <Container8 />
          <Container11 />
        </div>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a8c69f] text-[16px] text-center tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF4D8`}</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#eaf2e8] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] text-center w-[92.81px]">
        <p className="leading-[24px]">정원 보러가기</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Container14 />
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d1d5db] text-[12px] text-center tracking-[5.9883px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF054`}</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white h-[64px] relative rounded-[32px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[32px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between px-[24px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[32px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)] top-0" data-name="Button:shadow" />
          <Container12 />
          <Container15 />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8a8a8a] text-[14px] text-center tracking-[6.9863px] whitespace-nowrap">
        <p className="leading-[20px]">{`\uF015`}</p>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center py-[24px] relative shrink-0 w-full" data-name="Button">
      <Container16 />
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[16px] text-center w-[107.698px]">
        <p className="leading-[24px]">홈으로 돌아가기</p>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Section">
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function SectionMargin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] pt-[64px] right-[32px] top-[625.25px]" data-name="Section:margin">
      <Section2 />
    </div>
  );
}

function Main() {
  return (
    <div className="h-[921.25px] relative shrink-0 w-full z-[2]" data-name="Main">
      <Section />
      <ButtonMargin />
      <Section1 />
      <SectionMargin />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF015`}</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[5.4893px] whitespace-nowrap">
        <p className="leading-[16.5px]">홈</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container18 />
      <Container19 />
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF274`}</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.752px] whitespace-nowrap">
        <p className="leading-[16.5px]">루틴</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container20 />
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[10px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF4D8`}</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[0.752px] whitespace-nowrap">
        <p className="leading-[16.5px]">정원</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container22 />
      <Container23 />
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[20px] tracking-[10px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF0E0`}</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ff9e8e] text-[11px] tracking-[0.3115px] whitespace-nowrap">
        <p className="leading-[16.5px]">메시지</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-[64px]" data-name="Link">
      <Container24 />
      <Container25 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex items-center justify-between max-w-[448px] relative shrink-0 w-full" data-name="Container">
      <Link1 />
      <Link2 />
      <Link3 />
      <Link4 />
    </div>
  );
}

function Nav() {
  return (
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,253,249,0.85)] bottom-[0.25px] content-stretch flex flex-col items-center justify-end left-0 pt-[16px] px-[24px] right-0 z-[1]" data-name="Nav">
      <div aria-hidden className="absolute border-[rgba(243,244,246,0.5)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-5px_20px_0px_rgba(0,0,0,0.03)]" />
      <Container17 />
    </div>
  );
}

export default function ComfortPage() {
  return (
    <div className="bg-[#fffdf9] content-stretch flex flex-col isolate items-start pb-[144px] relative size-full" data-name="Comfort Page">
      <Header />
      <Main />
      <Nav />
    </div>
  );
}
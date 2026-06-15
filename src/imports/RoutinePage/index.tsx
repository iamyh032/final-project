function Container1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF015`}</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#9ca3af] text-[11px] tracking-[5.4893px] whitespace-nowrap">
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
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[20px] tracking-[9.9805px] whitespace-nowrap">
        <p className="leading-[28px]">{`\uF274`}</p>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#ff9e8e] text-[11px] tracking-[0.752px] whitespace-nowrap">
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
    <div className="absolute backdrop-blur-[6px] bg-[rgba(255,253,249,0.85)] bottom-[0.25px] content-stretch flex flex-col items-center justify-end left-0 pt-[16px] px-[24px] right-0 z-[3]" data-name="Nav">
      <div aria-hidden className="absolute border-[rgba(243,244,246,0.5)] border-solid border-t inset-0 pointer-events-none shadow-[0px_-5px_20px_0px_rgba(0,0,0,0.03)]" />
      <Container />
    </div>
  );
}

function Link4() {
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
        <p className="leading-[40px]">오늘의 작은 루틴</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Container">
      <Link4 />
      <Heading1Margin />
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

function Container10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[18px] w-full">
        <p className="leading-[29.25px] mb-0">거창하지 않아도 괜찮아요.</p>
        <p className="leading-[29.25px] mb-0">지금 할 수 있는 가장 작은 행동을 골라보세</p>
        <p className="leading-[29.25px]">요.</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[8px] pt-[7.25px] relative shrink-0 w-full" data-name="Section">
      <Container10 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid','Noto_Sans:Black','Noto_Sans_Math:Regular','Noto_Sans_Symbols:Black','Noto_Sans_Symbols2:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[#60a5fa] text-[16px] w-[12px]" style={{ fontVariationSettings: '"CTGR" 0, "wdth" 100, "wght" 900' }}>
        <p className="leading-[16px]">{`\uE4F4`}</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#eff6ff] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container12 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[97.432px]">
        <p className="leading-[24px]">물 한잔 마시기</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background />
      <Container13 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-0 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.5px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container14 />
    </div>
  );
}

function Label() {
  return (
    <div className="bg-white col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container11 />
          <Border />
        </div>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#fb923c] text-[16px] tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF236`}</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#fff7ed] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container16 />
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[141.561px]">
        <p className="leading-[24px]">이불 한쪽만 정리하기</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background1 />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.631px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container18 />
    </div>
  );
}

function Label1() {
  return (
    <div className="bg-[#ffece9] col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#ff9e8e] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container15 />
          <Border1 />
        </div>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a8c69f] text-[16px] tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF72E`}</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#eaf2e8] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container20 />
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[146.034px]">
        <p className="leading-[24px]">창문 열고 공기 마시기</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background2 />
      <Container21 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-0 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.5px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container22 />
    </div>
  );
}

function Label2() {
  return (
    <div className="bg-white col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container19 />
          <Border2 />
        </div>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#eab308] text-[16px] tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF185`}</p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#fefce8] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container24 />
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[91.833px]">
        <p className="leading-[24px]">햇빛 1분 보기</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background3 />
      <Container25 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-0 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.5px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border3() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container26 />
    </div>
  );
}

function Label3() {
  return (
    <div className="bg-white col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container23 />
          <Border3 />
        </div>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#c084fc] text-[16px] w-[12.15px]">
        <p className="leading-[16px]">{`\uF043`}</p>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#faf5ff] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container28 />
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[78.212px]">
        <p className="leading-[24px]">세수만 하기</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background4 />
      <Container29 />
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-0 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.5px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border4() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container30 />
    </div>
  );
}

function Label4() {
  return (
    <div className="bg-white col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container27 />
          <Border4 />
        </div>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ffb088] text-[16px] tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uE05D`}</p>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#fff0e5] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Background">
      <Container32 />
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#4a4a4a] text-[16px] w-[165.259px]">
        <p className="leading-[24px]">책상 위 물건 하나 치우기</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0" data-name="Container">
      <Background5 />
      <Container33 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-0 relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#ff9e8e] text-[12px] w-[10.5px]">
        <p className="leading-[16px]">{`\uF00C`}</p>
      </div>
    </div>
  );
}

function Border5() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[28px]" data-name="Border">
      <div aria-hidden className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[9999px]" />
      <Container34 />
    </div>
  );
}

function Label5() {
  return (
    <div className="bg-white col-0 h-[82px] justify-self-stretch relative rounded-[28px] row-0 shrink-0" data-name="Label">
      <div aria-hidden className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-between p-[20px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[28px] shadow-[0px_10px_30px_-10px_rgba(0,0,0,0.05)]" data-name="Label:shadow" />
          <Container31 />
          <Border5 />
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,minmax(0,1fr))] h-[572px] relative shrink-0 w-full" data-name="Section">
      <Label />
      <Label1 />
      <Label2 />
      <Label3 />
      <Label4 />
      <Label5 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#a8c69f] text-[16px] text-center w-[194.88px]">
        <p className="leading-[24px] mb-0">충분해요. 오늘의 작은 시도도</p>
        <p className="leading-[24px]">분명한 회복이에요.</p>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(234,242,232,0.5)] relative rounded-[28px] shrink-0 w-full" data-name="Overlay+Border">
      <div aria-hidden className="absolute border border-[rgba(168,198,159,0.2)] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <div className="content-stretch flex flex-col items-start p-[24px] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-center text-white tracking-[9px] whitespace-nowrap">
        <p className="leading-[18px]">{`\uF004`}</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#ff9e8e] content-stretch flex gap-[7.99px] h-[64px] items-center justify-center relative rounded-[28px] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] h-[64px] left-0 right-0 rounded-[28px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] top-0" data-name="Button:shadow" />
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[18px] text-center text-white w-[104.573px]">
        <p className="leading-[28px]">이만큼 했어요</p>
      </div>
      <Container36 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#a8c69f] text-[16px] text-center tracking-[8px] whitespace-nowrap">
        <p className="leading-[16px]">{`\uF4D8`}</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center py-[16px] relative rounded-[28px] shrink-0 w-full" data-name="Button">
      <div aria-hidden className="absolute border-2 border-[#a8c69f] border-solid inset-0 pointer-events-none rounded-[28px]" />
      <Container38 />
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[#a8c69f] text-[16px] text-center w-[92.81px]">
        <p className="leading-[24px]">정원 보러가기</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_5_Free:Solid',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8a8a8a] text-[14px] text-center tracking-[6.9863px] whitespace-nowrap">
        <p className="leading-[20px]">{`\uF015`}</p>
      </div>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center py-[16px] relative shrink-0 w-full" data-name="Button">
      <Container39 />
      <div className="[word-break:break-word] flex flex-col font-['Noto_Sans_KR:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#8a8a8a] text-[16px] text-center w-[107.698px]">
        <p className="leading-[24px]">홈으로 돌아가기</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start pb-[32px] relative shrink-0 w-full" data-name="Container">
      <Button1 />
      <Button2 />
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full" data-name="Section">
      <OverlayBorder />
      <Button />
      <Container37 />
    </div>
  );
}

function SectionMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[16px] relative shrink-0 w-full" data-name="Section:margin">
      <Section2 />
    </div>
  );
}

function Main() {
  return (
    <div className="relative shrink-0 w-full z-[1]" data-name="Main">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[24px] relative size-full">
        <Section />
        <Section1 />
        <SectionMargin />
      </div>
    </div>
  );
}

export default function RoutinePage() {
  return (
    <div className="bg-[#fffdf9] content-stretch flex flex-col isolate items-start pb-[128px] relative size-full" data-name="Routine Page">
      <Nav />
      <Header />
      <Main />
    </div>
  );
}
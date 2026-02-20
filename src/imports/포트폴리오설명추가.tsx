import imgImage from "figma:asset/4af14aa81466f5f277d3a11f844b7fbdcde13b7e.png";
import imgImage1 from "figma:asset/3d688f40cf6eebad5bd1e5e11cd3871b71cca928.png";
import imgImage2 from "figma:asset/26c5e13b3bf16e731f262b5e203378c049ebedc0.png";

function Image() {
  return (
    <div className="absolute h-[1071px] left-[-0.03px] opacity-50 top-[1071px] w-[1902.938px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage} />
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[1071px] left-[-317px] top-[-156px] w-[1902.938px]" data-name="Container">
      <Image />
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[566px] left-[-46.5px] opacity-10 top-[5px] w-[1143.5px]" data-name="Paragraph">
      <p className="absolute bg-clip-text font-['Advent_Pro:Bold',sans-serif] font-bold leading-[normal] left-0 text-[#0a0a0a] text-[237px] top-0 tracking-[9.48px] w-[744px] whitespace-pre-wrap" style={{ fontVariationSettings: "\'wdth\' 100", backgroundImage: "linear-gradient(90deg, rgb(10, 10, 10) 0%, rgb(10, 10, 10) 100%), linear-gradient(rgba(1, 0, 0, 0) 3.71%, rgba(255, 255, 255, 0.81) 45.053%)", WebkitTextFillColor: "transparent" }}>
        B2B PORTAL
      </p>
    </div>
  );
}

function Image1() {
  return (
    <div className="h-[876.547px] relative shrink-0 w-full" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute content-stretch flex flex-col h-[697px] items-start left-[-35.38px] overflow-clip pt-[-104.688px] top-[132px] w-[1168.766px]" data-name="Container">
      <Image1 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute content-stretch flex h-[53.975px] items-start left-[29.62px] top-[11.48px] w-[185.069px]" data-name="Paragraph">
      <p className="font-['Afacad:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[24px] text-white tracking-[0.96px]">UI/UX Case Study</p>
    </div>
  );
}

function Container5() {
  return (
    <div className="absolute h-[90.625px] left-0 overflow-clip rounded-[74px] top-0 w-[244.769px]" data-name="Container">
      <Paragraph1 />
    </div>
  );
}

function Container6() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0)] h-[91.739px] left-[-0.56px] rounded-[74px] top-[-0.44px] w-[245.883px]" data-name="Container">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_0px_0.25px_0px_#262524,inset_3px_5px_2px_0px_white,inset_1.25px_1.5px_0px_0px_rgba(0,0,0,0.75),inset_0px_4.75px_0.25px_0px_#fbfbfb,inset_1px_1px_3px_0px_#1a1818,inset_0px_-3px_1px_0px_rgba(0,0,0,0.5),inset_2.5px_-2px_3px_0px_rgba(124,108,94,0.75),inset_0px_-3px_3px_0px_rgba(255,245,221,0.1)]" />
    </div>
  );
}

function Container7() {
  return <div className="absolute border border-[#918f90] border-solid h-[91.739px] left-[-0.56px] rounded-[74.5px] top-[-0.44px] w-[245.883px]" data-name="Container" />;
}

function Container4() {
  return (
    <div className="absolute bg-gradient-to-b from-[#1d1b1c] h-[90.625px] left-[-0.01px] rounded-[74px] to-[#252120] to-[96.354%] top-[29.07px] via-[#191718] via-[81.191%] w-[244.769px]" data-name="Container">
      <Container5 />
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[90.609px] left-[1091px] top-[494px] w-[244.766px]" data-name="Container">
      <Container4 />
    </div>
  );
}

function Image2() {
  return (
    <div className="absolute blur-[27.5px] h-[285px] left-[4px] top-[552px] w-[1396px]" data-name="Image">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
    </div>
  );
}

function Container() {
  return (
    <div className="bg-black h-[998px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Paragraph />
      <Container2 />
      <Container3 />
      <Image2 />
    </div>
  );
}

function Container8() {
  return <div className="h-0 shrink-0 w-full" data-name="Container" />;
}

export default function Component() {
  return (
    <div className="bg-black content-stretch flex flex-col items-start relative size-full" data-name="포트폴리오 설명 추가">
      <Container />
      <Container8 />
    </div>
  );
}
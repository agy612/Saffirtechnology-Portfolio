import {
  Calendar, User, Layout, Zap, Layers, Server, Database, Cloud, Code2, Globe, ShieldCheck,
  Smartphone, Monitor, PenTool, Box, Activity, Lock, BarChart, ShoppingCart, MessageCircle, Sparkles,
  Headphones, Truck, Package, MapPin, Users, Heart, Search, Bell, Brain, Blend
} from "lucide-react";

// Import Images
import img1 from "@/assets/1.png";
import img2 from "@/assets/2.png";
import img3 from "@/assets/3.png";
import img4 from "@/assets/4.png";
import img5 from "@/assets/5.png";
import img6 from "@/assets/6.png";
import img7 from "@/assets/7.png";

export interface ProjectData {
  id: string;
  number: string;
  category: string; 
  shortTitle: string; 
  title: string;
  summary: string;
  role: string;
  roleDetails: string;
  timeline: string;
  timelineDetails: string;
  challenge: {
    title: string;
    subtitle: string;
    description: string;
    impact?: string; 
  };
  solution: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      description: string;
      icon: any;
      details?: string[]; 
    }[];
  };
  techStack: {
    frontend: string[];
    backend: string[];
    devops?: string[]; 
    tools: string[];
  };
  accentColor: string;
  uiComponent?: React.ReactNode;
  aspectRatio?: string;
}

export const projects: ProjectData[] = [
  {
    id: "project-1",
    number: "01",
    accentColor: "#f97316",
    category: "ERP / CRM SYSTEM",
    shortTitle: "HOSPITAL ERP",
    title: "Hospital ERP + CRM Integrated Platform",
    summary: "병원 개원 컨설팅 업체의 의뢰로, 기존에 엑셀과 워드 문서로 분산 관리되던 병원 운영 데이터를 하나의 플랫폼에서 통합 관리할 수 있도록 설계한 ERP + CRM 시스템입니다. 한국어/영어 이중 언어를 지원하며, 매출 분석, 직원 관리, 재고 관리, 치료 전환율 분석, 마케팅, 방문 관리, CRM까지 병원 운영에 필요한 전 영역을 커버합니다.",
    role: "기획 1 · 디자인 1 · 개발 3",
    roleDetails: "UX Research, UI Design, Frontend, Backend, Infra",
    timeline: "4 Months",
    timelineDetails: "현장 리서치 (3w) • Design (7w) • Dev (6w)",
    challenge: {
      title: "엑셀과 워드로 분산된 병원 운영 데이터와",
      subtitle: "비효율적인 환자·매출 관리 체계",
      description: "병원 개원 컨설팅 현장에서 직접 확인한 결과, 매출 데이터는 엑셀로, 환자 상담 기록은 워드로, 직원 스케줄은 수기로 관리되고 있어 데이터 간 연결이 불가능했습니다. 치료 전환율이나 환자당 평균 매출 같은 핵심 지표를 파악하려면 수작업으로 수시간이 소요되었습니다.",
      impact: "또한, 카카오톡이나 SMS를 통한 환자 리마인드·마케팅 메시지 발송이 수동으로 이루어져 누락이 잦았고, 관리자별 접근 권한 구분 없이 모든 직원이 동일한 데이터에 접근하는 보안 문제도 존재했습니다."
    },
    solution: {
      title: "통합 대시보드와 자동화된 CRM을 통한",
      subtitle: "원스톱 병원 운영 관리 시스템",
      items: [
        {
          title: "Revenue & Analytics Dashboard",
          description: "총 환자 수, 수기/충격파 치료 전환율, 환자당 평균 매출 등 핵심 KPI를 실시간으로 시각화하여 한눈에 파악할 수 있는 통합 대시보드를 설계했습니다. 월별 비교와 공통 내보내기·인쇄 기능을 지원합니다.",
          icon: BarChart
        },
        {
          title: "KakaoTalk & SMS CRM 연동",
          description: "카카오톡 알림톡과 SMS API를 연동하여 예약 리마인드, 치료 후 관리 안내, 프로모션 메시지를 자동 발송하는 CRM 마케팅 기능을 구현했습니다.",
          icon: MessageCircle
        },
        {
          title: "역할 기반 접근 제어",
          description: "슈퍼 관리자와 일반 관리자 권한을 분리하여 민감한 매출·인사 데이터의 접근을 체계적으로 관리합니다. 한/영 이중 언어를 지원하여 해외 컨설팅 케이스에도 대응합니다.",
          icon: Lock,
          details: [
            "Super Admin / Admin 권한 분리",
            "한국어·영어 다국어 지원"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Zustand"],
      backend: ["Node.js", "NestJS", "PostgreSQL", "Redis"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Jira", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img1} alt="Hospital ERP Dashboard" className="w-full h-full object-cover object-top" />
    ),
    aspectRatio: "aspect-[16/10]"
  },
  {
    id: "project-2",
    number: "02",
    accentColor: "#06b6d4",
    category: "HEALTHCARE SaaS",
    shortTitle: "MINDTONE",
    title: "Mindtone — Tinnitus & Mental Health Management Platform",
    summary: "원주세브란스기독병원 소속 연구법인 ODSO의 외주 프로젝트로, 이명(Tinnitus)과 정신건강을 동시에 케어하는 디지털 치료제 앱 'Mindtone'과 이를 운영·관리하는 어드민 웹을 설계했습니다. 이명과 불안·우울은 동반 이환(comorbidity) 관계에 있어, BLE 기반 사운드 디바이스 연동과 CBT(인지행동치료) 기반 세션을 하나의 플랫폼에서 통합 제공합니다.",
    role: "기획 1 · 디자인 1 · 개발 3",
    roleDetails: "UX Research, Admin UI, App Dev, BLE Backend, Infra",
    timeline: "5 Months",
    timelineDetails: "임상 리서치 (4w) • Design (8w) • Dev QA (8w)",
    challenge: {
      title: "이명과 정신건강의 동반 이환 문제를",
      subtitle: "각각 별도로 관리하는 분절된 치료 경험",
      description: "기존 이명 치료 솔루션은 단순 백색소음 제공에 그쳤고, 환자의 불안·수면장애 등 정신건강 지표와의 상관관계를 추적하지 못했습니다. 임상 현장에서는 환자별 사운드 세션 이력, BLE 기기 연결 현황, 구독 상태를 일일이 수기로 파악해야 했습니다.",
      impact: "또한, 커뮤니티 내 민감한 정신건강 관련 게시글에 대한 모더레이션 체계가 없어 부적절한 콘텐츠 노출 리스크가 상존했으며, 정원(Garden) 테라피 에셋 관리도 별도 시스템 없이 운영되고 있었습니다."
    },
    solution: {
      title: "BLE 디바이스 연동과 임상 데이터 기반의",
      subtitle: "통합 디지털 치료 관리 플랫폼",
      items: [
        {
          title: "Real-time Analytics Dashboard",
          description: "전체 사용자 12,847명의 앱 실행, BLE 기기 연결, 세션 진행, 구독 전환 등 핵심 지표를 일간·주간·월간 단위로 실시간 모니터링합니다. 인기 사운드(빗소리 341회 재생) 등 콘텐츠 성과도 추적합니다.",
          icon: Activity
        },
        {
          title: "BLE Device & Session Management",
          description: "Bluetooth Low Energy 기반 사운드 디바이스의 연결 상태를 관리하고, 이명 주파수 매칭 알고리즘을 통해 환자별 최적의 치료 사운드를 자동 추천하는 백오피스 기능을 설계했습니다.",
          icon: Headphones
        },
        {
          title: "Community Moderation & Content CMS",
          description: "정신건강 관련 커뮤니티의 민감 게시글 자동 필터링과 수동 검수 체계를 구축하고, 정원 테라피 에셋(사운드·비주얼)을 관리하는 콘텐츠 관리 시스템을 설계했습니다.",
          icon: ShieldCheck,
          details: [
            "이명 주파수 매칭 엔진 어드민",
            "정원 에셋 CMS & 커뮤니티 모더레이션"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "React Query"],
      backend: ["Node.js", "NestJS", "PostgreSQL", "BLE SDK"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Jira", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img2} alt="Mindtone Admin Dashboard" className="w-full h-full object-cover object-top" />
    ),
    aspectRatio: "aspect-[16/10]"
  },
  {
    id: "project-3",
    number: "03",
    accentColor: "#f43f5e",
    category: "E-COMMERCE ADMIN",
    shortTitle: "EPURE",
    title: "ePure — Cosmetics Commerce & Factory Inventory Admin",
    summary: "ePure 화장품 브랜드의 자사몰 운영을 위한 관리자 웹 플랫폼입니다. 일반적인 커머스 어드민을 넘어, 클라이언트(공장) 재고와 자사 재고를 동시에 조회·관리할 수 있는 이원화 재고 시스템이 핵심 차별점입니다. 상품 등록부터 카테고리·진열·배너·리뷰·쿠폰 관리까지 커머스 운영에 필요한 전 기능을 커버합니다.",
    role: "기획 1 · 디자인 1 · 개발 3",
    roleDetails: "UX/UI Design, Frontend, Backend, Inventory API",
    timeline: "3 Months",
    timelineDetails: "기획 (2w) • Design (6w) • Dev (4w)",
    challenge: {
      title: "자사 재고와 공장(클라이언트) 재고의",
      subtitle: "이원화된 관리 체계와 실시간 동기화 부재",
      description: "화장품 특성상 OEM/ODM 공장의 생산 재고와 자사 물류센터 재고가 별도로 존재하는데, 기존에는 공장 재고를 전화나 이메일로 확인해야 했습니다. 재고 불일치로 인한 품절 오배송이 월평균 23건 발생하고 있었습니다.",
      impact: "또한, 벤더별 수익률 관리가 엑셀로 이루어져 32개 이상의 상품에 대한 마진율 추적이 번거로웠고, 신규 상품 등록 시 공장 재고 연동까지 평균 3일이 소요되었습니다."
    },
    solution: {
      title: "공장 재고 실시간 연동과",
      subtitle: "통합 커머스 운영 관리 시스템",
      items: [
        {
          title: "Dual Inventory System",
          description: "자사 재고와 클라이언트(공장) 재고를 한 화면에서 동시에 조회·관리할 수 있는 이원화 재고 시스템을 설계했습니다. 재고 차이 발생 시 자동 알림을 통해 품절 리스크를 사전에 방지합니다.",
          icon: Package
        },
        {
          title: "Vendor Revenue Tracking",
          description: "상품별 벤더 수익률을 자동 계산하고, 판매 상태·노출 상태 토글을 통해 상품 라이프사이클을 직관적으로 관리합니다. 32개 이상의 SKU에 대한 마진율을 실시간 대시보드로 제공합니다.",
          icon: BarChart
        },
        {
          title: "Full Commerce CMS",
          description: "상품 관리, 카테고리 분류, 진열 순서, 배너 캠페인, 리뷰 모더레이션, 쿠폰 발급까지 커머스 운영에 필요한 전 영역을 하나의 관리자 패널에서 통합 운영합니다.",
          icon: Layers,
          details: [
            "상품·카테고리·진열·배너·리뷰·쿠폰 통합 관리",
            "클라이언트 재고 실시간 API 연동"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Zustand"],
      backend: ["Node.js", "Express", "MySQL", "Redis"],
      devops: ["AWS EC2", "Docker", "GitHub Actions"],
      tools: ["Figma", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img3} alt="ePure Admin Dashboard" className="w-full h-full object-cover object-top" />
    ),
    aspectRatio: "aspect-[16/10]"
  },
  {
    id: "project-4",
    number: "04",
    accentColor: "#f59e0b",
    category: "LOGISTICS SaaS",
    shortTitle: "PARTSRUN",
    title: "PartsRun — Industrial Parts Emergency Delivery Admin",
    summary: "경남 지역 한정으로 운영되는 산업용 부품 긴급배송 서비스의 관리자 웹입니다. 철저한 후불제·회원제 기반으로, 기업회원이 부품 재고를 요청하면 관리자가 도매처를 매칭하고 카카오퀵 API를 통해 즉시 배송을 진행합니다. Google Gemini API를 연동하여 부품 사진만 올리면 AI가 해당 부품을 자동 식별하고 재고를 조회하는 기능을 탑재했습니다.",
    role: "기획 1 · 디자인 1 · 개발 1",
    roleDetails: "UX/UI Design, Full-Stack Development",
    timeline: "3.5 Months",
    timelineDetails: "현장 리서치 (2w) • Design (6w) • Dev (6w)",
    challenge: {
      title: "수만 종의 산업용 부품 식별과",
      subtitle: "긴급 배송 프로세스의 수작업 병목",
      description: "자동차 정비소, 제조 공장 등 기업 고객이 긴급하게 부품을 요청할 때, 부품명을 정확히 모르는 경우가 많아 전화로 설명하고 카탈로그를 뒤지는 과정에서 평균 40분 이상이 소요되었습니다. 도매처 재고 확인과 퀵 배차도 모두 수동으로 처리되고 있었습니다.",
      impact: "경남 지역 특성상 도매처가 분산되어 있어, 하나의 주문에 2~3개 도매처를 동시에 연결해야 하는 경우가 빈번했고, 후불 정산 관리도 엑셀 기반이라 미수금 추적에 어려움이 있었습니다."
    },
    solution: {
      title: "AI 부품 식별과 카카오퀵 연동을 통한",
      subtitle: "원클릭 긴급배송 관리 시스템",
      items: [
        {
          title: "Gemini AI Parts Recognition",
          description: "Google Gemini Vision API를 연동하여 기업회원이 부품 사진과 간단한 설명만 올리면 AI가 부품을 자동 식별하고, 매칭되는 도매처 재고를 즉시 조회하여 관리자에게 추천합니다.",
          icon: Search
        },
        {
          title: "Kakao Quick Delivery Integration",
          description: "카카오퀵 API를 내부 시스템에 연동하여 도매처 확정 즉시 배차가 이루어지는 원클릭 긴급배송 프로세스를 구현했습니다. 재고 요청부터 도매처 매칭, 배송 완료까지 전 과정을 실시간 추적합니다.",
          icon: Truck
        },
        {
          title: "B2B Membership & Settlement",
          description: "철저한 회원제·후불 정산 시스템으로, 기업회원 신청 심사부터 거래 내역, 도매 정산, 마진 설정까지 B2B 운영에 필요한 전 과정을 체계적으로 관리합니다.",
          icon: Lock,
          details: [
            "경남 지역 한정 후불제 운영",
            "기업회원 심사 및 도매처 정산 자동화"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["Next.js", "TypeScript", "Tailwind CSS", "SWR"],
      backend: ["Node.js", "NestJS", "PostgreSQL", "Redis"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img4} alt="PartsRun Admin Dashboard" className="w-full h-full object-cover object-top" />
    )
  },
  {
    id: "project-5",
    number: "05",
    accentColor: "#10b981",
    category: "COMMUNITY PLATFORM",
    shortTitle: "GO DUTCH TOGETHER",
    title: "함께엔빵 — Local Group Buying Admin Platform",
    summary: "대구 지역 기반의 공동구매 커뮤니티 플랫폼 '함께엔빵'의 관리자 웹입니다. 당근마켓과 유사한 지역 구분 알고리즘(대구 내 구·군 단위)을 자체 개발하여, 동네 단위의 공동구매 모집·참여·정산을 관리합니다. 게시물 관리, 배너 운영, 회원 관리, 금칙어 필터링, 자동 시스템 메시지 등 커뮤니티 운영에 필요한 전 기능을 제공합니다.",
    role: "기획 1 · 디자인 1 · 개발 1",
    roleDetails: "UX/UI Design, Full-Stack Development",
    timeline: "3 Months",
    timelineDetails: "기획 (2w) • Design (5w) • Dev (5w)",
    challenge: {
      title: "지역 기반 공동구매의 신뢰 문제와",
      subtitle: "참여자 모집·정산의 수작업 한계",
      description: "기존 대구 지역 공동구매는 카카오톡 오픈채팅방에서 이루어졌는데, 참여 인원 확정·입금 확인·배분 조율 과정에서 분쟁이 빈번했습니다. 특히 구·군을 넘어선 참여자 간 수령 장소 조율이 가장 큰 불편이었습니다.",
      impact: "운영자 입장에서도 수십 개의 동시 진행 공동구매 건에 대한 참여 현황, 확정 금액, 카테고리별 현황을 한눈에 파악할 방법이 없었고, 부적절한 게시글 관리도 신고 기반의 수동 대응에 의존하고 있었습니다."
    },
    solution: {
      title: "지역 구분 알고리즘과 자동화된 운영 도구를 통한",
      subtitle: "신뢰 기반 공동구매 관리 시스템",
      items: [
        {
          title: "Geo-Fencing Algorithm",
          description: "대구 내 구·군 단위의 지역 구분 알고리즘을 자체 개발하여, 사용자 위치 기반으로 가까운 공동구매만 노출하고 수령 가능 권역을 자동 매칭합니다. 당근마켓의 동네 인증과 유사한 신뢰 체계를 구축했습니다.",
          icon: MapPin
        },
        {
          title: "Batch Management Dashboard",
          description: "주문 명칭, 확정 금액, 참여 인원, 카테고리, 지역(구/군), 공동구매 상태를 한 화면에서 일괄 관리합니다. 대표 이미지와 함께 직관적인 리스트 뷰로 수십 건의 동시 진행 건을 효율적으로 모니터링합니다.",
          icon: Layout
        },
        {
          title: "Community Auto-Moderation",
          description: "금칙어 필터링 엔진과 자동 시스템 메시지를 통해 커뮤니티 건전성을 유지합니다. 신규 회원 심사, 고객센터 문의 대응, 공지사항 관리까지 운영 전반을 자동화했습니다.",
          icon: ShieldCheck,
          details: [
            "금칙어 자동 필터링 & 신고 관리",
            "자동 시스템 메시지 & 회원 관리"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Recoil"],
      backend: ["Node.js", "Express", "PostgreSQL", "PostGIS"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img5} alt="함께엔빵 Admin Dashboard" className="w-full h-full object-cover object-top" />
    )
  },
  {
    id: "project-6",
    number: "06",
    accentColor: "#8b5cf6",
    category: "API INTEGRATION",
    shortTitle: "WARDROBE",
    title: "Wardrobe — Bulk Product API Integration Service for Cafe24",
    summary: "해외 명품 플랫폼의 상품 API를 카페24 쇼핑몰에 대량 연동하는 B2B SaaS 관리 도구입니다. 카페24의 1만 건 상품 조회·등록 제한을 해결하기 위해, API 카테고리 매핑과 배치 처리 시스템을 설계하여 12만 건 이상의 상품을 안정적으로 등록·관리할 수 있는 플랫폼을 구축했습니다.",
    role: "기획 1 · 디자인 1 · 개발 1",
    roleDetails: "UX/UI Design, Full-Stack Development",
    timeline: "3 Months",
    timelineDetails: "API 분석 (2w) • Design (5w) • Dev (5w)",
    challenge: {
      title: "카페24의 API 호출 제한과",
      subtitle: "수십만 SKU 대량 등록의 기술적 병목",
      description: "카페24 Open API는 한 번에 최대 1만 건의 상품만 조회·등록할 수 있어, 해외 명품 플랫폼에서 제공하는 12만 건 이상의 상품 데이터를 처리하는 것이 불가능했습니다. 카테고리 체계도 플랫폼마다 달라 수작업 매핑에 막대한 시간이 소요되었습니다.",
      impact: "기존에는 상품 하나를 등록하는 데 원가·판매가·할인가 입력, 이미지 업로드, 카테고리 지정까지 평균 5분이 걸렸고, 품절 상태 동기화가 실시간으로 이루어지지 않아 고객 클레임의 주요 원인이 되고 있었습니다."
    },
    solution: {
      title: "API 카테고리 자동 매핑과 배치 처리를 통한",
      subtitle: "대량 상품 등록·관리 자동화 플랫폼",
      items: [
        {
          title: "Bulk Registration Engine",
          description: "전체 122,072건의 상품 중 등록 98,630건, 미등록 23,408건, 품절 34건을 실시간 대시보드로 관리합니다. 상품 코드·브랜드·등록일·품절 상태 등 다차원 필터로 원하는 상품을 즉시 검색하고 일괄 등록·수정합니다.",
          icon: Database
        },
        {
          title: "Cross-Platform Category Mapping",
          description: "해외 명품 플랫폼의 API 카테고리 체계를 카페24 카테고리에 자동 매핑하는 시스템을 설계했습니다. 서버 카테고리 → 대분류 → 중분류 → 소분류의 4단계 매핑 규칙을 관리자가 직접 설정·관리할 수 있습니다.",
          icon: Layers
        },
        {
          title: "Price & Inventory Sync",
          description: "원가·판매가·할인가 3단 가격 체계를 API에서 자동 수신하고, 품절 상태를 실시간 동기화하여 고객 클레임을 원천 차단합니다. 등록일 기준 필터링으로 신상품 일괄 등록도 지원합니다.",
          icon: Cloud,
          details: [
            "카페24 API 1만 건 제한 우회 배치 처리",
            "12만+ SKU 실시간 가격·재고 동기화"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "React Query"],
      backend: ["Node.js", "NestJS", "MySQL", "Redis", "Cafe24 Open API"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img6} alt="Wardrobe API Dashboard" className="w-full h-full object-cover object-top" />
    )
  },
  {
    id: "project-7",
    number: "07",
    accentColor: "#14b8a6",
    category: "O2O PLATFORM",
    shortTitle: "TEMPLE OFFERING TABLE",
    title: "공양테이블 — Temple Offering O2O Admin Platform",
    summary: "전국 사찰에 공양(쌀·꽃·등·팥 등)을 온라인으로 신청하고, 사찰별 정산까지 관리하는 O2O 플랫폼 '공양테이블'의 관리자 웹입니다. 해인사, 범주사, 조계사 등 주요 사찰과 연동하여, 회원 관리·공양 요청 처리·정산 및 수익 관리·배너 운영·문의 및 신고 관리까지 플랫폼 운영 전반을 커버합니다.",
    role: "기획 1 · 디자인 1 · 개발 1",
    roleDetails: "UX/UI Design, Full-Stack Development",
    timeline: "2.5 Months",
    timelineDetails: "기획 (2w) • Design (4w) • Dev (4w)",
    challenge: {
      title: "오프라인 중심의 공양 문화와",
      subtitle: "사찰별 분산된 정산 체계",
      description: "기존 공양은 사찰을 직접 방문하거나 전화로 신청하는 방식이라 접근성이 낮았고, 특히 젊은 세대의 참여가 극히 저조했습니다. 사찰마다 계좌와 정산 주기가 달라 운영 측에서 수동으로 은행별 송금을 처리해야 했습니다.",
      impact: "2,350명 이상의 회원과 다수 사찰 간의 공양 요청·정산을 엑셀로 관리하면서, 정산 누락과 지연이 빈번하게 발생하고 있었습니다. 신고·문의 대응도 체계화되지 않아 서비스 신뢰도에 영향을 주고 있었습니다."
    },
    solution: {
      title: "사찰별 자동 정산과 실시간 운영 대시보드를 통한",
      subtitle: "디지털 공양 관리 플랫폼",
      items: [
        {
          title: "Real-time Operations Dashboard",
          description: "총 회원수 2,350명, 공양 요청 수, 총 매출, 정산 대기 금액을 기간별로 실시간 조회합니다. 공양 요청 현황(신청자·사찰·공양물 종류)과 사찰별 정산 대기 내역을 한 화면에서 동시에 모니터링합니다.",
          icon: BarChart
        },
        {
          title: "Temple-Based Auto Settlement",
          description: "해인사(국민은행), 범주사(신한은행), 조계사(우리은행) 등 사찰별 계좌 정보를 사전 등록하고, 공양 요청 완료 시 자동으로 정산 대기열에 추가됩니다. 정산 주기에 따라 일괄 송금 처리를 지원합니다.",
          icon: Calendar
        },
        {
          title: "Trust & Safety Management",
          description: "회원 관리, 배너 운영, 문의 관리, 신고 관리까지 플랫폼 신뢰도를 유지하기 위한 운영 도구를 체계적으로 구축했습니다. 공양 요청별 상세 이력을 추적하여 분쟁 발생 시 즉시 대응합니다.",
          icon: ShieldCheck,
          details: [
            "사찰별 계좌 연동 & 자동 정산",
            "회원·문의·신고 통합 관리"
          ]
        }
      ]
    },
    techStack: {
      frontend: ["React 18", "TypeScript", "Tailwind CSS", "Zustand"],
      backend: ["Node.js", "NestJS", "PostgreSQL", "Redis"],
      devops: ["AWS", "Docker", "GitHub Actions"],
      tools: ["Figma", "Slack", "Notion"]
    },
    uiComponent: (
      <img src={img7} alt="공양테이블 Admin Dashboard" className="w-full h-full object-cover object-top" />
    )
  }
];

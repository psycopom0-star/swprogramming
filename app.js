// ==========================================================================
// 유권자 공약 소개 서비스 - JavaScript Logic & Database
// ==========================================================================

// 1. Candidate & Pledges Data
const CANDIDATE_DATA = [
    // --- SEOUL ---
    {
        id: "seoul-1",
        city: "서울",
        cityFull: "서울특별시",
        name: "박민우",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "스마트 그린 서울, 청년과 기술이 숨쉬는 미래 도시",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "서울 전역 친환경 자율주행 순환 노선 도입 및 교통 사각지대 해소",
            "청년 창업 펀드 2,000억 원 조성 및 인공지능 미래 산업 핵심 단지 구축",
            "청년 및 신혼부부 대상 장기 전세 임대주택 5만 호 특별 공급"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "seoul-1-tr1",
                    title: "지하철 노선 친환경 저소음 스마트 열차 전면 교체",
                    desc: "노후화된 지하철 차량을 최첨단 스마트 열차로 교체하여 승차감을 개선하고 소음을 줄이며 안전 사고를 획기적으로 낮춥니다.",
                    period: "임기 내 (2026~2029년)",
                    effect: "노후 지하철 사고율 80% 감소 및 연간 전력 소모 15% 절감",
                    likes: 184
                },
                {
                    id: "seoul-1-tr2",
                    title: "도심 자율주행 순환 버스 노선 10개 라인 구축",
                    desc: "심야 시간대와 대중교통 소외 지역을 중심으로 친환경 자율주행 순환 버스를 무상 운행하여 서민 교통 편의를 증진합니다.",
                    period: "2027년 말까지 시범 사업 완료",
                    effect: "심야 대중교통 이용 대기 시간 평균 12분 단축",
                    likes: 245
                }
            ],
            "경제/일자리": [
                {
                    id: "seoul-1-ec1",
                    title: "청년 미래혁신 창업 펀드 2,000억 원 조성",
                    desc: "IT, AI, 로보틱스 등 첨단 미래 기술 분야의 청년 스타트업을 직접 육성하는 펀드를 조성하고 오피스 공간을 무상 임대합니다.",
                    period: "2027년 상반기 개시",
                    effect: "신규 유니콘 스타트업 10개 발굴 및 청년 일자리 5,000개 창출",
                    likes: 312
                },
                {
                    id: "seoul-1-ec2",
                    title: "전통시장 디지털 전환 및 로컬 브랜딩 마케팅 지원",
                    desc: "서울 시내 100개 전통시장에 빠른 배송 인프라를 연동하고 청년 디자이너를 매칭해 전통시장 온라인 매출 확대를 돕습니다.",
                    period: "2028년 완료",
                    effect: "전통시장 상인 평균 소득 20% 증가",
                    likes: 156
                }
            ],
            "복지/교육": [
                {
                    id: "seoul-1-we1",
                    title: "어린이 안심 24시간 돌봄 센터 자치구별 5개소 확충",
                    desc: "맞벌이 부부와 야근이 잦은 직장인을 위해 안전한 돌봄 교사를 연동하고 24시간 상시 돌봄이 가능한 거점 센터를 확대합니다.",
                    period: "2028년까지 순차 개소",
                    effect: "맞벌이 부부 육아 부담 완화 및 경력 단절 여성 복귀 유도",
                    likes: 289
                },
                {
                    id: "seoul-1-we2",
                    title: "시니어 디지털 리터러시 및 일자리 통합 교육 센터 건립",
                    desc: "키오스크, 모바일 뱅킹 등 고령층의 디지털 소외 문제를 해결하고, 디지털 매니저 등 새로운 일자리 교육을 매칭합니다.",
                    period: "2027년 완공",
                    effect: "연간 1만 명 이상의 고령층 디지털 사회 적응 및 재취업 성공",
                    likes: 198
                }
            ],
            "환경/부동산": [
                {
                    id: "seoul-1-env1",
                    title: "신혼부부 및 청년 대상 반값 장기 전세 주택 5만 호 공급",
                    desc: "서울주택도시공사(SH) 유휴 부지를 개발해 주변 시세의 50% 수준으로 최대 20년간 안정적으로 거주할 수 있는 전세 주택을 건설합니다.",
                    period: "2026년 하반기 착공",
                    effect: "내 집 마련이 어려운 신혼부부의 주거 안정 기여 및 저출산 완화",
                    likes: 420
                },
                {
                    id: "seoul-1-env2",
                    title: "생활 밀착형 선형 공원 및 가로수 숲길 2배 확충",
                    desc: "철도 유휴 부지 및 보도 공간을 활용해 도보 5분 거리 내에 자연과 쉴 수 있는 소규모 선형 녹지 공간을 촘촘히 구축합니다.",
                    period: "2029년 완공",
                    effect: "도심 미세먼지 12% 저감 및 시민 열섬 현상 완화 효과",
                    likes: 215
                }
            ]
        }
    },
    {
        id: "seoul-2",
        city: "서울",
        cityFull: "서울특별시",
        name: "김지훈",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "글로벌 넘버원 금융 중심지, 규제 개혁으로 재탄생하는 서울",
        photo: "assets/candidate_male_red.png",
        aiSummary: [
            "노후 주거지 재건축·재개발 규제 대폭 완화로 도심 고품격 주택 공급 확대",
            "여의도를 세계 탑 5 글로벌 금융 허브로 육성 및 세제 혜택 대폭 강화",
            "한강 르네상스 2.0 프로젝트를 통한 수변 문화 복합 랜드마크 조성"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "seoul-2-tr1",
                    title: "도심 주요 간선도로 지하화 및 지상 친환경 테마공원 조성",
                    desc: "교통 정체가 심한 주요 도심 도로를 지하화하여 소통을 원활하게 만들고, 남은 지상 공간을 보행 친환경 공원으로 시민에게 돌려줍니다.",
                    period: "2027년 착공 계획 승인",
                    effect: "도심 교통 지체 25% 해소 및 시민 녹지 접근성 대폭 개선",
                    likes: 310
                },
                {
                    id: "seoul-2-tr2",
                    title: "수도권 광역급행철도(GTX) 노선 중심의 초고속 연계망 보완",
                    desc: "GTX 허브역 주변에 스마트 환승 센터를 신설하고, 버스 및 따릉이 등과의 환승 체계를 1분 이내로 단축하는 초연계 시스템을 구축합니다.",
                    period: "2028년 말 구축 완료",
                    effect: "경기-서울 출퇴근 시간 30분대 실현 및 환승 대기시간 50% 절감",
                    likes: 265
                }
            ],
            "경제/일자리": [
                {
                    id: "seoul-2-ec1",
                    title: "여의도 국제 금융특구 지정을 통한 글로벌 금융 기업 유치",
                    desc: "외국계 금융기관 유치를 위해 세제 혜택을 획기적으로 강화하고, 외국인 생활 인프라 및 영어 상용 구역을 조성합니다.",
                    period: "2027년 하반기 조례 개정",
                    effect: "외국 자본 50억 달러 유치 및 양질의 청년 금융 일자리 1만 개 창출",
                    likes: 345
                },
                {
                    id: "seoul-2-ec2",
                    title: "글로벌 테크 스타트업 규제 샌드박스 서울 특별구 신설",
                    desc: "모빌리티, 바이오 등 신산업 기업들이 법적 규제 걱정 없이 마음껏 서울에서 혁신 기술을 테스트할 수 있는 제도를 서울시 단독으로 강화합니다.",
                    period: "2026년 선포",
                    effect: "신산업 분야 창업 성장 속도 2배 향상 및 글로벌 투자 유치 가속화",
                    likes: 218
                }
            ],
            "복지/교육": [
                {
                    id: "seoul-2-we1",
                    title: "어린이 영어 친환경 창의 놀이 도서관 구별 설립",
                    desc: "어린 시절부터 고액 사교육 없이 영어를 자연스럽게 익힐 수 있는 무료 하이브리드 도서관을 설치하고 놀이형 강좌를 무상 제공합니다.",
                    period: "2028년까지 완공",
                    effect: "가계 영어 사교육비 월평균 30만 원 절감 효과",
                    likes: 278
                },
                {
                    id: "seoul-2-we2",
                    title: "취약계층 맞춤형 '공정교육 마일리지' 지원",
                    desc: "저소득층 자녀들이 검증된 유명 강사의 이러닝 강의 및 학업 교재를 구매할 수 있도록 연간 100만 원 규모의 교육 포인트를 제공합니다.",
                    period: "2027년 전면 도입",
                    effect: "취약계층 교육 기회 불평등 해소 및 학업 성취도 향상",
                    likes: 185
                }
            ],
            "환경/부동산": [
                {
                    id: "seoul-2-env1",
                    title: "노후 단지 재건축 안전진단 기준 전면 폐지 수준의 완화",
                    desc: "안전에 위협을 주거나 노후화된 지 30년이 넘은 노후 아파트 단지의 재건축 사업 규제를 대폭 완화하여 신속한 양질의 주택 공급을 추진합니다.",
                    period: "2026년 조례 즉시 추진",
                    effect: "신규 주택 8만 호 공급 촉진 및 노후 주거 안정성 강화",
                    likes: 462
                },
                {
                    id: "seoul-2-env2",
                    title: "한강 르네상스 2.0 : 수변 레저 및 문화 랜드마크 고도화",
                    desc: "한강 둔치를 전 세계인들이 즐길 수 있는 워터프론트 푸드존, 수상 미디어 파사드 광장 및 복합 마리나 시설로 대대적으로 리모델링합니다.",
                    period: "2028년 완공",
                    effect: "연간 외국인 관광객 500만 명 추가 유치 및 한강 브랜드 가치 혁신",
                    likes: 295
                }
            ]
        }
    },

    // --- BUSAN ---
    {
        id: "busan-1",
        city: "부산",
        cityFull: "부산광역시",
        name: "최재성",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "해양 관광과 청년 혁신의 중심, 기회가 넘치는 해양수도 부산",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "부산항 북항 문화 레저 글로벌 해양 웰니스 허브 조성",
            "동부산-서부산 연결 고성능 직결 트램 신속 개통",
            "동남권 대학 연합 IT/소프트웨어 혁신 캠퍼스 유치"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "busan-1-tr1",
                    title: "동·서부산 연결 고속 트램(오륙도선-C-Bay-Park선) 조기 개통",
                    desc: "부산 중심가와 서부산을 신속하게 잇는 고성능 친환경 트램 라인을 도입하여 만성 정체를 빚는 출퇴근 교통을 혁신합니다.",
                    period: "2028년 상반기 개통",
                    effect: "동-서 이동 시간 40분에서 20분으로 대폭 단축",
                    likes: 167
                }
            ],
            "경제/일자리": [
                {
                    id: "busan-1-ec1",
                    title: "동남권 연합 메타버스 및 청년 IT 혁신 아카데미 개설",
                    desc: "부·울·경 지역의 주요 대학과 연계해 대기업 수준의 IT/소프트웨어 무료 부트캠프를 열고 100% 취업을 연계합니다.",
                    period: "2027년 서비스 시작",
                    effect: "연간 청년 IT 인재 2,000명 육성 및 부산 이탈 방지",
                    likes: 233
                }
            ],
            "복지/교육": [
                {
                    id: "busan-1-we1",
                    title: "공공 어린이 의료 센터 및 야간 소아과 거점 마련",
                    desc: "아이가 아플 때 언제든 찾아갈 수 있도록 야간에도 응급 진료를 받을 수 있는 공공 소아 전문의 연계 시스템을 병원에 정착시킵니다.",
                    period: "2027년 말까지 도입",
                    effect: "안심 육아 인프라 구축 및 긴급 소아 진료 만족도 90% 이상 확보",
                    likes: 274
                }
            ],
            "환경/부동산": [
                {
                    id: "busan-1-env1",
                    title: "북항 수변공원 확대 및 해양 에코 관광 벨트 조성",
                    desc: "오랫동안 닫혀있던 부산 북항 부지를 개방하여 시민들을 위한 도심 수변 에코 공원과 워터프론트 인프라로 돌려줍니다.",
                    period: "2028년 전체 완공",
                    effect: "시민 휴식 공간 확보 및 도심 미세먼지 필터링 기여",
                    likes: 195
                }
            ]
        }
    },
    {
        id: "busan-2",
        city: "부산",
        cityFull: "부산광역시",
        name: "이성민",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "가덕도 신공항의 성공과 산업 금융 허브, 활기찬 글로벌 부산",
        photo: "assets/candidate_male_red.png",
        aiSummary: [
            "가덕도 신공항 2029년 개항 가속화 및 주변 물류 복합 신도시 건설",
            "k-산업은행 부산 완전 이전을 통한 남부권 금융 경제권 구축",
            "동부권 디지털 미디어 및 하이테크 기업 비즈니스 밸리 조성"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "busan-2-tr1",
                    title: "가덕도 신공항 고속급행열차(BuTX) 신속 착공",
                    desc: "가덕도 신공항에서 동부산을 30분 만에 주파하는 초고속 수소 열차 BuTX 개발 및 착공을 앞당겨 접근성을 극대화합니다.",
                    period: "2027년 하반기 착공",
                    effect: "도심 주요 거점에서 공항까지의 통행시간 평균 60% 단축",
                    likes: 290
                }
            ],
            "경제/일자리": [
                {
                    id: "busan-2-ec1",
                    title: "산업은행 등 핵심 국책은행 부산 이전 및 금융특구 활성화",
                    desc: "해양 및 선박 금융을 전담할 금융기관 유치를 가속화하여 부산을 홍콩, 싱가포르를 잇는 아시아 금융 허브로 성장시킵니다.",
                    period: "2027년 이전 완료 조속 추진",
                    effect: "지방 세수 1,200억 원 증대 및 양질의 청년 금융 일자리 대거 유입",
                    likes: 315
                }
            ],
            "복지/교육": [
                {
                    id: "busan-2-we1",
                    title: "글로벌 명문 외국교육기관 분교 적극 유치",
                    desc: "외국계 임직원과 지역 주민 자녀들이 양질의 국제 표준 교육을 받을 수 있도록 명문 글로벌 학교 분교를 동부산 지역에 유치합니다.",
                    period: "2028년 개교 유치",
                    effect: "부산 교육 수준 향상 및 해외 거주 우수 인재 영입 조건 마련",
                    likes: 182
                }
            ],
            "환경/부동산": [
                {
                    id: "busan-2-env1",
                    title: "서부산 노후 공업 단지 스마트 그린 미래 복합 지구 리모델링",
                    desc: "사상, 신평·장림 등 노후 공단 유휴지를 신소재, 친환경 바이오 산업 단지로 전면 대개조하여 환경 오염을 줄이고 일자리를 모읍니다.",
                    period: "2028년 착공",
                    effect: "공단 미세먼지 배출 30% 감축 및 하이테크 기업 입주 촉진",
                    likes: 210
                }
            ]
        }
    },

    // --- INCHEON ---
    {
        id: "incheon-1",
        city: "인천",
        cityFull: "인천광역시",
        name: "강영호",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "그린 항만과 골목이 살아나는 도시, 사람이 행복한 인천",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "인천 내항의 성공적인 역사문화 친환경 수변공간 재생",
            "인천대로 지하화 및 단절된 동-서 생활권 완전 연결",
            "지역 순환 화폐 '인천e음' 혜택 2배 강화 및 소상공인 판로 개척"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "incheon-1-tr1",
                    title: "경인전철(인천역-부평역) 전 구간 지하화 및 지상 녹지 공원화",
                    desc: "인천을 남북으로 단절하고 소음을 유발했던 오래된 철도를 지하로 매립하고, 지상에는 대규모 센트럴 파크와 숲길을 조성합니다.",
                    period: "임기 내 국토부 협력 추진",
                    effect: "생활권 복원, 소음 문제 100% 해결, 4.2km 보행 공원 조성",
                    likes: 288
                }
            ],
            "경제/일자리": [
                {
                    id: "incheon-1-ec1",
                    title: "인천 로컬 상권 '골목길 살리기' 르네상스 기금 지원",
                    desc: "소상공인들이 대형 쇼핑몰과 경쟁할 수 있도록 동네 개성 넘치는 골목 상권에 맞춤 리디자인 디자인 마케팅 및 연 0%대 대출을 시행합니다.",
                    period: "2027년 본격 도입",
                    effect: "골목 자영업자 폐업률 40% 감소 및 연간 유입 인구 증가",
                    likes: 194
                }
            ],
            "복지/교육": [
                {
                    id: "incheon-1-we1",
                    title: "인천형 초등 방과 후 '마을 교육 공동체' 전면 도입",
                    desc: "학교뿐 아니라 자치구 주민 참여 센터 등 안전한 커뮤니티 공간을 연결하여 학부모가 안심할 수 있는 전방위 돌봄을 무료 제공합니다.",
                    period: "2027년까지 100개소 시범",
                    effect: "사교육 돌봄 대체 비용 감소 및 여성 경력 복귀 보조",
                    likes: 220
                }
            ],
            "환경/부동산": [
                {
                    id: "incheon-1-env1",
                    title: "영흥도 자원순환 복합 생태 공원 대전환",
                    desc: "인구 밀집에 따른 쓰레기 매립지 우려를 불식하기 위해 과학적인 환경 감시 체계를 도입하고 해당 부지를 생태 숲 공원시설로 리뉴얼합니다.",
                    period: "2028년 완료",
                    effect: "친환경 도시 이미지 제고 및 미세먼지 환경 기준 만족",
                    likes: 174
                }
            ]
        }
    },
    {
        id: "incheon-2",
        city: "인천",
        cityFull: "인천광역시",
        name: "임유진",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "송도·청라·영종을 세계 수준의 초일류 글로벌 바이오 실리콘밸리로",
        photo: "assets/candidate_female_red.png",
        aiSummary: [
            "송도국제도시 K-바이오 랩허브 조속 완공 및 글로벌 제약사 투자 증대",
            "인천발 KTX 및 GTX-B/D 노선 고속 철도망 조기 동시 구축",
            "영종 복합 리조트 연계 영종-신도 연륙교 무상 통행화 촉진"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "incheon-2-tr1",
                    title: "GTX-B 노선 인천 전역 고속 철도망 2030년 이전 적기 개통",
                    desc: "송도에서 여의도, 서울역을 지나 마석까지 가는 GTX-B 노선 구축 상황을 적극 지원하여 서울 출퇴근을 20분대로 대폭 개선합니다.",
                    period: "국토부 협조 하에 속도 극대화",
                    effect: "서울 출퇴근 광역 교통 불편 75% 완화",
                    likes: 312
                }
            ],
            "경제/일자리": [
                {
                    id: "incheon-2-ec1",
                    title: "K-바이오 바이오테크 클러스터 첨단 기업 유치 확대",
                    desc: "송도국제도시에 세계 1위 바이오 의약품 위탁 개발 생산 능력을 강화하고 국내외 스타트업 200개사를 유치하는 생태계를 확장합니다.",
                    period: "2028년까지 인프라 조성",
                    effect: "연매출 10조 원 규모의 신성장 산업 육성 및 일자리 2만 개 유입",
                    likes: 334
                }
            ],
            "복지/교육": [
                {
                    id: "incheon-2-we1",
                    title: "글로벌 바이오 특화 영재 학교 및 아카데미 건립",
                    desc: "인천의 주력 성장 동력인 바이오 분야의 차세대 리더들을 육성하기 위해 이공계 청소년들을 위한 세계 수준의 공립 과학 고등학교를 신설합니다.",
                    period: "2029년 개교 추진",
                    effect: "지역 인재 우선 진학권 부여 및 지역 인재 유치 메리트 부여",
                    likes: 215
                }
            ],
            "환경/부동산": [
                {
                    id: "incheon-2-env1",
                    title: "송도·청라 등 해안 매립지 주변 수변 레저 신도시 인프라 강화",
                    desc: "인천 해안선을 따라 오토캠핑장, 마리나 시설, 시민 보행 녹지 벨트를 유기적으로 연결하는 종합 웰니스 친수 계획을 가동합니다.",
                    period: "2028년 완공",
                    effect: "도시 매력도 증진 및 해양 친수 레저 관광 수요 150만 유입",
                    likes: 260
                }
            ]
        }
    },

    // --- DAEGU ---
    {
        id: "daegu-1",
        city: "대구",
        cityFull: "대구광역시",
        name: "한진우",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "미래 산업과 청년이 다시 모이는 활기찬 젊은 대구",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "노후화된 대구 구도심을 청년 복합 문화 테크 특구로 부활",
            "대구 3호선 연계 친환경 친수 수성못 생태 테마 관광 활성화",
            "공공 종합 병원 확충 및 지방 취약 아동 의료비 100% 지원"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "daegu-1-tr1",
                    title: "대구 지하철 순환 노선 완성 조기 추진",
                    desc: "도심 전역을 순환하여 사각지대를 완전히 없애는 지하철 4호선 및 순환망 구축을 우선 과제로 설정하여 대중교통 혁신을 이룹니다.",
                    period: "2028년 노선 승인 완료",
                    effect: "지하철 대기시간 단축 및 외곽 거점 출퇴근 편익 30% 증진",
                    likes: 189
                }
            ],
            "경제/일자리": [
                {
                    id: "daegu-1-ec1",
                    title: "구도심 공장부지 메타버스/소프트웨어 혁신타워 조성",
                    desc: "대구 서대구 산단 주변 유휴지에 게임, 소프트웨어, 웹툰 크리에이터 전용 창작 공유 오피스를 구축하고 지원금을 확대합니다.",
                    period: "2027년 완공",
                    effect: "청년 창작 일자리 3,000개 공급 및 외부 유출 제동",
                    likes: 245
                }
            ],
            "복지/교육": [
                {
                    id: "daegu-1-we1",
                    title: "대구 시립 공공 어린이 병원 설립 및 치료 지원",
                    desc: "대구 내 고령층 및 소외 계층 자녀들이 소아 전문의 치료를 차별 없이 받을 수 있는 공공 복합 병원을 도심 내 건립합니다.",
                    period: "2028년 개설",
                    effect: "영유아 집중 치료실 부족 해결 및 안심 육아 복지권 보장",
                    likes: 280
                }
            ],
            "환경/부동산": [
                {
                    id: "daegu-1-env1",
                    title: "금호강 물줄기 에코 그린 공원 벨트 대조성",
                    desc: "금호강 하천 수질 개선 사업을 우선 가동하고 친환경 보행 자전거 도로와 휴식용 에코 그라운드를 넓게 확보합니다.",
                    period: "2028년 가시화",
                    effect: "하천 주변 악취 80% 저감 및 시민 생태 공원 이용자 200만 명 기대",
                    likes: 168
                }
            ]
        }
    },
    {
        id: "daegu-2",
        city: "대구",
        cityFull: "대구광역시",
        name: "서동현",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "강력한 경제 대구, 통합 신공항과 미래 로봇 핵심 거점 도시",
        photo: "assets/candidate_male_red.png",
        aiSummary: [
            "대구·경북 통합 신공항 성공적 적기 완공 및 첨단 배후 물류 기지 조성",
            "미래 첨단 로봇 및 자율주행 모빌리티 글로벌 대기업 유치 대대적 실행",
            "대구 전역 규제 완화를 통한 도시 정비 활성화 및 랜드마크 스카이라인 구축"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "daegu-2-tr1",
                    title: "대구-경북 고속철도 신공항 노선 연계 조기 완성",
                    desc: "통합 신공항의 시너지 효과를 내기 위해 대구 중심과 신공항을 논스톱으로 연결하는 초고속 연계 철도 사업의 설계를 앞당깁니다.",
                    period: "2027년 착수",
                    effect: "대구 도심에서 신공항까지의 이동 시간 25분 단축",
                    likes: 297
                }
            ],
            "경제/일자리": [
                {
                    id: "daegu-2-ec1",
                    title: "미래형 AI 로봇 산단 육성 및 대기업 연구소 3개 유치",
                    desc: "대구의 신공업 특화 구역을 AI 로봇, 서비스 로봇 테스트베드로 선포하고 관련 핵심 대기업 R&D 센터를 조속히 끌어옵니다.",
                    period: "2027년 투자 조인식 조속 성사",
                    effect: "5,000억 원 규모 대구 유입 촉발 및 로봇 부품 제조업 부활",
                    likes: 318
                }
            ],
            "복지/교육": [
                {
                    id: "daegu-2-we1",
                    title: "AI 및 스마트 인프라 특화 과학 교육 캠퍼스 지원",
                    desc: "모든 학생이 균등하게 첨단 AI 인프라를 배울 수 있도록 교육 기자재를 전격 교체하고 디지털 스쿨 공간을 구축합니다.",
                    period: "2028년 완료",
                    effect: "공교육을 통한 디지털 맞춤 능력 업그레이드 체감",
                    likes: 199
                }
            ],
            "환경/부동산": [
                {
                    id: "daegu-2-env1",
                    title: "노후 주거 지구 종상향 규제 혁신을 통한 쾌적 도심 정비",
                    desc: "주거 층고 제한과 노후 단독주택 정비 규제를 개정해 쾌적한 고층 주상복합과 주민 전용 지상 주차 인프라를 활성화합니다.",
                    period: "2026년 하반기 조례 즉시 변경",
                    effect: "도심 단독 밀집지 정비 촉진 및 주차난 해결 50%",
                    likes: 284
                }
            ]
        }
    },

    // --- GWANGJU ---
    {
        id: "gwangju-1",
        city: "광주",
        cityFull: "광주광역시",
        name: "송민규",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "문화 아시아의 허브, AI와 친환경 모빌리티의 미래를 여는 광주",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "광주 AI 융합 집적 단지 2단계 사업 추진 및 연구 인프라 조기 확충",
            "광주 도시철도 2호선 차질 없는 개통 및 친환경 연계 노선 정착",
            "아시아 문화 예술 아카데미 육성 및 청년 문화 예술인 복지 수당 지급"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "gwangju-1-tr1",
                    title: "광주 2호선 전 노선 조속 완전 개통 및 버스 노선 대개편",
                    desc: "공사 중인 도시철도 2호선을 차질 없이 조기에 완공하고, 기존 시내버스망을 2호선 정거장 위주로 환승 편의성을 전면 개편합니다.",
                    period: "2027년 하반기 순차 완공",
                    effect: "지하철 수송 분담률 2.5배 확대 및 버스 중복 구간 제거에 따른 시 예산 절감",
                    likes: 265
                }
            ],
            "경제/일자리": [
                {
                    id: "gwangju-1-ec1",
                    title: "AI 및 데이터 테크 청년 취업 멘토링 클러스터 가동",
                    desc: "세계적인 수준의 AI 연구 기반을 대기업 및 대학생들과 긴밀히 매칭하여 1대1 도제식 취업 사관학교를 설립 운영합니다.",
                    period: "2027년 상반기 도입",
                    effect: "연간 800명 이상의 지역 맞춤형 AI 핵심 인력 배출 및 대기업 특채 매칭",
                    likes: 218
                }
            ],
            "복지/교육": [
                {
                    id: "gwangju-1-we1",
                    title: "청년 문화 예술인 창작 전용 안심 주택 및 기본금 제공",
                    desc: "수입이 불규칙한 초기 창작 청년 예술인들이 주거 불안정 없이 일할 수 있는 주택과 분기별 소액의 창작 복지 카드를 지급합니다.",
                    period: "2027년 하반기 도입",
                    effect: "광주 문화 생태계 복원 및 예술인 이탈율 60% 차단",
                    likes: 242
                }
            ],
            "환경/부동산": [
                {
                    id: "gwangju-1-env1",
                    title: "광주천 친환경 친수 공간 및 물 순환 도심 생태 숲 조성",
                    desc: "콘크리트 둔치를 걷어내고 자연 형상으로 가로수 수초와 새들이 날아들 수 있는 안심 보행길로 재건합니다.",
                    period: "2028년 완공",
                    effect: "도심 온도 저하 효과(평균 1.2도) 및 미세먼지 방벽 역할",
                    likes: 169
                }
            ]
        }
    },
    {
        id: "gwangju-2",
        city: "광주",
        cityFull: "광주광역시",
        name: "윤상혁",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "경제 혁신 광주, 복합쇼핑몰 조속 건립과 첨단 자동차 벨트 구축",
        photo: "assets/candidate_male_red.png",
        aiSummary: [
            "광주 복합쇼핑몰 조기 준공 및 남부권 대표 관광 랜드마크화 추진",
            "친환경 미래차 국가 산단 고도화 및 글로벌 완성차 생산기지 투자 유치",
            "광주 군 공항 이전 가속화 및 종전 부지를 글로벌 스마트 신도시로 개발"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "gwangju-2-tr1",
                    title: "도심 핵심 지역 교통 체증 완화를 위한 입체교차로 및 터널 신설",
                    desc: "출퇴근길 정체가 상습적인 주요 사거리를 입체화하거나 배후 순환 도로를 연결하여 물류 및 정체 손실을 해소합니다.",
                    period: "2028년 착공",
                    effect: "러시아워 시내 속도 시속 15km 향상",
                    likes: 245
                }
            ],
            "경제/일자리": [
                {
                    id: "gwangju-2-ec1",
                    title: "글로벌 복합 쇼핑 테마 파크 유치 가속화 및 로컬 상생",
                    desc: "호남권에 부재했던 최고급 테마형 복합쇼핑몰 건립 절차를 신속히 완료하여 관광객을 모으고 현지인 대규모 채용을 진행합니다.",
                    period: "2027년 조기 완성 추진",
                    effect: "신규 직접 고용 4,000명 및 주변 지역 상가 매출 동반 유입 시너지",
                    likes: 356
                }
            ],
            "복지/교육": [
                {
                    id: "gwangju-2-we1",
                    title: "초일류 스마트 시뮬레이션 어린이 직업 체험 테마 파크 건립",
                    desc: "아이들이 미래 첨단 우주, 자율차, 항공 등의 진로를 재미있게 체험할 수 있도록 공공 멀티 에듀 시설을 유치합니다.",
                    period: "2028년 완공",
                    effect: "가족 단위 복합 교육 여가 시설 확보 및 창의 교육 진흥",
                    likes: 260
                }
            ],
            "환경/부동산": [
                {
                    id: "gwangju-2-env1",
                    title: "광주 군 공항 이전 특별법 기반 이전지 조속 확정 및 개발",
                    desc: "광주의 가장 오랜 숙원이었던 군 공항 이전을 타결짓고 기존 비행장 부지를 혁신 디자인 미래 복합 시티로 개발하는 첫 단추를 뀁니다.",
                    period: "2027년까지 국방부 협의 타결",
                    effect: "광주 서구 인근 소음 피해 4만 세대 해결 및 대규모 미래 상업지구 부지 확보",
                    likes: 312
                }
            ]
        }
    },

    // --- DAEJEON ---
    {
        id: "daejeon-1",
        city: "대전",
        cityFull: "대전광역시",
        name: "신동엽",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "과학수도 2.0, 시민 중심의 의료와 친환경 대중교통 천국 대전",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "대전시 공공 의료원 설립 신속 완료 및 취약계층 돌봄 인프라 정착",
            "대전 도시철도 2호선 수소 트램 노선 조기 개통 및 지선 교통 연계",
            "대덕 연구 단지 기반 과학 연계 기술형 사회 벤처 기업 창업 적극 지원"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "daejeon-1-tr1",
                    title: "대전 2호선 수소 트램의 완벽하고 안전한 전 구간 준공",
                    desc: "세계 최초로 도심 순환선으로 운행되는 친환경 무가선 수소 트램 대전 2호선 공사를 투명하고 안전하게 조기 마무리합니다.",
                    period: "2028년 완공 목표",
                    effect: "대전 순환 교통 편의성 2배 증가 및 관광 유입 효과 창출",
                    likes: 277
                }
            ],
            "경제/일자리": [
                {
                    id: "daejeon-1-ec1",
                    title: "과학기술 혁신 소셜 벤처 지원센터 설립",
                    desc: "연구소의 우수 특허가 시민들의 안전, 생활 복지 문제를 해결하는 제품으로 출시될 수 있도록 연구개발(R&D) 바우처를 제공합니다.",
                    period: "2027년 상반기 도입",
                    effect: "연 100개 사회 혁신 벤처 육성 및 청년 일자리 유치",
                    likes: 213
                }
            ],
            "복지/교육": [
                {
                    id: "daejeon-1-we1",
                    title: "시립 대전공공의료원 착공 및 공공 보건 의료망 완성",
                    desc: "의료 혜택 사각지대에 있는 취약 계층의 치료를 국가가 보장하기 위해 최첨단 공공 종합 의료시설 건립을 확정 짓습니다.",
                    period: "2027년 착공",
                    effect: "대전 시민 의료 편차 극복 및 동부권 보건 인프라 불균형 완화",
                    likes: 285
                }
            ],
            "환경/부동산": [
                {
                    id: "daejeon-1-env1",
                    title: "3대 하천(갑천·유등천·대전천) 도심 생태 문화 숲 복원",
                    desc: "도심을 관통하는 하천에 자연 필터 인프라를 강화하여 쾌적한 쉼터를 만들고 꽃나무 둘레길 30km를 확보합니다.",
                    period: "2028년 완공",
                    effect: "시민 열섬 현상 경감 및 가족형 수변 놀이터 조성",
                    likes: 198
                }
            ]
        }
    },
    {
        id: "daejeon-2",
        city: "대전",
        cityFull: "대전광역시",
        name: "이지영",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "글로벌 나노·바이오 산업 벨트, 혁신 경제 도시 대전",
        photo: "assets/candidate_female_red.png",
        aiSummary: [
            "대전 안산 국방 특화 산단 및 바이오헬스 특화 산업 단지 본격 개시",
            "대덕대로 지하 고속화도로 신설로 상습 정체 터널 및 교량 교통량 분산",
            "벤처 캐피탈(VC) 기금 대량 유치로 연구 단지 스타트업 상장률 3배 향상"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "daejeon-2-tr1",
                    title: "대덕대로 지하 터널식 고속화 도로 신설",
                    desc: "둔산동 중심가와 유성구를 잇는 핵심 도로 하부에 터널 고속 도로를 신설하여 통행 차량 분산을 유도합니다.",
                    period: "2027년 기본 설계 통과 추진",
                    effect: "대전 중심가 출퇴근 정체 시간 20분 이상 획기적 축소",
                    likes: 254
                }
            ],
            "경제/일자리": [
                {
                    id: "daejeon-2-ec1",
                    title: "나노 반도체 및 방위 산업 종합 클러스터 성공 가동",
                    desc: "국가 신성장 산업 단지를 조속히 완공하여 글로벌 반도체 장비 메이커 및 유수의 방산 기업 지사를 유치합니다.",
                    period: "2028년 완료",
                    effect: "대전 미래 생산 유발 가치 2조 원 육성 및 기술 엔지니어 일자리 1만 개 유치",
                    likes: 312
                }
            ],
            "복지/교육": [
                {
                    id: "daejeon-2-we1",
                    title: "글로벌 연구 인재 특화 자녀 어린이 영어 교육 센터 확대",
                    desc: "대덕연구단지 등에 근무하는 국내외 박사급 인력과 일반 대전 거주 자녀들을 위해 다문화 글로벌 어린이 교육시설을 세웁니다.",
                    period: "2028년 완공",
                    effect: "해외 우수 과학자 대전 정착 만족도 향상 및 영어 사교육 대체 효과",
                    likes: 198
                }
            ],
            "환경/부동산": [
                {
                    id: "daejeon-2-env1",
                    title: "대전 구도심 역세권 고밀도 초고층 콤팩트시티 개발",
                    desc: "대전역 인근에 상업, 주거, 교통, 연구 시설이 유기적으로 집적된 초고층 복합 타워와 복합 문화 거점을 신설하여 역세권을 부활시킵니다.",
                    period: "2027년 상반기 기획 통과",
                    effect: "구도심 공동화 현상 완벽 방어 및 대전 랜드마크 조성",
                    likes: 279
                }
            ]
        }
    },

    // --- ULSAN ---
    {
        id: "ulsan-1",
        city: "울산",
        cityFull: "울산광역시",
        name: "김영철",
        number: 1,
        party: "더불어민주당",
        partyClass: "party-1",
        partyBadge: "blue",
        slogan: "청정 수소와 해상 풍력의 미래 친환경 에너지 메카 울산",
        photo: "assets/candidate_male_blue.png",
        aiSummary: [
            "울산 앞바다 부유식 해상풍력 단지 개발 지원 및 친환경 수소 공급 확대",
            "울산 도시철도(트램) 1호선 적기 착공 및 시내버스 스마트 배차 개선",
            "공공 종합 대학 유치 촉진 및 지역 청년 맞춤형 고용 의무 비율 확대"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "ulsan-1-tr1",
                    title: "울산 트램 1호선 적기 완성 및 지능형 버스 환승망 고도화",
                    desc: "도시철도가 없는 유일한 광역시 울산에 친환경 트램 1호선을 조속히 안착시키고 소외 구간 연결 버스를 늘립니다.",
                    period: "2028년 개통 추진",
                    effect: "도심 전역 이동 접근성 30% 증가 및 시민 교통 편익 향상",
                    likes: 215
                }
            ],
            "경제/일자리": [
                {
                    id: "ulsan-1-ec1",
                    title: "세계 최대 부유식 해상풍력 특화 단지 및 수소 밸리 육성",
                    desc: "해상 풍력 발전으로 얻은 청정 전력을 활용해 그린 수소 생산 인프라를 다지고 친환경 에너지 관련 신생 벤처를 유입시킵니다.",
                    period: "2028년 시범 발전 개시",
                    effect: "석유화학 노후 도시에서 친환경 청정에너지 수도로의 체질 개선",
                    likes: 238
                }
            ],
            "복지/교육": [
                {
                    id: "ulsan-1-we1",
                    title: "울산 종합 대학 캠퍼스 신설 및 대기업 매칭 인재 양성",
                    desc: "울산 청년들의 대학 진학에 따른 타지 이탈 문제를 해결하기 위해 공공 종합 국립대학이나 대기업 연계 캠퍼스를 조속 신설합니다.",
                    period: "2029년 개관 추진",
                    effect: "고등 교육 기회 확충 및 우수 청년층 울산 잔류 성공",
                    likes: 254
                }
            ],
            "환경/부동산": [
                {
                    id: "ulsan-1-env1",
                    title: "태화강 국가정원 수변 복합 생태 레저 지구 연계 확장",
                    desc: "태화강 주변의 생태 녹지를 추가로 정비하여 시민들을 위한 도심 가든 스페이스와 안전 친수 도보길을 확장합니다.",
                    period: "2027년 완료",
                    effect: "태화강 방문객 300만 유치 및 자연 친화 삶 만족도 95% 달성",
                    likes: 188
                }
            ]
        }
    },
    {
        id: "ulsan-2",
        city: "울산",
        cityFull: "울산광역시",
        name: "박태환",
        number: 2,
        party: "국민의힘",
        partyClass: "party-2",
        partyBadge: "red",
        slogan: "부활하는 산업 수도 울산, 기업 규제 철폐와 하이테크 제조",
        photo: "assets/candidate_male_red.png",
        aiSummary: [
            "자동차·조선 등 주력 제조 대기업의 AI·친환경 공정 전환 보조금 대폭 확대",
            "그린벨트 등 토지 이용 규제 개정으로 신사업 공장 용지 적기 개발 공급",
            "울산 도심 융합 특구 조속 조성으로 청년 복합 문화 테크 주거 공간 공급"
        ],
        pledges: {
            "교통/철도": [
                {
                    id: "ulsan-2-tr1",
                    title: "울산 태화강역 중심 광역전철 교통 허브 구축 완성",
                    desc: "태화강역을 중심으로 동해선 복선전철 연계성을 강화하고 시외 및 시내 고속 연계 버스 복합 환승역으로 위상을 강화합니다.",
                    period: "2027년 말 가동",
                    effect: "부산·울산·경북 인근 메가시티 통근 편리성 대폭 확대",
                    likes: 278
                }
            ],
            "경제/일자리": [
                {
                    id: "ulsan-2-ec1",
                    title: "자동차·조선 제조업의 친환경 하이테크 스마트 팩토리 대전환",
                    desc: "대기업 제조 라인에 AI 자율 제어, 로봇 공정을 도입해 생산성을 올리고 유해 환경 요소를 원천 차단하는 비용을 전격 매칭 보조합니다.",
                    period: "2027년 가동",
                    effect: "공장 생산 효율 25% 업그레이드 및 제조업 근로 안전 재해율 70% 감소",
                    likes: 312
                }
            ],
            "복지/교육": [
                {
                    id: "ulsan-2-we1",
                    title: "울산 시립 산후 조리원 및 임산부 종합 바우처 대폭 인상",
                    desc: "아이를 낳는 가정이 체감할 수 있도록 고품질 산후 조리를 저렴하게 이용하는 시설을 구별 1개씩 추가하고 육아 기금을 추가합니다.",
                    period: "2028년 도입 완료",
                    effect: "울산 출생아 수 반등 모멘텀 형성 및 가계 출산 부담 최소화",
                    likes: 289
                }
            ],
            "환경/부동산": [
                {
                    id: "ulsan-2-env1",
                    title: "도심 유휴 그린벨트 해제를 통한 주거 및 정밀화학 첨단 산단 조성",
                    desc: "실효성이 떨어지는 외곽 그린벨트를 해제하여 첨단 배터리 및 정밀 신소재 기업들을 위한 공장 터를 값싸게 분양합니다.",
                    period: "2027년 부지 확정 조치",
                    effect: "1조 5,000억 원 기업 투자 유치 성공 및 일자리 7,000개 유입 효과",
                    likes: 290
                }
            ]
        }
    }
];

// Available Metropolitan Cities (and Seoul)
const CITIES = [
    { key: "all", name: "전체" },
    { key: "seoul", name: "서울" },
    { key: "busan", name: "부산" },
    { key: "incheon", name: "인천" },
    { key: "daegu", name: "대구" },
    { key: "gwangju", name: "광주" },
    { key: "daejeon", name: "대전" },
    { key: "ulsan", name: "울산" }
];

// 2. Application State Variables
let state = {
    selectedCity: "seoul", // Default to Seoul
    searchQuery: "",
    likes: {}, // Stored liked pledge IDs: { "pledge-id": true }
    activeModalCandidate: null,
    activeModalCategory: "교통/철도"
};

// 3. DOM Elements
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const citySearchInput = document.getElementById("city-search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const searchSuggestions = document.getElementById("search-suggestions");
const quickPillsContainer = document.getElementById("quick-pills");
const currentCityTitle = document.getElementById("current-city-title");
const candidateCountLabel = document.getElementById("candidate-count");
const candidatesContainer = document.getElementById("candidates-container");

// Modal Elements
const pledgeModal = document.getElementById("pledge-modal");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalCandidateProfile = document.getElementById("modal-candidate-profile");
const modalAiSummary = document.getElementById("modal-ai-summary");
const modalCategoryTabs = document.getElementById("modal-category-tabs");
const modalPledgesList = document.getElementById("modal-pledges-list");


// 4. Initialize Function
function init() {
    // A. Theme Initialization
    const savedTheme = localStorage.getItem("app-theme") || "light-theme";
    document.body.className = savedTheme;
    updateThemeIcon(savedTheme);

    // B. Likes Initialization
    const savedLikes = localStorage.getItem("voter-pledge-likes");
    if (savedLikes) {
        state.likes = JSON.parse(savedLikes);
    }

    // C. Event Listeners Setup
    themeToggleBtn.addEventListener("click", toggleTheme);
    citySearchInput.addEventListener("input", handleSearchInput);
    citySearchInput.addEventListener("focus", handleSearchFocus);
    clearSearchBtn.addEventListener("click", clearSearch);
    
    // Close modal events
    modalCloseBtn.addEventListener("click", closeModal);
    pledgeModal.addEventListener("click", (e) => {
        if (e.target === pledgeModal) closeModal();
    });

    // Keyboard accessibility for suggestion list & search input
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
            hideSuggestions();
        }
    });

    // D. Render City Tabs (Pills)
    renderQuickPills();

    // E. Render Initial Candidates
    updateCandidatesView();
}

// 5. Theme Operations
function toggleTheme() {
    const isDark = document.body.classList.contains("dark-theme");
    const nextTheme = isDark ? "light-theme" : "dark-theme";
    document.body.className = nextTheme;
    localStorage.setItem("app-theme", nextTheme);
    updateThemeIcon(nextTheme);
}

function updateThemeIcon(theme) {
    const icon = themeToggleBtn.querySelector("i");
    if (theme === "dark-theme") {
        icon.className = "fa-solid fa-sun";
    } else {
        icon.className = "fa-solid fa-moon";
    }
}

// 6. Search Autocomplete & Filter Logics
function handleSearchInput(e) {
    const query = e.target.value.trim();
    state.searchQuery = query;

    if (query.length > 0) {
        clearSearchBtn.style.display = "flex";
        showSuggestions(query);
    } else {
        clearSearchBtn.style.display = "none";
        hideSuggestions();
    }

    updateCandidatesView();
}

function handleSearchFocus() {
    if (state.searchQuery.length > 0) {
        showSuggestions(state.searchQuery);
    }
}

function clearSearch() {
    citySearchInput.value = "";
    state.searchQuery = "";
    clearSearchBtn.style.display = "none";
    hideSuggestions();
    updateCandidatesView();
    citySearchInput.focus();
}

function showSuggestions(query) {
    // Filter cities matching search query
    const filteredCities = CITIES.filter(city => 
        city.name.includes(query) && city.key !== "all"
    );

    if (filteredCities.length === 0) {
        hideSuggestions();
        return;
    }

    searchSuggestions.innerHTML = "";
    filteredCities.forEach(city => {
        const item = document.createElement("div");
        item.className = "suggestion-item";
        item.innerHTML = `<i class="fa-solid fa-location-dot"></i> <span>${city.name}광역시</span>`;
        item.addEventListener("click", () => {
            selectCity(city.key);
            citySearchInput.value = `${city.name}광역시`;
            state.searchQuery = `${city.name}광역시`;
            hideSuggestions();
        });
        searchSuggestions.appendChild(item);
    });

    searchSuggestions.style.display = "block";
}

function hideSuggestions() {
    searchSuggestions.style.display = "none";
}

function handleOutsideClick(e) {
    const searchContainer = document.querySelector(".search-box-container");
    if (!searchContainer.contains(e.target)) {
        hideSuggestions();
    }
}

// 7. Quick Selection Pills (City Tabs)
function renderQuickPills() {
    quickPillsContainer.innerHTML = "";
    CITIES.forEach(city => {
        const pill = document.createElement("button");
        pill.className = `pill ${state.selectedCity === city.key ? 'active' : ''}`;
        pill.innerText = city.name + (city.key !== "all" && city.key !== "seoul" ? "광역시" : city.key === "seoul" ? "특별/광역시" : "");
        if (city.key === "all") pill.innerText = "전체 광역시";
        if (city.key === "seoul") pill.innerText = "서울/수도권";

        pill.addEventListener("click", () => {
            selectCity(city.key);
            // Sync search input
            if (city.key === "all") {
                citySearchInput.value = "";
                state.searchQuery = "";
                clearSearchBtn.style.display = "none";
            } else {
                const fullName = city.name + (city.name === "서울" ? "특별시" : "광역시");
                citySearchInput.value = fullName;
                state.searchQuery = fullName;
                clearSearchBtn.style.display = "flex";
            }
        });
        quickPillsContainer.appendChild(pill);
    });
}

function selectCity(cityKey) {
    state.selectedCity = cityKey;
    
    // Update active state in UI pills
    const pills = quickPillsContainer.querySelectorAll(".pill");
    CITIES.forEach((city, index) => {
        if (city.key === cityKey) {
            pills[index].classList.add("active");
        } else {
            pills[index].classList.remove("active");
        }
    });

    updateCandidatesView();
}

// 8. Candidates List Render
function updateCandidatesView() {
    let filteredCandidates = CANDIDATE_DATA;

    // Filter by Pill Choice (unless "all")
    if (state.selectedCity !== "all") {
        const targetCityName = CITIES.find(c => c.key === state.selectedCity).name;
        filteredCandidates = filteredCandidates.filter(cand => cand.city === targetCityName);
    }

    // Filter further by Search Query if present
    if (state.searchQuery.trim().length > 0) {
        const query = state.searchQuery.trim().toLowerCase();
        filteredCandidates = filteredCandidates.filter(cand => 
            cand.city.toLowerCase().includes(query) || 
            cand.cityFull.toLowerCase().includes(query) ||
            cand.name.toLowerCase().includes(query) ||
            cand.party.toLowerCase().includes(query)
        );
    }

    // Update Headings
    let activeCityText = "전체 광역시 후보";
    if (state.selectedCity !== "all") {
        const activeCity = CITIES.find(c => c.key === state.selectedCity);
        activeCityText = `${activeCity.name}${activeCity.name === "서울" ? "특별시" : "광역시"} 후보자`;
    }
    
    currentCityTitle.innerText = activeCityText;
    candidateCountLabel.innerText = `${filteredCandidates.length}명의 후보`;

    // Render Cards
    candidatesContainer.innerHTML = "";
    if (filteredCandidates.length === 0) {
        candidatesContainer.innerHTML = `
            <div class="no-results">
                <i class="fa-solid fa-circle-exclamation no-results-icon"></i>
                <p>검색 조건에 부합하는 시장 후보가 없습니다.</p>
                <p class="sub-desc">올바른 도시명(예: 서울, 부산, 광주)이나 후보 이름을 입력해 주세요.</p>
            </div>
        `;
        return;
    }

    filteredCandidates.forEach(cand => {
        // Collect top 3 preview items
        let previewHtml = "";
        let count = 0;
        
        // Loop categories and grab up to 3 pledges to preview
        outerLoop:
        for (const cat in cand.pledges) {
            for (const pledge of cand.pledges[cat]) {
                if (count >= 3) break outerLoop;
                previewHtml += `
                    <li class="preview-item">
                        <i class="fa-solid fa-circle-check"></i>
                        <span>${pledge.title}</span>
                    </li>
                `;
                count++;
            }
        }

        const card = document.createElement("div");
        card.className = `candidate-card ${cand.partyClass}`;
        card.innerHTML = `
            <div class="candidate-card-header">
                <div class="profile-img-wrapper">
                    <img src="${cand.photo}" alt="${cand.name} 프로필" class="profile-img">
                </div>
                <div class="candidate-basic-info">
                    <span class="party-badge ${cand.partyBadge}">
                        <i class="fa-solid fa-tag"></i> 기호 ${cand.number} ${cand.party}
                    </span>
                    <h4 class="candidate-name">${cand.name} 후보</h4>
                    <span class="candidate-number">${cand.cityFull}시장 후보</span>
                </div>
            </div>
            
            <p class="candidate-slogan">"${cand.slogan}"</p>
            
            <div class="pledges-preview">
                <p class="preview-title">핵심 공약 미리보기</p>
                <ul class="preview-list">
                    ${previewHtml}
                </ul>
            </div>
            
            <button class="card-cta-btn">
                <i class="fa-solid fa-arrow-pointer"></i> 공약 터치해서 보기
            </button>
        `;

        card.addEventListener("click", () => openPledgeModal(cand));
        candidatesContainer.appendChild(card);
    });
}

// 9. Detailed Modal Management
function openPledgeModal(candidate) {
    state.activeModalCandidate = candidate;
    // Set default category to the first available category
    const categories = Object.keys(candidate.pledges);
    state.activeModalCategory = categories[0] || "교통/철도";

    // Set Modal Classes for Party Colors
    const modalContent = pledgeModal.querySelector(".modal-content");
    modalContent.className = `modal-content ${candidate.partyClass}`;

    // A. Render Candidate Profile Header
    modalCandidateProfile.className = `modal-header-profile ${candidate.partyClass}`;
    modalCandidateProfile.innerHTML = `
        <div class="profile-img-wrapper" style="width: 70px; height: 70px;">
            <img src="${candidate.photo}" alt="${candidate.name} 프로필" class="profile-img">
        </div>
        <div class="modal-profile-info">
            <span class="party-badge ${candidate.partyBadge}">
                기호 ${candidate.number} | ${candidate.party}
            </span>
            <h3>${candidate.name} 후보 공약</h3>
            <span class="candidate-number" style="font-size:0.8rem; font-weight:600;">
                ${candidate.cityFull}시장 후보
            </span>
        </div>
    `;

    // B. Populate AI Summary
    modalAiSummary.innerHTML = "";
    candidate.aiSummary.forEach(summary => {
        const li = document.createElement("li");
        li.innerText = summary;
        modalAiSummary.appendChild(li);
    });

    // C. Render Category Selection Tabs
    modalCategoryTabs.innerHTML = "";
    categories.forEach(category => {
        const tabBtn = document.createElement("button");
        tabBtn.className = `tab-btn ${state.activeModalCategory === category ? 'active' : ''}`;
        
        // Match Icons
        let iconClass = "fa-solid fa-lightbulb";
        if (category.includes("교통")) iconClass = "fa-solid fa-train-subway";
        else if (category.includes("경제")) iconClass = "fa-solid fa-briefcase";
        else if (category.includes("복지")) iconClass = "fa-solid fa-users";
        else if (category.includes("환경")) iconClass = "fa-solid fa-seedling";

        tabBtn.innerHTML = `<i class="${iconClass}"></i><span>${category}</span>`;
        tabBtn.addEventListener("click", () => {
            // Update active category tab
            state.activeModalCategory = category;
            const tabs = modalCategoryTabs.querySelectorAll(".tab-btn");
            categories.forEach((cat, idx) => {
                if (cat === category) tabs[idx].classList.add("active");
                else tabs[idx].classList.remove("active");
            });
            renderPledgesInCategory();
        });
        modalCategoryTabs.appendChild(tabBtn);
    });

    // D. Render Pledges list for the active category
    renderPledgesInCategory();

    // E. Show Modal with animation
    pledgeModal.style.display = "flex";
    document.body.style.overflow = "hidden"; // Prevent background scrolling
}

function closeModal() {
    pledgeModal.style.display = "none";
    document.body.style.overflow = ""; // Re-enable background scrolling
    state.activeModalCandidate = null;
}

function renderPledgesInCategory() {
    const candidate = state.activeModalCandidate;
    const category = state.activeModalCategory;
    const pledges = candidate.pledges[category] || [];

    modalPledgesList.innerHTML = "";

    if (pledges.length === 0) {
        modalPledgesList.innerHTML = `<p class="no-pledges">이 카테고리에는 등록된 공약이 없습니다.</p>`;
        return;
    }

    pledges.forEach((pledge, index) => {
        const isLiked = state.likes[pledge.id] ? true : false;
        
        // Dynamically compute display like count (base likes + 1 if user liked it)
        const displayLikes = isLiked ? pledge.likes + 1 : pledge.likes;

        const div = document.createElement("div");
        div.className = "pledge-item";
        div.innerHTML = `
            <div class="pledge-item-header">
                <span class="pledge-num-badge">공약 ${index + 1}</span>
                <h5 class="pledge-item-title">${pledge.title}</h5>
            </div>
            
            <p class="pledge-item-desc">${pledge.desc}</p>
            
            <div class="pledge-sub-info">
                <div class="info-row">
                    <span class="info-label">이행 기한</span>
                    <span class="info-val">${pledge.period}</span>
                </div>
                <div class="info-row">
                    <span class="info-label">기대 효과</span>
                    <span class="info-val">${pledge.effect}</span>
                </div>
            </div>
            
            <button class="pledge-like-btn ${isLiked ? 'liked' : ''}" data-pledge-id="${pledge.id}">
                <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
                <span class="like-label">${isLiked ? '공감 완료' : '공감해요'}</span> 
                <span class="like-count">(${displayLikes})</span>
            </button>
        `;

        // Attach event listener for the Like button
        const likeBtn = div.querySelector(".pledge-like-btn");
        likeBtn.addEventListener("click", () => handleLikeToggle(pledge.id, likeBtn, pledge.likes));

        modalPledgesList.appendChild(div);
    });
}

function handleLikeToggle(pledgeId, buttonElement, baseLikes) {
    const isLiked = state.likes[pledgeId] ? true : false;
    
    if (isLiked) {
        // Unlike
        delete state.likes[pledgeId];
        buttonElement.classList.remove("liked");
        const icon = buttonElement.querySelector("i");
        icon.className = "fa-regular fa-heart";
        buttonElement.querySelector(".like-label").innerText = "공감해요";
        buttonElement.querySelector(".like-count").innerText = `(${baseLikes})`;
    } else {
        // Like
        state.likes[pledgeId] = true;
        buttonElement.classList.add("liked");
        const icon = buttonElement.querySelector("i");
        icon.className = "fa-solid fa-heart";
        buttonElement.querySelector(".like-label").innerText = "공감 완료";
        buttonElement.querySelector(".like-count").innerText = `(${baseLikes + 1})`;
        
        // Trigger small animation
        buttonElement.style.animation = 'none';
        buttonElement.offsetHeight; // Trigger reflow
        buttonElement.style.animation = 'heartBeat 0.3s ease-in-out';
    }

    // Save state to localstorage
    localStorage.setItem("voter-pledge-likes", JSON.stringify(state.likes));
}

// 10. Start Application
window.onload = init;

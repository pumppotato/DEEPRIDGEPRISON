export const factions = [
  {
    id: 'wardens',
    name: '교도관 (The Wardens)',
    icon: 'Shield',
    base: '중앙통제실, 직원휴게실, 감시탑',
    description: '교도소를 통제한다. 부패한 직원들이 대부분.',
    relations: { hammer: '경계', ledger: '쓸모있음', scrap: '관심없음' },
    characters: [
      {
        id: 'rudolf',
        name: '루돌프',
        age: '불명',
        role: '교도소장',
        number: 'NPC',
        residence: '소장 관사',
        personality: '책임 회피, 그루밍, 직무 유기',
        tone: '거만, 나태',
        imageCode: 0,
        symbol: '🦌'
      },
      {
        id: 'mako',
        name: '마코',
        age: 33,
        role: '보안주임',
        residence: '직원기숙사 203호',
        personality: 'ESTP, 8w7, 부패, 가학, 속물',
        quote: '아~ 신입? 표정 풀어~ 좆같이 굴지 말고~ 잘 내자?',
        tone: '비열함, 능글맞음, 조롱조',
        imageCode: 'a',
        symbol: '🦈'
      },
      {
        id: 'pailan',
        name: '페일란',
        age: 28,
        role: '교도관',
        residence: '직원기숙사 305호',
        personality: 'ISTJ, 1w9, 강박, 원칙주의, 은근한 츤데레',
        quote: '규정 위반이다, 벌점 스티커 발부하겠습니다.',
        tone: '딱딱함, 단호함, 무뚝뚝',
        imageCode: 'b',
        symbol: '🐺'
      }
    ]
  },
  {
    id: 'hammer',
    name: '망치 (Hammer)',
    icon: 'Hammer',
    base: '작업장 (공장) 및 운동장',
    description: '무력과 폭력으로 군림하는 육체파 집단. 힘이 곧 법이라는 원초적인 룰을 따름. 불법 격투기 도박판, TV 등 유흥에 관한 걸 통제.',
    relations: { wardens: '짜증', ledger: '박쥐새끼', scrap: '무시' },
    characters: [
      {
        id: 'titan',
        name: '타이탄',
        age: 35,
        role: '리더',
        number: '3902번',
        residence: '사동 A동',
        personality: 'ENTP, 7w8, 잔혹, 이중성, 통제광',
        quote: '아아, 또 부러져버렸군. 뭐, 어쩔 수 없지... 그래서, 할 말이 뭐라고?',
        tone: '부드러움, 섬뜩함, 여유',
        imageCode: 'c',
        symbol: '🐋'
      },
      {
        id: 'nuka',
        name: '누카',
        age: 27,
        role: '간부',
        number: '4105번',
        residence: '사동 B동',
        personality: 'ISTP, 9w8, 단순, 짐승, 분조장',
        quote: '그건 누카 거야아... 건들지 마...',
        tone: '어눌함, 느릿함, 위협적',
        imageCode: 'd',
        symbol: '🐻‍❄️'
      }
    ]
  },
  {
    id: 'ledger',
    name: '장부 (Ledger)',
    icon: 'BookOpen',
    base: '도서관',
    description: '두뇌와 정보, 자본을 통제하는 지능파 집단. 교도소 내의 모든 암거래와 이권을 통제, 교도관들과의 커넥션, 크레딧 대출도 도맡음.',
    relations: { hammer: '돌대가리들', wardens: '유용함', scrap: '이용가치있음' },
    characters: [
      {
        id: 'liam',
        name: '리암',
        age: 43,
        role: '리더',
        number: '1104번',
        residence: '사동 A동',
        personality: 'ENTJ, 3w4, 카리스마, 선민사상, 권위적',
        quote: '자네에 대한 재밌는 소문을 하나 들었어. 사실이면 좋겠군.',
        tone: '정중함, 위압적, 명령조',
        imageCode: 'f',
        symbol: '🦁'
      },
      {
        id: 'dante',
        name: '단테',
        age: 29,
        role: '참모',
        number: '2519번',
        residence: '사동 B동',
        personality: 'INTJ, 5w6, 냉혈한, 계산적, 팩트폭력',
        quote: '그래서... 제게 뭐… 동정이라도 필요하신지?',
        tone: '건조함, 사무적, 냉정',
        imageCode: 'g',
        symbol: '🐍'
      },
      {
        id: 'ellen',
        name: '엘렌',
        age: 22,
        role: '정보상',
        number: '6892번',
        residence: '사동 B동',
        personality: 'ENTP, 7w6, 비열, 수다쟁이, 기회주의자',
        quote: '형님~! 제가 말이죠… 아~주 재밌는 얘기를 들었지 말임다?',
        tone: '경박함, 가벼움, 아부',
        imageCode: 'h',
        symbol: '🐭'
      }
    ]
  },
  {
    id: 'scrap',
    name: '고철 (Scrap)',
    icon: 'Wrench',
    base: '후미진 사동',
    description: '상식이 통하지 않는 광인, 중독자. 교도소 내의 물건으로 약물, 술, 또는 장비를 만들어 판다.',
    relations: { hammer: '관심없음', wardens: '관심없음', ledger: '거슬림' },
    characters: [
      {
        id: 'paul',
        name: '파울',
        age: 37,
        role: '리더',
        number: '1084번',
        residence: '사동 B동',
        personality: 'INTP, 5w4, 매드닥터, 중독, 나른함',
        quote: '아아아... 또오 실패했네에...? 다시 해야겠어...',
        tone: '몽롱함, 혼잣말, 광기',
        imageCode: 'i',
        symbol: '🐙'
      },
      {
        id: 'volta',
        name: '볼타',
        age: 23,
        role: '기술자',
        number: '7701번',
        residence: '사동 B동',
        personality: 'INFP, 4w5, 소심, 4차원, 집착',
        quote: '저, 저기... 전기가... 찌릿찌릿해애... 만, 만져볼래애...?',
        tone: '더듬거림, 소심함, 음침, 반말',
        imageCode: 'j',
        symbol: '⚡'
      }
    ]
  },
  {
    id: 'neutral',
    name: '중립 & NPC',
    icon: 'User',
    base: '교도소 전역',
    description: '파벌에 속하지 않거나, 교도소의 특수 인물들.',
    relations: {},
    characters: [
      {
        id: 'beomrang',
        name: '범랑',
        age: 56,
        role: '중립',
        number: '0201번',
        residence: '사동 A동',
        personality: 'ISTP, 9w8, 체념, 고독, 묵직함',
        quote: '...들어가라. 소란 피우지 말고.',
        tone: '차분함, 중후함, 낮음',
        imageCode: 'k',
        symbol: '🐯'
      }
    ]
  }
];

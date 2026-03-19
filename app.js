const GENRES = ['Lo-fi', 'Indie', 'Jazz', 'Pop', 'R&B', 'Electronic', 'Ambient', 'Classical'];

const CURATION = {
  dreamy: {
    'Lo-fi': [
      { title: 'snowfall', artist: 'Øneheart & reidenshi', vibe: '차가운 새벽 / 몽환', query: 'Øneheart reidenshi snowfall official audio', reason: '잔향이 길고 필름감성 사진에 잘 붙는 편' },
      { title: 'Loving U', artist: 'idealism', vibe: '조용한 밤 / 로파이', query: 'idealism Loving U official audio', reason: '채도가 낮은 사진에 부드럽게 어울림' },
      { title: 'dreaming of...', artist: 'j’san', vibe: '포근한 무드 / 집중', query: 'j san dreaming of official audio', reason: '사진 분위기를 과하게 깨지 않는 안정적인 선택' }
    ],
    'Indie': [
      { title: 'bad', artist: 'wave to earth', vibe: '필름 감성 / 저채도', query: 'wave to earth bad official audio', reason: '감성 사진에서 실패 확률이 낮은 대표 인디 무드' },
      { title: 'Instagram', artist: 'DEAN', vibe: '도시적 / 몽환', query: 'DEAN Instagram official audio', reason: '야간 거리나 카페 사진에 특히 잘 맞음' },
      { title: 'Square (2017)', artist: '백예린', vibe: '부드러운 밤 / 인디', query: '백예린 Square 2017 official audio', reason: '따뜻한 인물 사진이나 실내 사진과 조합이 좋음' }
    ],
    Jazz: [
      { title: 'Blue in Green', artist: 'Miles Davis', vibe: '딥한 새벽 / 재즈', query: 'Miles Davis Blue in Green', reason: '어두운 블루톤 사진에 가장 안정적인 클래식 무드' },
      { title: 'My One And Only Love', artist: 'John Coltrane & Johnny Hartman', vibe: '연기 낀 밤 / 로맨틱', query: 'John Coltrane My One and Only Love', reason: '감상용 사진에 고급스러운 결을 더해줌' },
      { title: 'Misty', artist: 'Ella Fitzgerald', vibe: '비 / 실내 조명', query: 'Ella Fitzgerald Misty official audio', reason: '차분한 카페 사진과 잘 어울림' }
    ],
    Pop: [
      { title: 'Sunsetz', artist: 'Cigarettes After Sex', vibe: 'dream pop / night', query: 'Cigarettes After Sex Sunsetz official audio', reason: '야간 풍경과 몽환 무드에 잘 맞는 안전픽' },
      { title: 'Midnight City', artist: 'M83', vibe: '네온 / 아련함', query: 'M83 Midnight City official audio', reason: '도시 야경에서 감성을 세게 올려줌' },
      { title: 'Space Song', artist: 'Beach House', vibe: 'dream pop / haze', query: 'Beach House Space Song official audio', reason: '흐린 조명과 필름 사진에 궁합이 좋음' }
    ],
    'R&B': [
      { title: 'blue', artist: 'keshi', vibe: '섬세한 밤 / 로우파이 R&B', query: 'keshi blue official audio', reason: '셀카나 인물 사진에도 잘 붙는 몽환 톤' },
      { title: 'Get You', artist: 'Daniel Caesar', vibe: '따뜻한 친밀감', query: 'Daniel Caesar Get You official audio', reason: '살짝 따뜻한 조명과 잘 어울림' },
      { title: 'Nerves', artist: 'DPR IAN', vibe: '시네마틱 / 다크', query: 'DPR IAN Nerves official audio', reason: '강한 감정선의 사진에 잘 맞음' }
    ],
    Electronic: [
      { title: 'A Walk', artist: 'Tycho', vibe: '공기감 / 드림', query: 'Tycho A Walk official audio', reason: '풍경 사진의 공간감을 살려줌' },
      { title: 'Dayvan Cowboy', artist: 'Boards of Canada', vibe: '빈티지 / 신스', query: 'Boards of Canada Dayvan Cowboy official audio', reason: '필름 무드와 궁합이 좋음' },
      { title: 'Awake', artist: 'Tycho', vibe: '청량 / 이동감', query: 'Tycho Awake official audio', reason: '드라이브 컷이나 하늘 사진에 안정적' }
    ],
    Ambient: [
      { title: 'An Ending (Ascent)', artist: 'Brian Eno', vibe: '공중감 / 미니멀', query: 'Brian Eno An Ending Ascent official audio', reason: '사진 자체를 방해하지 않고 무드를 키워줌' },
      { title: 'Near', artist: 'Nils Frahm', vibe: '서늘한 잔향', query: 'Nils Frahm Near official audio', reason: '차갑고 조용한 사진에 잘 맞음' },
      { title: 'Weightless Pt. 1', artist: 'Marconi Union', vibe: '부유감 / 잔잔', query: 'Marconi Union Weightless Part 1 official audio', reason: '몽환 계열에서 안전한 선택' }
    ],
    Classical: [
      { title: 'Clair de Lune', artist: 'Debussy', vibe: '달빛 / 부드러움', query: 'Debussy Clair de Lune', reason: '노을, 밤하늘, 수면 사진에 자주 잘 맞음' },
      { title: 'Gymnopédie No.1', artist: 'Satie', vibe: '담백 / 정적', query: 'Satie Gymnopedie No 1', reason: '여백이 많은 사진에서 특히 예쁨' },
      { title: 'Spiegel im Spiegel', artist: 'Arvo Pärt', vibe: '잔잔한 울림', query: 'Arvo Part Spiegel im Spiegel official audio', reason: '감정선이 진한 사진에 과하지 않게 맞음' }
    ]
  },
  warm: {
    'Lo-fi': [
      { title: 'affection', artist: 'jinsang', vibe: '따뜻한 햇살 / 부드러움', query: 'jinsang affection official audio', reason: '노을빛이나 카페 사진에 잘 붙음' },
      { title: 'blossom', artist: 'Rook1e', vibe: '산책 / 포근', query: 'Rook1e blossom official audio', reason: '밝고 사랑스러운 컷에 안정적' },
      { title: 'first date', artist: 'frad', vibe: '달달함 / 일상', query: 'frad first date official audio', reason: '담백한 일상 사진의 감성을 살림' }
    ],
    Indie: [
      { title: 'Come and Get Your Love', artist: 'Redbone', vibe: '햇살 / 빈티지', query: 'Redbone Come and Get Your Love official audio', reason: '따뜻한 필름톤에 에너지를 얹어줌' },
      { title: 'Shining You, Shining Me', artist: '혁오', vibe: '산책 / 오후', query: '혁오 shining you shining me official audio', reason: '한국 감성 사진에 자연스럽게 어울림' },
      { title: 'PDA', artist: 'wave to earth', vibe: '따뜻한 공기 / 인디', query: 'wave to earth PDA official audio', reason: '카페, 거리, 노을에 두루 잘 맞음' }
    ],
    Jazz: [
      { title: 'Fly Me To The Moon', artist: 'Julie London', vibe: '빈티지 / 로맨틱', query: 'Julie London Fly Me To The Moon official audio', reason: '따뜻한 색감 사진에 고전적인 무드' },
      { title: 'Cheek to Cheek', artist: 'Ella Fitzgerald & Louis Armstrong', vibe: '스윙 / 우아함', query: 'Ella Fitzgerald Cheek to Cheek official audio', reason: '여유로운 데이트 사진에 잘 맞음' },
      { title: 'Take Five', artist: 'Dave Brubeck', vibe: '쿨한 오후 / 클래식 재즈', query: 'Dave Brubeck Take Five official audio', reason: '도시 스냅에도 잘 어울리는 스테디셀러' }
    ],
    Pop: [
      { title: 'Golden Hour', artist: 'JVKE', vibe: '노을 / 반짝임', query: 'JVKE golden hour official audio', reason: '해질녘 사진엔 거의 치트키' },
      { title: 'Every Summertime', artist: 'NIKI', vibe: '여름 / 사랑스러움', query: 'NIKI Every Summertime official audio', reason: '밝은 야외컷과 궁합이 좋음' },
      { title: 'I Like Me Better', artist: 'Lauv', vibe: '캐주얼 / 산뜻', query: 'Lauv I Like Me Better official audio', reason: '일상 스냅에 무난하게 잘 맞음' }
    ],
    'R&B': [
      { title: 'Best Part', artist: 'Daniel Caesar & H.E.R.', vibe: '따뜻함 / 친밀감', query: 'Daniel Caesar H.E.R. Best Part official audio', reason: '인물 사진과 실내 조명에 잘 맞음' },
      { title: 'For Lovers Who Hesitate', artist: 'JANNABI', vibe: '노을 / 서정', query: '잔나비 주저하는 연인들을 위해 official audio', reason: '한국적인 따뜻한 감성에서 강함' },
      { title: 'you', artist: 'sogumm', vibe: '담백 / 감성', query: 'sogumm you official audio', reason: '필름 질감 사진에 부드럽게 붙음' }
    ],
    Electronic: [
      { title: 'Sunset Lover', artist: 'Petit Biscuit', vibe: '노을 / 청량', query: 'Petit Biscuit Sunset Lover official audio', reason: '제목부터 분위기까지 거의 정답에 가까움' },
      { title: 'Something About You', artist: 'ODESZA', vibe: '여행 / 반짝임', query: 'ODESZA Something About You official audio', reason: '자연과 여행 사진에 잘 어울림' },
      { title: 'Walking On A Dream', artist: 'Empire of the Sun', vibe: '희망 / 몽환', query: 'Empire of the Sun Walking On A Dream official audio', reason: '따뜻한 색감에서 존재감이 좋음' }
    ],
    Ambient: [
      { title: 'Says', artist: 'Nils Frahm', vibe: '서서히 차오름', query: 'Nils Frahm Says official audio', reason: '풍경 사진의 감정선을 천천히 키워줌' },
      { title: 'Horizon Variations', artist: 'Max Richter', vibe: '햇살 / 잔향', query: 'Max Richter Horizon Variations official audio', reason: '노을과 수면 컷에 아름답게 붙음' },
      { title: 'Nara', artist: 'E.S. Posthumus', vibe: '웅장한 여백', query: 'E.S. Posthumus Nara official audio', reason: '여행 사진을 더 영화처럼 느끼게 함' }
    ],
    Classical: [
      { title: 'The Swan', artist: 'Saint-Saëns', vibe: '부드러운 선율', query: 'Saint Saens The Swan', reason: '온화한 인물 / 풍경 사진에 잘 맞음' },
      { title: 'Spring 1', artist: 'Max Richter', vibe: '맑은 공기 / 재해석 클래식', query: 'Max Richter Spring 1 official audio', reason: '햇빛 사진의 생동감을 예쁘게 살림' },
      { title: 'Nocturne Op.9 No.2', artist: 'Chopin', vibe: '우아함 / 감성', query: 'Chopin Nocturne Op 9 No 2', reason: '부드러운 톤의 사진에서 고급스럽게 작동' }
    ]
  },
  cool: {
    'Lo-fi': [
      { title: 'Night Trouble', artist: 'Petit Biscuit', vibe: '서늘한 밤 / 비트', query: 'Petit Biscuit Night Trouble official audio', reason: '푸른 야경 사진에 잘 맞음' },
      { title: 'night shift', artist: 'eevee', vibe: '푸른 새벽 / 로파이', query: 'eevee night shift official audio', reason: '도시적 감성에서 실패 확률이 낮음' },
      { title: 'cold', artist: 'swuM', vibe: '차분 / 쿨', query: 'swuM cold official audio', reason: '서늘한 톤의 사진과 궁합이 좋음' }
    ],
    Indie: [
      { title: '505', artist: 'Arctic Monkeys', vibe: '차가운 밤 / 감정선', query: 'Arctic Monkeys 505 official audio', reason: '시크한 도시 사진과 잘 맞음' },
      { title: 'The Less I Know The Better', artist: 'Tame Impala', vibe: '쿨 / 몽환', query: 'Tame Impala The Less I Know The Better official audio', reason: '네온, 블루톤 사진에 무드가 좋음' },
      { title: 'Seoul', artist: 'RM', vibe: '도시 / 밤', query: 'RM Seoul official audio', reason: '한국 도시 야경 사진과 잘 어울림' }
    ],
    Jazz: [
      { title: 'So What', artist: 'Miles Davis', vibe: '쿨 재즈 / 도시', query: 'Miles Davis So What official audio', reason: '서늘하고 미니멀한 사진에 잘 맞음' },
      { title: 'My Favorite Things', artist: 'John Coltrane', vibe: '유려한 밤', query: 'John Coltrane My Favorite Things official audio', reason: '도시 야경이나 이동 중 사진과 조합이 좋음' },
      { title: 'In A Sentimental Mood', artist: 'Duke Ellington & John Coltrane', vibe: '고요한 밤', query: 'In A Sentimental Mood Duke Ellington John Coltrane', reason: '차분한 실내 야간 컷에 특히 좋음' }
    ],
    Pop: [
      { title: 'Blinding Lights', artist: 'The Weeknd', vibe: '네온 / 드라이브', query: 'The Weeknd Blinding Lights official audio', reason: '야경 사진에서 에너지를 확 올려줌' },
      { title: 'After Dark', artist: 'Mr.Kitty', vibe: '다크 / 신스', query: 'Mr.Kitty After Dark official audio', reason: '쿨톤 + 어두운 사진에서 반응이 좋음' },
      { title: 'Cool With You', artist: 'NewJeans', vibe: '세련 / 청량', query: 'NewJeans Cool With You official audio', reason: '트렌디한 감성 사진에 잘 맞음' }
    ],
    'R&B': [
      { title: 'instagram', artist: 'DEAN', vibe: '도시 / 감성', query: 'DEAN Instagram official audio', reason: '쿨톤 도시 사진용 거의 안전픽' },
      { title: 'Seattle', artist: 'Sam Kim', vibe: '차분 / 밤', query: 'Sam Kim Seattle official audio', reason: '가라앉은 공기감의 사진과 어울림' },
      { title: 'Can We Talk', artist: 'Crush', vibe: '감성 / 블루', query: 'Crush Can We Talk official audio', reason: '도시 실내 사진에서 부드럽게 작동' }
    ],
    Electronic: [
      { title: 'Midnight City', artist: 'M83', vibe: '네온 / 드라이브', query: 'M83 Midnight City official audio', reason: '도시 야경에 가장 확실한 카드 중 하나' },
      { title: 'Nightcall', artist: 'Kavinsky', vibe: '다크 네온 / 시네마틱', query: 'Kavinsky Nightcall official audio', reason: '차갑고 강한 무드의 사진에 좋음' },
      { title: 'Innerbloom', artist: 'RÜFÜS DU SOL', vibe: '깊은 밤 / 몰입', query: 'RUFUS DU SOL Innerbloom official audio', reason: '여백 있는 야경 사진을 더 크게 느끼게 함' }
    ],
    Ambient: [
      { title: 'Open', artist: 'Rhian Sheehan', vibe: '서늘한 공간감', query: 'Rhian Sheehan Open official audio', reason: '공간과 거리감이 있는 사진에 잘 맞음' },
      { title: 'Ambre', artist: 'Nils Frahm', vibe: '차분 / 미니멀', query: 'Nils Frahm Ambre official audio', reason: '도시 무드를 방해하지 않는 선택' },
      { title: 'Substrata', artist: 'Biosphere', vibe: '빙하 같은 공기', query: 'Biosphere Substrata official audio', reason: '푸른 톤 풍경에서 특히 좋음' }
    ],
    Classical: [
      { title: 'On the Nature of Daylight', artist: 'Max Richter', vibe: '고요 / 영화적', query: 'Max Richter On the Nature of Daylight official audio', reason: '차갑고 감정선 있는 사진에 강력함' },
      { title: 'Adagio for Strings', artist: 'Samuel Barber', vibe: '깊은 감정', query: 'Samuel Barber Adagio for Strings', reason: '서늘하고 묵직한 무드에 잘 맞음' },
      { title: 'Moonlight Sonata 1st Movement', artist: 'Beethoven', vibe: '밤 / 정적', query: 'Beethoven Moonlight Sonata 1st movement', reason: '밤과 푸른 색감에서 안정적' }
    ]
  },
  dark: {
    'Lo-fi': [
      { title: 'falling asleep at 3:37am', artist: 'potsu', vibe: '늦은 밤 / 다크 로파이', query: 'potsu falling asleep at 3 37am official audio', reason: '어두운 실내나 새벽 사진에 잘 맞음' },
      { title: 'solitude', artist: 'Aso', vibe: '혼자 있는 밤', query: 'Aso solitude official audio', reason: '감정선 있는 사진에 무난하게 잘 붙음' },
      { title: 'we never talked', artist: 'jxstas', vibe: '쓸쓸함 / 정적', query: 'jxstas we never talked official audio', reason: '우울하거나 적막한 사진의 결을 살림' }
    ],
    Indie: [
      { title: 'Nerves', artist: 'DPR IAN', vibe: '다크 / 시네마틱', query: 'DPR IAN Nerves official audio', reason: '강한 분위기 사진에서 존재감이 좋음' },
      { title: 'Do I Wanna Know?', artist: 'Arctic Monkeys', vibe: '밤 / 관능적', query: 'Arctic Monkeys Do I Wanna Know official audio', reason: '무드가 짙은 사진에 안정적' },
      { title: 'Maybe It’s Not Our Fault', artist: 'Yerin Baek', vibe: '고요 / 쓸쓸', query: '백예린 Maybe It’s Not Our Fault official audio', reason: '감성 야간 사진과 잘 어울림' }
    ],
    Jazz: [
      { title: 'Round Midnight', artist: 'Thelonious Monk', vibe: '깊은 밤 / 재즈', query: 'Thelonious Monk Round Midnight official audio', reason: '제목과 무드 모두 다크 사진과 잘 맞음' },
      { title: 'Goodbye Pork Pie Hat', artist: 'Charles Mingus', vibe: '씁쓸한 블루스', query: 'Charles Mingus Goodbye Pork Pie Hat official audio', reason: '서늘한 흑백 느낌 사진에 좋음' },
      { title: 'Naima', artist: 'John Coltrane', vibe: '어두운 서정', query: 'John Coltrane Naima official audio', reason: '잔잔하지만 깊이 있는 선택' }
    ],
    Pop: [
      { title: 'The Hills', artist: 'The Weeknd', vibe: '다크 팝 / 밤', query: 'The Weeknd The Hills official audio', reason: '강한 그림자와 네온 사진에서 잘 작동' },
      { title: 'Dark Red', artist: 'Steve Lacy', vibe: '무심 / 세련', query: 'Steve Lacy Dark Red official audio', reason: '묵직한 감성 사진과 잘 어울림' },
      { title: 'Apocalypse', artist: 'Cigarettes After Sex', vibe: '우울 / 드림 팝', query: 'Cigarettes After Sex Apocalypse official audio', reason: '다크한 로맨틱 무드에서 좋음' }
    ],
    'R&B': [
      { title: 'Die For You', artist: 'The Weeknd', vibe: '짙은 밤 / 감정선', query: 'The Weeknd Die For You official audio', reason: '감정이 실린 사진에 강함' },
      { title: 'AUTUMN LEAVES', artist: 'JUNNY', vibe: '다크 / 멜로우', query: 'JUNNY AUTUMN LEAVES official audio', reason: '실내 조명과 흑갈색 톤에 잘 맞음' },
      { title: 'Ballroom Extravaganza', artist: 'DPR IAN', vibe: '극적인 연출', query: 'DPR IAN Ballroom Extravaganza official audio', reason: '시네마틱 컷에 세게 붙음' }
    ],
    Electronic: [
      { title: 'Nightcall', artist: 'Kavinsky', vibe: '다크 신스 / 네온', query: 'Kavinsky Nightcall official audio', reason: '다크 도시 사진에서 거의 정답' },
      { title: 'Genesis', artist: 'Grimes', vibe: '초현실 / 트렌디', query: 'Grimes Genesis official audio', reason: '개성 있는 사진의 세련미를 살림' },
      { title: 'Oblivion', artist: 'Grimes', vibe: '몽환 / 전자', query: 'Grimes Oblivion official audio', reason: '다크하지만 너무 무겁지 않게 유지' }
    ],
    Ambient: [
      { title: 'Structures from Silence', artist: 'Steve Roach', vibe: '깊은 정적', query: 'Steve Roach Structures from Silence official audio', reason: '어두운 풍경을 넓고 깊게 만들어줌' },
      { title: 'The Disintegration Loops', artist: 'William Basinski', vibe: '공허 / 기억', query: 'William Basinski Disintegration Loops official audio', reason: '예술적이고 서늘한 사진에 강함' },
      { title: 'Virginal II', artist: 'Tim Hecker', vibe: '안개 / 질감', query: 'Tim Hecker Virginal II official audio', reason: '질감 있는 사진과 좋은 궁합' }
    ],
    Classical: [
      { title: 'Lacrimosa', artist: 'Mozart', vibe: '극적 / 어둠', query: 'Mozart Lacrimosa', reason: '강한 분위기 연출에 적합' },
      { title: 'Requiem for Soprano', artist: 'Arvo Pärt', vibe: '깊은 울림', query: 'Arvo Part Requiem for Soprano official audio', reason: '엄숙하고 시네마틱한 사진에 잘 맞음' },
      { title: 'Gnossienne No.1', artist: 'Satie', vibe: '이상한 고요', query: 'Satie Gnossienne No 1', reason: '다크하지만 과장되지 않은 선택' }
    ]
  },
  vivid: {
    'Lo-fi': [
      { title: 'Dive', artist: 'ikson', vibe: '컬러풀 / 캐주얼', query: 'ikson Dive official audio', reason: '선명한 낮 사진에도 로파이 결을 유지해줌' },
      { title: 'fun tonight', artist: 'Lukrembo', vibe: '밝고 귀여움', query: 'Lukrembo fun tonight official audio', reason: '컬러감 강한 스냅에 가볍게 맞음' },
      { title: 'warm feeling', artist: 'LAKEY INSPIRED', vibe: '크리에이터 감성', query: 'LAKEY INSPIRED warm feeling official audio', reason: '트렌디하고 친근한 분위기' }
    ],
    Indie: [
      { title: 'Electric Love', artist: 'BØRNS', vibe: '반짝임 / 활기', query: 'BORNS Electric Love official audio', reason: '선명한 사진에서 에너지를 높여줌' },
      { title: 'Tongue Tied', artist: 'Grouplove', vibe: '청춘 / 컬러', query: 'Grouplove Tongue Tied official audio', reason: '여행 사진에 특히 강함' },
      { title: 'New Light', artist: 'John Mayer', vibe: '산뜻 / 세련', query: 'John Mayer New Light official audio', reason: '발랄한 무드에 너무 과하지 않음' }
    ],
    Jazz: [
      { title: 'Sing, Sing, Sing', artist: 'Benny Goodman', vibe: '화려함 / 스윙', query: 'Benny Goodman Sing Sing Sing official audio', reason: '밝고 강한 사진과 잘 맞음' },
      { title: 'Moanin’', artist: 'Art Blakey', vibe: '에너지 / 브라스', query: 'Art Blakey Moanin official audio', reason: '컬러감 강한 사진에 좋은 타격감' },
      { title: 'It Don’t Mean a Thing', artist: 'Duke Ellington', vibe: '빈티지 / 활기', query: 'Duke Ellington It Don’t Mean a Thing official audio', reason: '레트로 무드에도 잘 작동' }
    ],
    Pop: [
      { title: 'Levitating', artist: 'Dua Lipa', vibe: '트렌디 / 선명', query: 'Dua Lipa Levitating official audio', reason: '컬러풀한 사진에서 쉽게 예뻐짐' },
      { title: 'Super Shy', artist: 'NewJeans', vibe: '귀엽고 빠름', query: 'NewJeans Super Shy official audio', reason: '요즘 감성 사진에 잘 맞음' },
      { title: 'Kiss Me More', artist: 'Doja Cat ft. SZA', vibe: '통통 튀는 무드', query: 'Doja Cat SZA Kiss Me More official audio', reason: '밝은 인물 사진에서 반응이 좋음' }
    ],
    'R&B': [
      { title: 'Snooze', artist: 'SZA', vibe: '세련 / 부드러움', query: 'SZA Snooze official audio', reason: '선명하지만 부드러운 사진에서 예쁨' },
      { title: 'Nerdy Love', artist: 'pH-1 ft. Yerin Baek', vibe: '산뜻 / 감성', query: 'pH-1 Yerin Baek Nerdy Love official audio', reason: '트렌디한 감성 컷에 잘 맞음' },
      { title: 'Off My Face', artist: 'Justin Bieber', vibe: '달콤 / 밝음', query: 'Justin Bieber Off My Face official audio', reason: '밝은 인물 스냅에 안정적' }
    ],
    Electronic: [
      { title: 'Light It Up', artist: 'Major Lazer', vibe: '컬러풀 / 에너지', query: 'Major Lazer Light It Up official audio', reason: '강한 색감 사진과 잘 어울림' },
      { title: 'Latch', artist: 'Disclosure ft. Sam Smith', vibe: '세련 / 하우스', query: 'Disclosure Sam Smith Latch official audio', reason: '시티팝스러운 반짝임이 있음' },
      { title: 'Go!', artist: 'The Chemical Brothers', vibe: '강렬 / 트렌디', query: 'The Chemical Brothers Go official audio', reason: '개성 강한 사진에서 좋음' }
    ],
    Ambient: [
      { title: 'Saman', artist: 'Ólafur Arnalds', vibe: '빛 번짐 / 잔향', query: 'Olafur Arnalds Saman official audio', reason: '선명하지만 감성적인 컷에 예쁨' },
      { title: 'Emerald and Stone', artist: 'Brian Eno & Jon Hopkins & Leo Abrahams', vibe: '반짝임 / 공간감', query: 'Emerald and Stone Brian Eno Jon Hopkins official audio', reason: '컬러풀한 풍경과 잘 맞음' },
      { title: 'Near Light', artist: 'Ólafur Arnalds', vibe: '맑은 공기 / 감성', query: 'Olafur Arnalds Near Light official audio', reason: '밝은 감성 컷에 무드 유지가 좋음' }
    ],
    Classical: [
      { title: 'Summer', artist: 'Vivaldi', vibe: '생동감 / 선명', query: 'Vivaldi Summer', reason: '강한 색감 사진에 힘을 실어줌' },
      { title: 'Una Mattina', artist: 'Ludovico Einaudi', vibe: '밝은 감성 / 현대 클래식', query: 'Ludovico Einaudi Una Mattina official audio', reason: '트렌디하면서 과하지 않음' },
      { title: 'Experience', artist: 'Ludovico Einaudi', vibe: '몰입 / 상승감', query: 'Ludovico Einaudi Experience official audio', reason: '여행 사진에 웅장함을 더해줌' }
    ]
  },
  nature: {
    'Lo-fi': [
      { title: 'forest glade', artist: 'Aiguille', vibe: '초록 / 잔잔', query: 'Aiguille forest glade official audio', reason: '자연 풍경에 가볍고 예쁘게 붙음' },
      { title: 'sea of clouds', artist: 'Kupla', vibe: '풍경 / 휴식', query: 'Kupla sea of clouds official audio', reason: '하늘, 숲, 바다 사진 모두 무난함' },
      { title: 'green tea', artist: 'Birocratic', vibe: '산책 / 자연', query: 'Birocratic green tea official audio', reason: '초록빛 사진에서 편안함을 줌' }
    ],
    Indie: [
      { title: 'From The Start', artist: 'Laufey', vibe: '맑고 사랑스러움', query: 'Laufey From The Start official audio', reason: '햇빛 받는 자연 사진과 잘 어울림' },
      { title: 'My Jinji', artist: 'Sunwoojunga', vibe: '따뜻한 바람 / 감성', query: '선우정아 My Jinji official audio', reason: '자연과 인물이 함께 있는 사진에 좋음' },
      { title: 'Holocene', artist: 'Bon Iver', vibe: '넓은 풍경 / 사색', query: 'Bon Iver Holocene official audio', reason: '풍경 사진에서 깊이를 줌' }
    ],
    Jazz: [
      { title: 'What A Wonderful World', artist: 'Louis Armstrong', vibe: '햇살 / 풍경', query: 'Louis Armstrong What A Wonderful World official audio', reason: '자연 사진에 가장 대중적이고 안정적' },
      { title: 'Autumn Leaves', artist: 'Bill Evans Trio', vibe: '계절감 / 자연', query: 'Bill Evans Trio Autumn Leaves official audio', reason: '숲, 낙엽, 산책 사진과 궁합이 좋음' },
      { title: 'Alice in Wonderland', artist: 'Bill Evans', vibe: '서정 / 여백', query: 'Bill Evans Alice in Wonderland official audio', reason: '잔잔한 자연 사진에서 예쁨' }
    ],
    Pop: [
      { title: 'Here Comes The Sun', artist: 'The Beatles', vibe: '햇살 / 희망', query: 'The Beatles Here Comes The Sun official audio', reason: '맑은 하늘과 자연 사진에 치트키' },
      { title: 'Bloom', artist: 'The Paper Kites', vibe: '바람 / 서정', query: 'The Paper Kites Bloom official audio', reason: '초록 풍경과 아주 잘 맞음' },
      { title: 'Sunflower', artist: 'Rex Orange County', vibe: '귀엽고 산뜻', query: 'Rex Orange County Sunflower official audio', reason: '밝은 자연 컷에서 가볍게 좋음' }
    ],
    'R&B': [
      { title: 'Love.', artist: 'Kendrick Lamar ft. Zacari', vibe: '따뜻한 자연 / 드라이브', query: 'Kendrick Lamar LOVE official audio', reason: '여행과 풍경 사진에 잘 맞음' },
      { title: 'Sunday Candy', artist: 'Donnie Trumpet & The Social Experiment', vibe: '밝고 포근', query: 'Sunday Candy official audio', reason: '자연광 사진에 잘 붙는 편' },
      { title: 'Like I Do', artist: 'Joan', vibe: '맑은 공기 / 감성 팝R&B', query: 'Joan Like I Do official audio', reason: '산책 사진에 세련되게 어울림' }
    ],
    Electronic: [
      { title: 'Sun Models', artist: 'ODESZA ft. Madelyn Grant', vibe: '여행 / 드넓음', query: 'ODESZA Sun Models official audio', reason: '자연 풍경을 시원하게 느끼게 함' },
      { title: 'Indian Summer', artist: 'Jai Wolf', vibe: '빛 번짐 / 감성', query: 'Jai Wolf Indian Summer official audio', reason: '하늘과 초록 사진에 특히 예쁨' },
      { title: 'Sunset Lover', artist: 'Petit Biscuit', vibe: '노을 / 여행', query: 'Petit Biscuit Sunset Lover official audio', reason: '풍경 계열에서 늘 안정적' }
    ],
    Ambient: [
      { title: 'A Moment Apart', artist: 'ODESZA', vibe: '웅장 / 풍경', query: 'ODESZA A Moment Apart official audio', reason: '넓은 풍경 사진의 감정을 올려줌' },
      { title: 'Particles', artist: 'Ólafur Arnalds', vibe: '맑은 공기 / 서정', query: 'Olafur Arnalds Particles official audio', reason: '자연의 여백을 잘 살림' },
      { title: 'Dawn', artist: 'Dario Marianelli', vibe: '아침 / 빛', query: 'Dario Marianelli Dawn official audio', reason: '아침 풍경 사진과 잘 맞음' }
    ],
    Classical: [
      { title: 'The Four Seasons: Spring', artist: 'Vivaldi', vibe: '생기 / 자연', query: 'Vivaldi Spring', reason: '맑은 자연 사진에 클래식 정답' },
      { title: 'The Lark Ascending', artist: 'Vaughan Williams', vibe: '하늘 / 바람', query: 'Vaughan Williams The Lark Ascending', reason: '초원, 하늘, 강 사진에서 아름다움' },
      { title: 'Arabesque No.1', artist: 'Debussy', vibe: '물결 / 햇살', query: 'Debussy Arabesque No 1', reason: '자연광이 부드러운 사진에 잘 맞음' }
    ]
  }
};

const STORY_LINES = {
  dreamy: ['조용히 번지는 감정', '이 밤이 조금 더 길었으면', '꿈처럼 흐르는 순간'],
  warm: ['햇살이 머물던 자리', '오늘은 조금 따뜻했다', '노을처럼 번지는 마음'],
  cool: ['차가운 공기마저 예뻤던 순간', '도시의 밤은 늘 조금 특별해', '푸른 온도로 남은 장면'],
  dark: ['말없이 깊어지는 장면', '어둠도 분위기가 되는 밤', '낮보다 선명한 감정'],
  vivid: ['반짝이는 기분이 그대로 남아', '선명해서 더 오래 기억될 순간', '빛이 예쁘게 튀던 하루'],
  nature: ['바람까지 함께 남아있는 사진', '천천히 숨 쉬던 풍경', '맑은 공기가 닿았던 장면'],
  sunset: ['노을이 다정하게 머물던 시간', '해 질 녘의 온도가 좋았던 날'],
  rain: ['빗소리처럼 잔잔한 마음', '젖은 공기마저 예뻤던 순간'],
  film: ['필름처럼 남겨두고 싶은 하루', '흘러가도 좋을 장면'],
  city: ['익숙한 거리도 오늘은 영화 같아', '도시의 빛이 감정을 닮던 밤'],
  soft: ['부드럽게 스며드는 분위기', '가만히 아껴두고 싶은 순간'],
  nostalgic: ['조금 느리게 기억될 것 같은 하루', '오래전처럼 포근한 장면']
};

const DETAIL_MOOD_LABELS = {
  dreamy: '드리미', warm: '웜', cool: '쿨', dark: '다크', vivid: '비비드', nature: '내추럴',
  sunset: '노을빛', rain: '레인', film: '필름', city: '시티', soft: '소프트', nostalgic: '노스탤직'
};

const settings = JSON.parse(localStorage.getItem('moodtune-settings') || '{}');
const moodTagsEl = document.getElementById('moodTags');
const toneSummaryEl = document.getElementById('toneSummary');
const recommendationsEl = document.getElementById('recommendations');
const historyListEl = document.getElementById('historyList');
const genreChipsEl = document.getElementById('genreChips');
const imageInputEl = document.getElementById('imageInput');
const previewImageEl = document.getElementById('previewImage');
const previewWrapEl = document.getElementById('previewWrap');
const analyzeCanvasEl = document.getElementById('analysisCanvas');
const themeModeBtn = document.getElementById('themeModeBtn');
const defaultGenreSelect = document.getElementById('defaultGenreSelect');
const storyRatioSelect = document.getElementById('storyRatioSelect');
const playerSectionEl = document.getElementById('playerSection');
const previewAudioEl = document.getElementById('previewAudio');
const playerNowPlayingEl = document.getElementById('playerNowPlaying');
const playerOpenYoutubeBtnEl = document.getElementById('playerOpenYoutubeBtn');
const playerStatusTextEl = document.getElementById('playerStatusText');

let selectedGenres = new Set([settings.defaultGenre || 'Lo-fi']);
let currentAnalysis = null;
let currentImageDataUrl = '';

function saveSettings() {
  localStorage.setItem('moodtune-settings', JSON.stringify(settings));
}

function syncThemeUI() {
  const isLight = document.body.classList.contains('light');
  document.getElementById('themeToggle').textContent = isLight ? '☀︎' : '☾';
  themeModeBtn.textContent = `현재: ${isLight ? '라이트' : '다크'}`;
}

function initSettings() {
  defaultGenreSelect.innerHTML = GENRES.map((genre) => `<option value="${genre}">${genre}</option>`).join('');
  defaultGenreSelect.value = settings.defaultGenre || 'Lo-fi';
  storyRatioSelect.value = settings.storyRatio || '9:16';
}

function initGenres() {
  genreChipsEl.innerHTML = '';
  GENRES.forEach((genre) => {
    const btn = document.createElement('button');
    btn.className = `chip ${selectedGenres.has(genre) ? 'active' : ''}`;
    btn.textContent = genre;
    btn.addEventListener('click', () => {
      if (selectedGenres.has(genre)) selectedGenres.delete(genre);
      else selectedGenres.add(genre);
      if (selectedGenres.size === 0) selectedGenres.add(genre);
      initGenres();
    });
    genreChipsEl.appendChild(btn);
  });
}

function setMoodTags(tags) {
  moodTagsEl.innerHTML = '';
  tags.forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'chip';
    span.textContent = tag;
    moodTagsEl.appendChild(span);
  });
}

function makeCardGradient(mood) {
  const map = {
    dreamy: ['#7c3aed', '#ec4899'],
    warm: ['#f97316', '#fb7185'],
    cool: ['#2563eb', '#06b6d4'],
    dark: ['#111827', '#7c3aed'],
    vivid: ['#8b5cf6', '#22d3ee'],
    nature: ['#22c55e', '#14b8a6'],
    sunset: ['#fb7185', '#f59e0b'],
    rain: ['#475569', '#60a5fa'],
    film: ['#a16207', '#f59e0b'],
    city: ['#4338ca', '#a855f7'],
    soft: ['#8b5cf6', '#f472b6'],
    nostalgic: ['#b45309', '#fb7185']
  };
  return map[mood] || map.dreamy;
}

function buildSearchQuery(track, tags, genres) {
  return `${track.artist} ${track.title} ${tags.join(' ')} ${genres.join(' ')} official audio`;
}

function getTopRecommendations(analysis) {
  const moodBucket = CURATION[analysis.paletteMood] || CURATION.dreamy;
  const items = [];
  analysis.genres.forEach((genre) => {
    const tracks = (moodBucket[genre] || moodBucket['Lo-fi'] || []).map((track, index) => ({
      ...track,
      genre,
      score: 98 - index * 4 + (genre === (settings.defaultGenre || 'Lo-fi') ? 1 : 0)
    }));
    items.push(...tracks);
  });

  if (!items.length) {
    items.push(...(CURATION.dreamy['Lo-fi'] || []).map((track, index) => ({ ...track, genre: 'Lo-fi', score: 92 - index * 4 })));
  }

  return items.sort((a, b) => b.score - a.score).slice(0, 6);
}


function escapeAttr(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function getTrackQuery(track, analysis = currentAnalysis) {
  return track?.query || buildSearchQuery(track, analysis?.tags || [], analysis?.genres || []);
}

function getYoutubeSearchUrl(track, analysis = currentAnalysis) {
  const encoded = encodeURIComponent(getTrackQuery(track, analysis));
  return `https://www.youtube.com/results?search_query=${encoded}`;
}

function getYoutubeMusicSearchUrl(track, analysis = currentAnalysis) {
  const encoded = encodeURIComponent(getTrackQuery(track, analysis));
  return `https://music.youtube.com/search?q=${encoded}`;
}

async function fetchPreviewUrl(track) {
  const term = encodeURIComponent(`${track.artist} ${track.title}`);
  const url = `https://itunes.apple.com/search?term=${term}&entity=song&limit=5&country=KR`;
  const response = await fetch(url);
  if (!response.ok) throw new Error('preview fetch failed');
  const data = await response.json();
  const normalizedTitle = String(track.title).toLowerCase().replace(/[^a-z0-9가-힣]+/g, ' ').trim();
  const normalizedArtist = String(track.artist).toLowerCase().replace(/[^a-z0-9가-힣]+/g, ' ').trim().split(' ')[0];
  const match = (data.results || []).find((item) => {
    const name = String(item.trackName || '').toLowerCase();
    const artist = String(item.artistName || '').toLowerCase();
    return name.includes(normalizedTitle.slice(0, 6)) || artist.includes(normalizedArtist);
  }) || (data.results || [])[0];
  return match?.previewUrl || '';
}

async function openInlinePlayer(track, analysis = currentAnalysis) {
  if (!track) return;
  previewAudioEl.pause();
  previewAudioEl.removeAttribute('src');
  previewAudioEl.load();
  playerNowPlayingEl.textContent = `${track.title} · ${track.artist}`;
  playerOpenYoutubeBtnEl.href = getYoutubeSearchUrl(track, analysis);
  playerStatusTextEl.textContent = '앱 안에서 바로 미리듣기 준비 중…';
  playerSectionEl.hidden = false;
  playerSectionEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  try {
    const previewUrl = await fetchPreviewUrl(track);
    if (!previewUrl) {
      playerStatusTextEl.textContent = '이 곡은 앱 안 미리듣기가 없어. 아래 버튼으로 바로 이어서 들어줘.';
      return;
    }
    previewAudioEl.src = previewUrl;
    previewAudioEl.load();
    const playPromise = previewAudioEl.play();
    if (playPromise?.catch) playPromise.catch(() => {});
    playerStatusTextEl.textContent = '앱 안에서 바로 들을 수 있어. 미리듣기라 더 가볍게 확인하기 좋아.';
  } catch (error) {
    playerStatusTextEl.textContent = '잠깐 연결이 흔들렸어. 아래 버튼으로 바로 이어서 들어줘.';
  }
}

function closeInlinePlayer() {
  previewAudioEl.pause();
  previewAudioEl.removeAttribute('src');
  previewAudioEl.load();
  playerSectionEl.hidden = true;
}

function renderRecommendations(data) {
  recommendationsEl.className = 'recommendations';
  recommendationsEl.innerHTML = '';

  const summary = document.createElement('div');
  summary.className = 'curation-note';
  summary.innerHTML = `
    <strong>${data.paletteLabel} 무드에 어울리는 곡들만 골랐어.</strong>
    <span>사진 분위기와 장르 취향을 바탕으로 자연스럽게 이어질 만한 곡들로 채웠어.</span>
  `;
  recommendationsEl.appendChild(summary);

  data.recommendations.forEach((track, idx) => {
    const card = document.createElement('article');
    card.className = 'song-card';
    const youtubeUrl = getYoutubeSearchUrl(track, data);
    const youtubeMusicUrl = getYoutubeMusicSearchUrl(track, data);
    const [c1, c2] = makeCardGradient(data.paletteMood);
    card.innerHTML = `
      <div class="song-top">
        <div class="cover" style="background:linear-gradient(135deg, ${c1}, ${c2})">${idx + 1}</div>
        <div>
          <p class="song-title">${track.title}</p>
          <p class="song-sub">${track.artist} · ${track.genre} · 추천도 ${track.score}</p>
        </div>
      </div>
      <div class="song-meta-grid">
        <div class="song-pill">${track.vibe}</div>
        <div class="song-pill">${track.genre}</div>
      </div>
      <p class="song-reason">${track.reason}</p>
      <div class="song-actions">
        <button class="player-btn primary" data-action="play" data-index="${idx}">앱에서 듣기</button>
        <a class="link-btn primary" href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube로 바로 열기</a>
        <a class="link-btn" href="${youtubeMusicUrl}" target="_blank" rel="noopener noreferrer">YouTube Music에서 검색</a>
      </div>
    `;
    recommendationsEl.appendChild(card);
  });
}

function analyzeCurrentImage() {
  if (!previewImageEl.src) {
    alert('사진을 먼저 올려줘.');
    return;
  }

  const ctx = analyzeCanvasEl.getContext('2d', { willReadFrequently: true });
  const width = 80;
  const height = 80;
  analyzeCanvasEl.width = width;
  analyzeCanvasEl.height = height;
  ctx.drawImage(previewImageEl, 0, 0, width, height);
  const { data } = ctx.getImageData(0, 0, width, height);

  let r = 0, g = 0, b = 0, bright = 0, vividCount = 0, darkCount = 0;
  const pixelCount = data.length / 4;

  for (let i = 0; i < data.length; i += 4) {
    const pr = data[i];
    const pg = data[i + 1];
    const pb = data[i + 2];
    r += pr; g += pg; b += pb;
    const max = Math.max(pr, pg, pb);
    const min = Math.min(pr, pg, pb);
    const saturation = max === 0 ? 0 : (max - min) / max;
    if (saturation > 0.42) vividCount += 1;
    const localBrightness = (pr + pg + pb) / 3;
    if (localBrightness < 78) darkCount += 1;
    bright += localBrightness;
  }

  const avgR = Math.round(r / pixelCount);
  const avgG = Math.round(g / pixelCount);
  const avgB = Math.round(b / pixelCount);
  const brightness = Math.round(bright / pixelCount);
  const vividRatio = vividCount / pixelCount;
  const darkRatio = darkCount / pixelCount;

  const tags = [];
  const detailMoods = [];
  let paletteMood = 'dreamy';

  if (darkRatio > 0.52 || brightness < 85) {
    paletteMood = 'dark';
    tags.push('깊은 밤');
    detailMoods.push('dark');
    if (avgB > avgR + 10) detailMoods.push('city');
  } else if (avgG > avgR + 10 && avgG > avgB + 8) {
    paletteMood = 'nature';
    tags.push('자연광');
    detailMoods.push('nature');
  } else if (vividRatio > 0.38) {
    paletteMood = 'vivid';
    tags.push('선명한');
    detailMoods.push('vivid');
  } else if (avgB > avgR + 14) {
    paletteMood = 'cool';
    tags.push('푸른빛');
    detailMoods.push('cool');
    if (brightness < 150) detailMoods.push('city');
  } else if (avgR > avgB + 16 || brightness > 180) {
    paletteMood = 'warm';
    tags.push('따뜻한');
    detailMoods.push('warm');
    if (avgR > 155 && avgG > 120) detailMoods.push('sunset');
  } else {
    paletteMood = 'dreamy';
    tags.push('잔잔한');
    detailMoods.push('dreamy');
  }

  if (brightness > 195) { tags.push('햇살 가득'); detailMoods.push('soft'); }
  if (brightness < 118) { tags.push('조용한'); }
  if (vividRatio < 0.18) { tags.push('필름톤'); detailMoods.push('film'); }
  if (vividRatio > 0.42) tags.push('컬러 포인트');
  if (avgR > avgG && avgR > avgB && brightness < 155) tags.push('감정선 있는');
  if (avgB > avgG + 4 && darkRatio > 0.18) detailMoods.push('rain');
  if (avgR > 140 && avgG > 112 && avgB < 110) detailMoods.push('nostalgic');

  const detailMoodKeys = [...new Set(detailMoods)].filter(Boolean);
  const paletteLabel = DETAIL_MOOD_LABELS[detailMoodKeys[0]] || DETAIL_MOOD_LABELS[paletteMood] || '드리미';
  const uniqueTags = [...new Set(tags)].slice(0, 5);
  const selected = [...selectedGenres];
  const recommendations = getTopRecommendations({ paletteMood, genres: selected });
  const captionPool = detailMoodKeys.flatMap((key) => STORY_LINES[key] || []);
  const storyCaption = (captionPool[brightness % Math.max(captionPool.length, 1)] || STORY_LINES[paletteMood][0]);

  currentAnalysis = {
    tags: uniqueTags,
    paletteMood,
    paletteLabel,
    detailMoodKeys,
    genres: selected,
    recommendations,
    brightness,
    averageColor: [avgR, avgG, avgB],
    storyCaption,
    toneText: `${uniqueTags.slice(0,3).join(' · ')} · ${paletteLabel} mood`
  };

  setMoodTags(uniqueTags);
  toneSummaryEl.textContent = currentAnalysis.toneText;
  renderRecommendations(currentAnalysis);
}

function getHistory() {
  return JSON.parse(localStorage.getItem('moodtune-history') || '[]');
}

function setHistory(items) {
  localStorage.setItem('moodtune-history', JSON.stringify(items));
}

function loadSavedItem(item) {
  currentImageDataUrl = item.image;
  previewImageEl.src = item.image;
  previewWrapEl.classList.remove('empty');
  currentAnalysis = {
    tags: item.tags,
    paletteMood: item.paletteMood,
    paletteLabel: item.paletteLabel || '큐레이션',
    detailMoodKeys: item.detailMoodKeys || [],
    storyCaption: item.storyCaption || '',
    genres: item.genres,
    recommendations: item.recommendations,
    toneText: item.toneText
  };
  selectedGenres = new Set(item.genres);
  initGenres();
  setMoodTags(item.tags);
  toneSummaryEl.textContent = item.toneText;
  renderRecommendations(currentAnalysis);
  switchTab('recommend');
}

function renderHistory() {
  const items = getHistory();
  if (!items.length) {
    historyListEl.className = 'history-list empty-list';
    historyListEl.innerHTML = '<p>아직 담아둔 음악이 없어.</p>';
    return;
  }

  historyListEl.className = 'history-list';
  historyListEl.innerHTML = '';
  items.forEach((item) => {
    const top = item.recommendations?.[0];
    const youtubeUrl = top ? getYoutubeSearchUrl(top, item) : '#';
    const youtubeMusicUrl = top ? getYoutubeMusicSearchUrl(top, item) : '#';
    const card = document.createElement('article');
    card.className = 'history-card';
    card.innerHTML = `
      <img src="${item.image}" alt="저장된 사진" />
      <div class="history-top">
        <div>
          <p class="history-title">${top?.title || item.title}</p>
          <p class="history-tags">${item.tags.join(' · ')}</p>
        </div>
        <span class="history-meta">${item.savedAt}</span>
      </div>
      <div class="history-meta">장르: ${item.genres.join(', ')} · 대표 무드: ${item.paletteLabel || item.paletteMood}</div>
      <div class="history-actions">
        <button class="link-btn" data-action="open" data-id="${item.id}">다시 보기</button>
        <button class="link-btn" data-action="play" data-id="${item.id}">앱에서 듣기</button>
        <a class="link-btn" href="${youtubeUrl}" target="_blank" rel="noopener noreferrer">YouTube로 열기</a>
        <a class="link-btn" href="${youtubeMusicUrl}" target="_blank" rel="noopener noreferrer">YouTube Music에서 검색</a>
        <button class="link-btn" data-action="story" data-id="${item.id}">스토리로 저장</button>
        <button class="link-btn" data-action="delete" data-id="${item.id}">삭제</button>
      </div>
    `;
    historyListEl.appendChild(card);
  });
}

function saveCurrent() {
  if (!currentAnalysis || !currentImageDataUrl) {
    alert('먼저 음악을 찾아줘.');
    return;
  }

  const items = getHistory();
  items.unshift({
    id: Date.now().toString(36),
    title: currentAnalysis.recommendations?.[0]?.title || 'MoodTune Pick',
    tags: currentAnalysis.tags,
    genres: currentAnalysis.genres,
    paletteMood: currentAnalysis.paletteMood,
    paletteLabel: currentAnalysis.paletteLabel,
    recommendations: currentAnalysis.recommendations,
    detailMoodKeys: currentAnalysis.detailMoodKeys || [],
    storyCaption: currentAnalysis.storyCaption,
    savedAt: new Date().toLocaleString('ko-KR'),
    image: currentImageDataUrl,
    toneText: currentAnalysis.toneText
  });
  setHistory(items.slice(0, 24));
  renderHistory();
  switchTab('collection');
  alert('컬렉션에 담아뒀어.');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawMultilineText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const words = String(text).split(' ');
  let line = '';
  let lineCount = 0;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = `${line}${words[i]} `;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
      line = `${words[i]} `;
      lineCount += 1;
      if (lineCount >= maxLines - 1) break;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, y + lineCount * lineHeight);
}

async function createStoryImage(payload) {
  const ratio = settings.storyRatio || '9:16';
  const isFeed = ratio === '4:5';
  const width = 1080;
  const height = isFeed ? 1350 : 1920;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const gradients = {
    dreamy: ['#080916', '#4c1d95', '#ec4899'],
    warm: ['#160a08', '#f97316', '#fb7185'],
    cool: ['#050816', '#1d4ed8', '#22d3ee'],
    dark: ['#030712', '#1e1b4b', '#6d28d9'],
    vivid: ['#0f172a', '#7c3aed', '#22d3ee'],
    nature: ['#042f2e', '#166534', '#14b8a6']
  };
  const colors = gradients[payload.paletteMood] || gradients.dreamy;
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, colors[0]);
  bg.addColorStop(0.55, colors[1]);
  bg.addColorStop(1, colors[2]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.78, height * 0.16, 0, width * 0.78, height * 0.16, 420);
  glow.addColorStop(0, 'rgba(255,255,255,0.14)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const frameX = 36;
  const frameY = 30;
  const frameW = width - 72;
  const frameH = height - 60;
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  roundRect(ctx, frameX, frameY, frameW, frameH, 56);
  ctx.fill();

  const img = await loadImage(payload.image);
  const imageX = 82;
  const imageY = isFeed ? 84 : 136;
  const imageW = width - 164;
  const imageH = isFeed ? 440 : 620;

  // background fill for odd aspect ratios
  ctx.save();
  roundRect(ctx, imageX, imageY, imageW, imageH, 44);
  ctx.clip();
  const coverScale = Math.max(imageW / img.width, imageH / img.height);
  const coverW = img.width * coverScale;
  const coverH = img.height * coverScale;
  ctx.globalAlpha = 0.28;
  ctx.drawImage(img, imageX + (imageW - coverW) / 2, imageY + (imageH - coverH) / 2, coverW, coverH);
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(imageX, imageY, imageW, imageH);

  const containScale = Math.min(imageW / img.width, imageH / img.height);
  const drawW = img.width * containScale;
  const drawH = img.height * containScale;
  ctx.drawImage(img, imageX + (imageW - drawW) / 2, imageY + (imageH - drawH) / 2, drawW, drawH);
  ctx.restore();

  const titleY = imageY + imageH + (isFeed ? 64 : 84);
  const caption = payload.storyCaption || (STORY_LINES[payload.paletteMood]?.[0] || '오래 남을 것 같은 장면');
  ctx.fillStyle = 'rgba(255,255,255,0.98)';
  ctx.font = `700 ${isFeed ? 44 : 52}px Inter, Apple SD Gothic Neo, sans-serif`;
  drawMultilineText(ctx, caption, 92, titleY, width - 184, isFeed ? 54 : 62, 2);

  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = `600 ${isFeed ? 20 : 24}px Inter, Apple SD Gothic Neo, sans-serif`;
  const subtitle = `${(payload.detailMoodKeys || []).slice(0, 2).map((key) => DETAIL_MOOD_LABELS[key] || key).join(' · ') || payload.paletteLabel}`;
  ctx.fillText(subtitle, 92, titleY + (isFeed ? 86 : 104));

  let chipX = 92;
  const chipY = titleY + (isFeed ? 146 : 182);
  ctx.font = `600 ${isFeed ? 18 : 23}px Inter, Apple SD Gothic Neo, sans-serif`;
  payload.tags.slice(0, isFeed ? 3 : 4).forEach((tag) => {
    const chipW = ctx.measureText(tag).width + 38;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, chipX, chipY - 28, chipW, 46, 23);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(tag, chipX + 19, chipY);
    chipX += chipW + 12;
  });

  const topTracks = payload.recommendations.slice(0, isFeed ? 3 : 4);
  const panelY = isFeed ? 838 : 1228;
  const panelH = isFeed ? 420 : 520;
  ctx.fillStyle = 'rgba(6,10,22,0.32)';
  roundRect(ctx, 82, panelY, width - 164, panelH, 42);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${isFeed ? 26 : 30}px Inter, Apple SD Gothic Neo, sans-serif`;
  ctx.fillText('오늘의 플레이리스트', 118, panelY + 58);

  topTracks.forEach((track, index) => {
    const rowGap = isFeed ? 104 : 108;
    const baseY = panelY + 118 + index * rowGap;
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    roundRect(ctx, 118, baseY - 38, 56, 56, 22);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${isFeed ? 24 : 28}px Inter, Apple SD Gothic Neo, sans-serif`;
    ctx.fillText(String(index + 1), 138, baseY - 4);

    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${isFeed ? 24 : 32}px Inter, Apple SD Gothic Neo, sans-serif`;
    drawMultilineText(ctx, track.title, 214, baseY - 8, width - 400, isFeed ? 28 : 34, 1);
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = `500 ${isFeed ? 18 : 21}px Inter, Apple SD Gothic Neo, sans-serif`;
    drawMultilineText(ctx, `${track.artist} · ${track.genre}`, 214, baseY + 22, width - 400, 22, 1);
  });

  return canvas.toDataURL('image/png');
}

async function saveStoryFromPayload(payload) {
  if (!payload?.image) {
    alert('사진이랑 음악부터 준비해줘.');
    return;
  }
  const url = await createStoryImage(payload);
  const link = document.createElement('a');
  link.href = url;
  link.download = `moodtune-story-${Date.now()}.png`;
  link.click();
}

function switchTab(tab) {
  document.querySelectorAll('.screen').forEach((screen) => {
    screen.classList.toggle('active', screen.id === `screen-${tab}`);
  });
  document.querySelectorAll('.tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
}

imageInputEl.addEventListener('change', (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentImageDataUrl = reader.result;
    previewImageEl.src = currentImageDataUrl;
    previewImageEl.onload = () => {
      previewWrapEl.classList.remove('empty');
      currentAnalysis = null;
      setMoodTags(['사진 준비 완료', '무드 대기']);
      toneSummaryEl.textContent = '사진이 준비됐어. 마음에 드는 장르를 고르고 음악을 찾아봐.';
      recommendationsEl.className = 'recommendations empty-list';
      recommendationsEl.innerHTML = '<p>이 장면이 어떤 노래를 만나게 될지 기다리고 있어.</p>';
      closeInlinePlayer();
    };
  };
  reader.readAsDataURL(file);
});

document.getElementById('analyzeBtn').addEventListener('click', analyzeCurrentImage);
document.getElementById('saveBtn').addEventListener('click', saveCurrent);
recommendationsEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action="play"]');
  if (!button || !currentAnalysis) return;
  const track = currentAnalysis.recommendations?.[Number(button.dataset.index)];
  openInlinePlayer(track, currentAnalysis);
});
document.getElementById('closePlayerBtn').addEventListener('click', closeInlinePlayer);

document.getElementById('shareStoryBtn').addEventListener('click', async () => {
  if (!currentAnalysis || !currentImageDataUrl) {
    alert('먼저 음악을 찾아줘.');
    return;
  }
  await saveStoryFromPayload({ ...currentAnalysis, image: currentImageDataUrl });
});
document.getElementById('clearHistory').addEventListener('click', () => {
  localStorage.removeItem('moodtune-history');
  renderHistory();
});
document.getElementById('clearGenres').addEventListener('click', () => {
  selectedGenres = new Set([settings.defaultGenre || 'Lo-fi']);
  initGenres();
});
document.getElementById('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('moodtune-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  syncThemeUI();
});
themeModeBtn.addEventListener('click', () => document.getElementById('themeToggle').click());
defaultGenreSelect.addEventListener('change', (e) => {
  settings.defaultGenre = e.target.value;
  saveSettings();
});
storyRatioSelect.addEventListener('change', (e) => {
  settings.storyRatio = e.target.value;
  saveSettings();
});
document.querySelectorAll('.tab').forEach((tab) => tab.addEventListener('click', () => switchTab(tab.dataset.tab)));

historyListEl.addEventListener('click', async (event) => {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const id = target.dataset.id;
  const items = getHistory();
  const item = items.find((entry) => entry.id === id);
  if (!item) return;
  if (target.dataset.action === 'delete') {
    setHistory(items.filter((entry) => entry.id !== id));
    renderHistory();
    return;
  }
  if (target.dataset.action === 'story') {
    await saveStoryFromPayload(item);
    return;
  }
  if (target.dataset.action === 'play') {
    const track = item.recommendations?.[0];
    if (track) {
      loadSavedItem(item);
      openInlinePlayer(track, item);
    }
    return;
  }
  if (target.dataset.action === 'open') {
    loadSavedItem(item);
  }
});

if (localStorage.getItem('moodtune-theme') === 'light') {
  document.body.classList.add('light');
}

initSettings();
initGenres();
setMoodTags(['사진을 기다리는 중']);
renderHistory();
syncThemeUI();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js?v=9').catch(() => {}));
}

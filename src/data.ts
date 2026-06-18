import { DayItinerary, FlightInfo, Accommodation, EmergencyContact } from './types';

export const flightList: FlightInfo[] = [
  {
    id: 'F1',
    carrier: '瑞士國際航空 Swiss International Air Lines',
    flightNo: 'LX139',
    departure: '香港 HKG',
    arrival: '蘇黎世 ZRH',
    depTime: '23:05',
    arrTime: '06:10',
    status: '已確認'
  },
  {
    id: 'F2',
    carrier: '瑞士國際航空 Swiss International Air Lines',
    flightNo: 'LX316',
    departure: '蘇黎世 ZRH',
    arrival: '倫敦希斯洛 LHR',
    depTime: '07:05',
    arrTime: '07:55',
    status: '已確認'
  },
  {
    id: 'F3',
    carrier: '瑞安航空 Ryanair',
    flightNo: 'FR5967',
    departure: '倫敦斯坦斯特德 STN',
    arrival: '杜布羅夫尼克 DBV',
    depTime: '16:30',
    arrTime: '20:05',
    status: '已確認'
  },
  {
    id: 'F4',
    carrier: '易捷航空 easyJet',
    flightNo: 'EZY3326',
    departure: '布拉格 PRG',
    arrival: '愛丁堡 EDI',
    depTime: '17:10',
    arrTime: '18:35',
    status: '已確認'
  },
  {
    id: 'F5',
    carrier: '瑞安航空 Ryanair UK',
    flightNo: 'RK8604',
    departure: '愛丁堡 EDI',
    arrival: '倫敦斯坦斯特德 STN',
    depTime: '18:35',
    arrTime: '20:00',
    status: '已確認'
  },
  {
    id: 'F6',
    carrier: '瑞士國際航空 Swiss International Air Lines',
    flightNo: 'LX327',
    departure: '倫敦希斯洛 LHR',
    arrival: '蘇黎世 ZRH',
    depTime: '18:40',
    arrTime: '21:25',
    status: '已確認'
  },
  {
    id: 'F7',
    carrier: '瑞士國際航空 Swiss International Air Lines',
    flightNo: 'LX138',
    departure: '蘇黎世 ZRH',
    arrival: '香港 HKG',
    depTime: '22:40',
    arrTime: '16:40 +1',
    status: '已確認'
  },
  {
    id: 'F8',
    carrier: '夜車 EN1272 EuroNight',
    flightNo: 'EN1272',
    departure: '奧斯塔里耶 Ostarije',
    arrival: '維也納 Wien Hbf',
    depTime: '23:57',
    arrTime: '09:23',
    status: '已確認'
  }
];

export const accommodationList: Accommodation[] = [
  {
    id: 'H1',
    city: '科爾切斯特 Colchester',
    hotelName: 'Colchester 住宿',
    hotelEnglishName: 'Colchester CO4 6FA',
    phone: '無',
    address: 'Colchester CO4 6FA, United Kingdom',
    dates: '7/29 - 8/2 (4晚)'
  },
  {
    id: 'H2',
    city: '杜布羅夫尼克 Dubrovnik',
    hotelName: 'Kono 民宿',
    hotelEnglishName: 'Guest House Kono',
    phone: '無',
    address: '杜布羅夫尼克、Dubrovacko-neretvanska zupanija、克羅埃西亞',
    dates: '8/2 - 8/4 (2晚) €425'
  },
  {
    id: 'H3',
    city: '斯普利特 Split',
    hotelName: '克爾卡國家公園旁自然幽密別墅',
    hotelEnglishName: 'Peaceful house in nature nearby National Park Krka',
    phone: '+385 91 155 8488',
    address: '5 Malenice, 22324 Bristane, 克羅埃西亞 (GPS: N 043°52.301, E 15°59.739)',
    dates: '8/4 - 8/5 (1晚)'
  },
  {
    id: 'H4',
    city: '十六湖 Plitvice',
    hotelName: 'Lov&Mar 公寓',
    hotelEnglishName: 'Lov&Mar apartment',
    phone: '+385 98 321 254',
    address: '65 Cvitovic, 47240 Cvitović, FA, Croatia (GPS: N 045°8.303, E 15°35.538)',
    dates: '8/5 - 8/6 (1晚)'
  },
  {
    id: 'H5',
    city: '十六湖 Plitvice',
    hotelName: '帕特里夏單間公寓 #2',
    hotelEnglishName: 'Studio apartmani Patricia (2+2) #2',
    phone: '無',
    address: 'Smoljanac 26, Smoljanac, Ličko-senjska županija 53231, Croatia',
    dates: '8/6 - 8/8 (2晚)'
  },
  {
    id: 'H6',
    city: '夜車 Train',
    hotelName: '火車睡 臥舖車廂 EN1272',
    hotelEnglishName: 'Night Train Sleeper (Ostarije to Wien Hbf)',
    phone: '無',
    address: 'Ostarije -> Wien Hbf, €240',
    dates: '8/9 (1晚)'
  },
  {
    id: 'H7',
    city: '維也納 Vienna',
    hotelName: '週末酒店',
    hotelEnglishName: 'Hotel The Weekend',
    phone: '+43 1 523 69 89 0',
    address: 'Halbgasse 3-5, 07. Neubau, Wien, Österreich, 1070',
    dates: '8/9 - 8/11 (2晚)'
  },
  {
    id: 'H8',
    city: '庫倫洛夫 Cesky Krumlov',
    hotelName: '教堂公寓',
    hotelEnglishName: 'Church Apartments',
    phone: '+420 734 300 926',
    address: 'Kostelni 168, 捷克克魯姆洛夫, 38101, 捷克共和國 (GPS: N 048°48.597, E 14°18.898)',
    dates: '8/11 - 8/12 (1晚)'
  },
  {
    id: 'H9',
    city: '布拉格 Prague',
    hotelName: '布拉格皇家酒店',
    hotelEnglishName: 'Hotel Royal Prague',
    phone: '+420 296 686 911',
    address: 'Thamova 688/36, 布拉格, 186 00, 捷克共和國 (GPS: N 050°5.671, E 14°27.099)',
    dates: '8/12 - 8/14 (2晚)'
  },
  {
    id: 'H10',
    city: '愛丁堡 Edinburgh',
    hotelName: '愛丁堡住宿',
    hotelEnglishName: 'Edinburgh Accommodation',
    phone: '無',
    address: 'Edinburgh, Scotland, UK',
    dates: '8/14 - 8/15 (1晚)'
  },
  {
    id: 'H11',
    city: '高地 Highlands',
    hotelName: '高地團包含住宿',
    hotelEnglishName: 'Highlands Tour Included Accommodation',
    phone: '無',
    address: 'Highlands, Scotland, UK',
    dates: '8/15 - 8/18 (2晚 包括在3日團內)'
  },
  {
    id: 'H12',
    city: '愛丁堡 Edinburgh',
    hotelName: '愛丁堡住宿 (回程)',
    hotelEnglishName: 'Edinburgh Accommodation (Return)',
    phone: '無',
    address: 'Edinburgh, Scotland, UK',
    dates: '8/18 - 8/19 (1晚)'
  },
  {
    id: 'H13',
    city: '科爾切斯特 Colchester',
    hotelName: 'Colchester 住宿 (回程)',
    hotelEnglishName: 'Colchester CO4 6FA',
    phone: '無',
    address: 'Colchester CO4 6FA, UK',
    dates: '8/19 - 8/21 (2晚)'
  }
];

export const emergencyContacts: EmergencyContact[] = [
  {
    country: '英國 United Kingdom',
    police: '999 (或 101 非緊急)',
    medical: '999 (或 111 非緊急)',
    roadside: '+44 800 824 772 (AA 救援)',
    embassy: '+44 20 7881 2650 (台北代表處)'
  },
  {
    country: '捷克 Czech Republic',
    police: '158 (或 112 歐洲通用)',
    medical: '155',
    roadside: '+420 1240 (UAMK)',
    embassy: '+420 235 311 223 (台北代表處)'
  },
  {
    country: '奧地利 Austria',
    police: '133 (或 112 歐洲通用)',
    medical: '144',
    roadside: '+43 120 (ÖAMTC)',
    embassy: '+43 1 512 4513 (台北代表處)'
  },
  {
    country: '克羅地亞 Croatia',
    police: '192 (或 112 歐洲通用)',
    medical: '194',
    roadside: '+385 1 1987 (HAK)',
    embassy: '+385 1 4875 140 (駐克羅埃西亞組)'
  }
];

export const itineraryData: DayItinerary[] = [
  {
    dayNumber: 1,
    dateStr: '06/18',
    dayOfWeek: '週四',
    location: '倫敦 London',
    region: '英國 England',
    weather: { temp: 22, icon: 'cloudy', desc: '微風舒適，多雲時晴' },
    attractions: [
      {
        id: 'att-1-1',
        name: '倫敦希斯洛國際機場',
        englishName: 'London Heathrow Airport',
        timeSlot: '19:15 - 20:30',
        tags: ['機場抵達', '英倫序幕'],
        description: '抵達大英帝國首善之都倫敦，也是本次跨越25天中歐與英倫夢幻旅程的起點。希斯洛機場是全球最繁忙的航空樞紐之一。下機後由導遊協助辦理入境手續、快速提領行李，並安排尊榮舒適的私人包車直達位於奢華騎士橋區的五星級千禧尊貴酒店。途中車窗外會掠過經典的倫敦街景，黑計程車與紅色雙層巴士交織出不凡的英倫之夜，導遊將於車上提供當地的SIM卡啟用與倫敦交通必備的牡蠣卡(Oyster Card)設定教學，協助您快速融入英式的精緻步調。',
        imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'London Heathrow Airport Terminal 2'
      },
      {
        id: 'att-1-2',
        name: '騎士橋區散策與精緻夜宵',
        englishName: 'Knightsbridge Evening Walk',
        timeSlot: '21:00 - 22:30',
        tags: ['攝影熱點', '高尚社區'],
        description: '在英倫首夜，帶您在極具品味的騎士橋高級住宅區漫步。這裡緊鄰經典的哈洛德百貨(Harrods)，夜晚建築表面點亮上萬盞鵝黃燈泡，散發猶如皇宮般的奢華氣場。沿著典雅的 Sloane Street 步行，沿途多是維多利亞風格的紅磚洋房，微風中帶著英式庭園的花香。這時氣候最是乾爽宜人。最後，我們在極受在地人推薦的經典小酒館享用熱騰騰的英式手工肉派與佐以傳統英式麥酒(Ale)的輕食。為您洗去旅途疲憊，用悠閒優雅的方式宣告這場偉大旅行的開端。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Knightsbridge London'
      }
    ]
  },
  {
    dayNumber: 2,
    dateStr: '06/19',
    dayOfWeek: '週五',
    location: '倫敦 London',
    region: '英國 England',
    weather: { temp: 23, icon: 'sunny', desc: '陽光舒爽，適合漫步' },
    attractions: [
      {
        id: 'att-2-1',
        name: '西敏寺與大笨鐘',
        englishName: 'Westminster Abbey & Big Ben',
        timeSlot: '09:00 - 12:00',
        tags: ['需預約', '必訪景點', '攝影熱點'],
        description: '雄偉的西敏寺自公元 1066 年以來便是歷代英王加冕與舉行皇家婚禮（如威廉王子與凱特王妃）的聖殿，更是牛頓、達爾文等無數巨擘的長眠之地。我們安排清晨入內，在人潮最少之時觀賞精巧的哥德式穹頂與宏偉的亨利七世禮拜堂。隨後走出教堂，高聳 96 公尺的大笨鐘(Elizabeth Tower)就在泰晤士河畔巍峨佇立，其獨特的仿歌德式新古典主義風格與穩重鐘聲，百年來完美界定了大不列顛的帝國象徵。導遊將帶您前往西敏橋中段的隱密攝影角度，避開擁擠人潮，拍下與紅巴士、大笨鐘交融的最佳寫真。',
        imageUrl: 'https://images.unsplash.com/photo-1505761671935-60b3a7424bab?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Westminster Abbey London'
      },
      {
        id: 'att-2-2',
        name: '考文特花園與英式經典炸魚薯條',
        englishName: 'Covent Garden & Traditional Fish & Chips',
        timeSlot: '12:30 - 15:00',
        tags: ['必吃美食', '市集挖寶'],
        description: '考文特花園由舊時的蔬菜水果市集蛻變為當今充滿英倫新舊風貌的創意殿堂。挑高的鐵鑄玻璃天棚下充斥著悠揚的街頭古典樂提琴聲、精緻工藝品攤位以及獨特的手工皮件小店。午餐安排在市集內擁有近百年歷史的經典餐館，品嚐最道地的英式炸魚薯條：嚴選現捕大西洋厚切鱈魚，以特製黑啤酒麵糊炸至金黃酥脆，外殼鬆化無比，魚肉鮮嫩多汁，佐以手工豌豆泥與大麥醋，讓您顛覆對英國食物的刻板印象。飯後可漫步於 Neal\'s Yard 這個五彩繽紛的隱秘巷弄，這裡深受歐洲文青與時尚人士熱愛，是絕佳的拍照打卡點。',
        imageUrl: 'https://images.unsplash.com/photo-1534085473010-3bd51577e025?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Covent Garden London'
      }
    ]
  },
  {
    dayNumber: 3,
    dateStr: '06/20',
    dayOfWeek: '週六',
    location: '倫敦 London',
    region: '英國 England',
    weather: { temp: 24, icon: 'sunny', desc: '萬里無雲，晴朗無風' },
    attractions: [
      {
        id: 'att-3-1',
        name: '大英博物館 探索世界文明寶藏',
        englishName: 'The British Museum',
        timeSlot: '09:00 - 12:30',
        tags: ['必訪景點', '攝影熱點'],
        description: '大英博物館是全球歷史最悠久、規模最宏偉的綜合性博物館，收藏高達八百多萬件來自世界各地的珍貴遺產。一走進中庭，由大師 Norman Foster 設計的大中庭(Great Court)擁有高挑奇幻的玻璃網狀穹頂，陽光灑落猶如未來神殿，是不可錯過的攝影巨作。導遊將帶領您進行精準的「大師黃金導覽」，直奔館內三大鎮館之寶：解密古埃及聖書體文字的羅塞塔石碑、令人肅然起敬的復活節島石像，以及帕德嫩神廟的雅典娜雕刻，以精采的人文故事讓歷史在您眼前躍然紙上，省去在如迷宮般的展館迷路的困擾。',
        imageUrl: 'https://images.unsplash.com/photo-1572953142332-1be13f66a91b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'The British Museum London'
      },
      {
        id: 'att-3-2',
        name: '倫敦塔橋與泰晤士河南岸日落漫步',
        englishName: 'Tower Bridge & South Bank Sunset Walk',
        timeSlot: '15:30 - 18:30',
        tags: ['攝影熱點', '夕陽美景'],
        description: '擁有雙塔歌德外觀的倫敦塔橋橫跨泰晤士河，是倫敦極富戲劇張力的工業時代傑作。我們將帶您登上塔橋上的景觀懸空步道，體驗踩在透明玻璃上方俯瞰倫敦橋與往來船隻的震撼美景。隨後，漫步至充滿藝文活力的泰晤士河南岸(South Bank)，這裡一側是現代化的市政廳，另一側則是巍峨的千年防禦堡壘倫敦塔。夕陽西下時，整條泰晤士河染上燦爛玫瑰金色，伴著街頭藝人慵懶的爵士樂合奏，在微涼晚風中，細品融合歷史與當代、保守與前衛的倫敦獨有魅力。',
        imageUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ca1ad?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Tower Bridge London'
      }
    ]
  },
  {
    dayNumber: 4,
    dateStr: '06/21',
    dayOfWeek: '週日',
    location: '牛津 Oxford',
    region: '英國 England',
    weather: { temp: 21, icon: 'cloudy', desc: '舒適多雲，溫差稍大' },
    attractions: [
      {
        id: 'att-4-1',
        name: '牛津大學基督堂學院',
        englishName: 'Christ Church College Oxford',
        timeSlot: '10:00 - 12:30',
        tags: ['需預約', '必訪景點'],
        description: '牛津大學是全英語世界歷史最悠久的高等學府，其濃厚的學院氛圍與夢幻尖塔建築深深吸引無數旅人。基督堂學院是牛津最華麗、也是最大的學院，更是哈利波特霍格華茲魔法學校「大禮堂(Great Hall)」的實景靈感來源。當您走入大會堂，看著兩側斑駁的歷史肖像壁畫與古典木製吊頂，彷彿能見到小魔法師們在微光中交談。這裡還誕生了多達十三位英國首相，底蘊無比深厚。導遊將深入解說牛津特有的學院制度、獨特的「划船對決」歷史以及愛麗絲夢遊仙境作者在此執教的奇趣往事。',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Christ Church Oxford'
      },
      {
        id: 'att-4-2',
        name: '瑞德克里夫圓頂與博德利圖書館',
        englishName: 'Radcliffe Camera & Bodleian Library',
        timeSlot: '14:00 - 16:30',
        tags: ['攝影熱點', '學術殿堂'],
        description: '圓形的瑞德克里夫圓頂是一座極具巴洛克宏偉美感的文藝復興式讀書室，為牛津大學的標誌性地標。它與古典宏偉的博德利圖書館相連，後者也是全歐洲最古老的公共圖書館之一，藏書豐富到英國出版的每本書籍都必須送一份至此保留。在此徐行，腳步踩在略帶苔蘚的鵝卵石街道，兩旁是由金色科茲窩石所砌成的學術高牆，空氣中散發著陳舊紙張與濃郁濃縮咖啡的美妙香氣。午後陽光斜照在圓頂浮雕上，正是按下快門記錄英倫知性遺產的絕佳契機。',
        imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Radcliffe Camera Oxford'
      }
    ]
  },
  {
    dayNumber: 5,
    dateStr: '06/22',
    dayOfWeek: '週一',
    location: '巴斯 Bath',
    region: '英國 England',
    weather: { temp: 22, icon: 'sunny', desc: '陽光明媚，微涼乾爽' },
    attractions: [
      {
        id: 'att-5-1',
        name: '巨石陣 追尋太古新石器之謎',
        englishName: 'Stonehenge',
        timeSlot: '09:30 - 12:00',
        tags: ['必訪景點', '神秘遺產'],
        description: '聳立在沙利斯伯利平原上的巨石陣是人類文明史上最令人困惑又著迷的遺蹟之一。這些重達數十噸的藍砂石和薩森石約在公元前 3000 年由新石器時代先民所立，至今其搬運方式、準確的夏至春分對齊太陽軌跡功能等，依然壟罩在神話、德魯伊傳說與科學辯論的迷霧中。站在這片無垠的翠綠草原，親眼看著沉默的巨石群在晨曦中拔地而起，風聲在大石間呼嘯，其古老與神聖感將給您帶來無可比擬的心靈震撼。導遊將帶領您繞行最佳視角，為您解構星象排列與大石搬遷的最新科學解答。',
        imageUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Stonehenge'
      },
      {
        id: 'att-5-2',
        name: '巴斯羅馬浴場與普爾特尼三拱橋',
        englishName: 'Roman Baths & Pulteney Bridge',
        timeSlot: '13:30 - 16:30',
        tags: ['需預約', '必訪景點'],
        description: '巴斯是英國唯一名列世界文化遺產的整座城市，完好保留了古羅馬時期的溫泉浴場和喬治王時期的優雅蜜糖色建築。羅馬浴場建於公元 70 年左右，地下天然溫泉源源不絕湧出，裊裊熱氣中，倒映著古羅馬神殿的遺蹟雕像，極具魔幻寫實感。浴場參觀完後，散步至雅芳河畔的普爾特尼橋(Pulteney Bridge)，這座建於18世紀的古典三拱橋奇特之處在於兩側蓋滿了精緻的茶館小店，橋下的階梯式水堰形成優美的銀白色弧形水幕，是古典文學作家珍奧斯汀生活和創作的舞台，值得在此品嚐英式經典下午茶度過精緻美好的午後。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'The Roman Baths Bath'
      }
    ]
  },
  {
    dayNumber: 6,
    dateStr: '06/23',
    dayOfWeek: '週二',
    location: '愛丁堡 Edinburgh',
    region: '蘇格蘭 Scotland',
    weather: { temp: 18, icon: 'windy', desc: '秋意漸濃，風力稍大' },
    attractions: [
      {
        id: 'att-6-1',
        name: '高超奢華的東岸沿海火車',
        englishName: 'LNER Coastal Scenic Rail Journey',
        timeSlot: '09:00 - 13:30',
        tags: ['攝影熱點', '景觀列車'],
        description: '搭乘英國著名的東海岸景觀高鐵 LNER 自倫敦國王十字車站(King\'s Cross)出發，一路北上前往蘇格蘭古都愛丁堡。火車穿過約克郡的平疇綠野後，最精華的路段在於靠近 Northumberland 與蘇格蘭國界之處——鐵路緊緊依偎著波瀾壯闊的北海，沿線能從懸崖頂端俯瞰深藍色浪花拍擊黑礁石，並能遠眺神祕的島嶼島堡和海鳥，彷彿飛馳在海面上。導遊為您安排一等座觀景大車窗座位，配上香濃的熱英式紅茶，讓陸地交通本身昇華為震撼人心的移動式美學盛宴。',
        imageUrl: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'London Kings Cross Station'
      },
      {
        id: 'att-6-2',
        name: '皇家哩大道 蘇格蘭古風首夜',
        englishName: 'The Royal Mile Evening Walk',
        timeSlot: '15:00 - 18:30',
        tags: ['必吃美食', '歷史探險'],
        description: '從愛丁堡威瓦利車站(Waverley)出站，空氣瞬間變得清涼且帶著高地森林的氣味。皇家哩大道是愛丁堡舊城最精華的靈魂脊骨，兩側盡是堅固黝黑的火山岩中世紀老樓（又稱 Close 窄巷），充滿哥德式的奇幻高聳與神祕感。不時傳來身穿傳統格紋Ｋilt短裙的風笛手，吹奏著蒼涼卻悠揚的古老高地歌謠，讓人瞬間掉入歷史時光。導遊將帶領您跨入數個幽暗神祕的石拱門窄巷，講述愛丁堡昔日的地下幽靈傳奇，最後在百年酒吧品嚐極具代表性的蘇格蘭哈吉斯(Haggis)肉餡配威士忌淋醬。',
        imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'The Royal Mile Edinburgh'
      }
    ]
  },
  {
    dayNumber: 7,
    dateStr: '06/24',
    dayOfWeek: '週三',
    location: '愛丁堡 Edinburgh',
    region: '蘇格蘭 Scotland',
    weather: { temp: 19, icon: 'cloudy', desc: '氣溫涼爽，多雲偶飄雨' },
    attractions: [
      {
        id: 'att-7-1',
        name: '愛丁堡城堡 聳立懸崖的帝王之盾',
        englishName: 'Edinburgh Castle',
        timeSlot: '09:00 - 12:30',
        tags: ['需預約', '必訪景點'],
        description: '高高聳立在廢棄死火山「城堡岩(Castle Rock)」之巔的愛丁堡城堡，是蘇格蘭絕對的神聖軍事堡壘與主權遺產。它三面皆是筆直萬丈的黑火山岩崖壁，唯有一條石路引向皇家哩大道。館內珍藏著高貴的「命運之石(Stone of Scone)」以及全英國最古老的皇冠珠寶。在導遊精彩的歷史細說中，您可以了解蘇格蘭與英格蘭數百年間的愛恨情仇。同時，當大砲在每天下午一點準時鳴放「One O\'Clock Gun」時，震耳欲聾的煙硝與聲響將帶您重回金戈鐵馬的冷兵器防衛時代。從古堡露台還可以360度俯瞰新舊城區與福斯灣。',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Edinburgh Castle'
      },
      {
        id: 'att-7-2',
        name: '卡爾頓山 希臘神殿與完美的愛丁堡全景',
        englishName: 'Calton Hill Sunset Viewpoint',
        timeSlot: '16:00 - 18:30',
        tags: ['攝影熱點', '夕陽美景'],
        description: '卡爾頓山位於新城區的東端，是一處草木扶疏、充滿新古典主義雅典精神的優雅山丘。山頂矗立著未完工的「國家紀念碑(National Monument)」，其巨大的愛奧尼亞式希臘石柱在夕陽下透出雅典衛城般的滄桑與崇高美。這裡被公認為拍攝愛丁堡古堡和一整片黑灰色舊城天際線的最佳取景地。當夕陽逐漸西墜，落日餘暉穿透遠方山影與海灣水面，為這座滿是煙煤色和玄武岩的古老哥德之城染上一層神秘而淒美的玫瑰暗色，微風拂面，是愛丁堡最浪漫、最撫慰人心的一刻。',
        imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Calton Hill Edinburgh'
      }
    ]
  },
  {
    dayNumber: 8,
    dateStr: '06/25',
    dayOfWeek: '週四',
    location: '愛丁堡 Edinburgh',
    region: '蘇格蘭 Scotland',
    weather: { temp: 17, icon: 'windy', desc: '海風偏冷，注意保暖' },
    attractions: [
      {
        id: 'att-8-1',
        name: '荷里路德宮 蘇格蘭瑪麗女王的華麗與悲歌',
        englishName: 'Palace of Holyroodhouse',
        timeSlot: '09:30 - 12:30',
        tags: ['需預約', '皇家足跡'],
        description: '坐落在皇家哩大道終點的荷里路德宮，是英女王在蘇格蘭的正式官邸，至今仍用於國家禮儀活動。它是文藝復興式優雅宮殿，更因「蘇格蘭悲情女王」瑪麗一世在此生活、並目睹秘書被夫婿刺殺於其閨房而蒙上一層神祕傳奇。我們在皇家侍衛看守下入內，探索古典精美的國王寢宮、鋪滿巴洛克壁毯的畫廊，以及靜謐崩毀的12世紀荷里路德修道院廢墟。修道院高聳無頂的天幕與斷垣殘壁上爬滿翠綠常春藤，是愛丁堡極具廢墟美學歷史感的角落。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Palace of Holyroodhouse'
      },
      {
        id: 'att-8-2',
        name: '亞瑟王座 雄踞高處的火山荒野徒步',
        englishName: 'Arthurs Seat Wilderness Hike',
        timeSlot: '14:30 - 17:30',
        tags: ['攝影熱點', '荒野徒步'],
        description: '亞瑟王座是在地質學上與愛丁堡城堡系出同源的巨大死火山。高度約 251 公尺，雖然在城邊，卻擁有一整片未經人工雕琢的遼闊蘇格蘭高地荒野景觀。我們踏上平緩安全的黃石與草甸山徑，沿途能看著野杜鵑在灰岩夾縫中綻放。登頂時風力猛烈，然而居高臨下的360度視野卻開闊到極致：愛丁堡古堡、格魯吉亞新城區、漫長而遼闊的福斯灣與遠方隱約的高地群山盡收眼底。這份蒼茫而狂野的自然力量，正是蘇格蘭高地靈魂的最佳寫照。',
        imageUrl: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Arthurs Seat Edinburgh'
      }
    ]
  },
  {
    dayNumber: 9,
    dateStr: '06/26',
    dayOfWeek: '週五',
    location: '高地 Highlands',
    region: '蘇格蘭 Scotland',
    weather: { temp: 16, icon: 'rainy', desc: '陣雨頻繁，瀰漫高原霧氣' },
    attractions: [
      {
        id: 'att-9-1',
        name: '格倫科峽谷 淚之谷的悲壯之美',
        englishName: 'Glencoe Valley Great Glen',
        timeSlot: '09:00 - 12:00',
        tags: ['必訪景點', '攝影熱點'],
        description: '格倫科峽谷是蘇格蘭高地最震撼、也最具代表性的火山地貌峽谷。兩側巍峨如巨人屏障的「三姐妹山」巨石嶙峋，常年被濃霧籠罩，數百條細銀線瀑布自雲霧深處奔瀉而下，充滿史詩奇幻與蒼涼感（也是電影《007空降危機》與《哈利波特》拍攝地）。1692年這裡曾發生慘烈的麥克唐納家族大屠殺慘案，因此又被譽為悲傷哀泣的「淚之谷」。當您站在鋪滿棕褐色苔原的谷底，聆聽高地山嵐在峭壁中發出的呼嘯，這份孤絕傲世、完全不隨人間風俗動搖的狂野大自然神作，必將深深震撼您的心靈。',
        imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Glencoe Valley Scotland'
      },
      {
        id: 'att-9-2',
        name: '尼斯湖 神秘的水怪巨淵與厄克特城堡',
        englishName: 'Loch Ness & Urquhart Castle',
        timeSlot: '14:00 - 17:00',
        tags: ['神秘遺跡', '遊船體驗'],
        description: '深邃、冰冷且因泥炭土而呈现曜石般深黑色的尼斯湖，是全英國儲水量最大的神祕湖泊。我們將搭乘舒適的遊船航行於湖水之上，探測儀顯示的水下裂谷深達數百公尺，充滿巨型神祕水怪傳說的重重謎團。在湖畔一角，兀自佇立著已有近千年歷史的厄克特城堡(Urquhart Castle)斷垣殘壁。這座中世紀古堡在詹姆士黨戰爭中被故意摧毀以防落入敵手，如今在蔚藍湖光山色中獨特殘破、蒼茫寂寥，站在斑駁的格蘭特塔頂端，凝視尼斯湖的一汪碧水，高地的歷史風雲彷彿就在波幅間輕輕搖晃。',
        imageUrl: 'https://images.unsplash.com/photo-1534085473010-3bd51577e025?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Urquhart Castle Loch Ness'
      }
    ]
  },
  {
    dayNumber: 10,
    dateStr: '06/27',
    dayOfWeek: '週六',
    location: '愛丁堡 Edinburgh',
    region: '蘇格蘭 Scotland',
    weather: { temp: 19, icon: 'sunny', desc: '陽光重現，和風宜人' },
    attractions: [
      {
        id: 'att-10-1',
        name: '聖安德魯斯 寂靜海畔的高爾夫神聖發源地',
        englishName: 'St Andrews Seafront Ruins',
        timeSlot: '10:00 - 13:30',
        tags: ['必訪景點', '海岸探險'],
        description: '位於法夫半島海岸的聖安德魯斯是高爾夫運動的祖庭，擁有全世界歷史最悠久的老球場(Old Course)與橫跨數百年的石搭石橋拱門。這裡同時也是全蘇格蘭最古老的大學所在地，更是威廉與凱特王妃一見鍾情的純美校園。漫步在臨海懸崖，巨大的聖安德魯斯大教堂廢墟高聳殘破的尖拱在寒冷的北風中迎面而立，斷壁下是無垠的白色沙灘，浪花拍打沙礫，氣氛孤寂迷人。在此聽海哭的聲音、探索古代防禦地底通道，是一場結合神聖與滄桑海岸風貌的精妙人文探索。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'St Andrews Cathedral Ruins'
      },
      {
        id: 'att-10-2',
        name: '愛丁堡 經典傳統蘇格蘭 Pub 威士忌巡禮',
        englishName: 'Authentic Scottish Pub & Whisky Tasting',
        timeSlot: '19:00 - 21:30',
        tags: ['必吃美食', '威士忌深度體驗'],
        description: '在蘇格蘭的最後一晚，導遊將帶領您進入愛丁堡舊城最富盛名的傳統小酒館，如 Deacon Brodie\'s Tavern，其店名源自雙面人傑基爾醫生的真實靈感角色。店內木製長廊與天花板佈滿厚重斑駁的橡木紋，氣氛溫馨而熱烈。我們特別安排一場專業的「蘇格蘭單一麥芽威士忌品酒沙龍」，由導遊帶領品鑒來自艾雷島(Islay)帶有粗獷泥煤和煙燻香氣、以及低地(Lowland)花果芬芳的兩款珍奇威士忌。伴著一盤香烤蘇格蘭手撕鹿肉，讓酒液如高地細雨般流過喉嚨，將這座英雄之城的剛烈與感性，永遠鐫刻在感官中。',
        imageUrl: 'https://images.unsplash.com/photo-1572953142332-1be13f66a91b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Deacon Brodies Tavern Edinburgh'
      }
    ]
  },
  {
    dayNumber: 11,
    dateStr: '06/28',
    dayOfWeek: '週日',
    location: '布拉格 Prague',
    region: '捷克 czech',
    weather: { temp: 24, icon: 'sunny', desc: '艷陽高照，溫暖乾爽' },
    attractions: [
      {
        id: 'att-11-1',
        name: '中歐空中飛渡與抵達千塔之城',
        englishName: 'Flight to Prague & Wenceslas Square',
        timeSlot: '13:10 - 18:00',
        tags: ['跨國航空', '抵達中歐'],
        description: '我們告別霧氣繚繞的英倫群島，搭乘班機橫跨北海，飛往神聖羅馬帝國的翡翠與黃金心臟——捷克布拉格。一出瓦茨拉夫·哈維爾機場，中歐特有的溫暖陽光便溫柔地覆蓋上來。我們入住優雅大氣的 Grandior 頂級酒店後，帶您首先來到布拉格近代史重要地標瓦茨拉夫廣場(Wenceslas Square)。這座寬闊典雅的林蔭大道曾發生無數重大歷史變革（如不流血的「天鵝絨革命」）。廣場兩側矗立著壯麗的新文藝復興和巴洛克式華麗宏偉大樓，街邊咖啡館的香氣飄散開來，宣告中歐最迷人的旅程正式開跑。',
        imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Wenceslas Square Prague'
      },
      {
        id: 'att-11-2',
        name: '老城廣場 與卡夫卡的夜間咖啡狂想',
        englishName: 'Old Town Square Evening & Czech Culinary',
        timeSlot: '18:30 - 21:30',
        tags: ['必吃美食', '攝影熱點'],
        description: '布拉格老城廣場是中歐最具古典夢幻色彩的人文精華中心。四周矗立著高聳入雲、帶有惡魔魔幻美感的哥德式「泰恩教堂(Týn Church)」以及柔美優雅的巴洛克聖尼古拉教堂，五彩斑斕的洛可可商鋪和波西米亞餐館如花朵般簇擁在廣場各處。當夜幕初啟，溫暖柔和的復古街燈點起，投射在古老的鵝卵石地磚上。晚餐特別安排在著名的地窖骨董餐廳，享用捷克最經典的低溫酥炸脆皮豬腳：將重達一公斤的帶骨豬肘，以大蒜、黑啤酒及多種波西米亞香料醃漬數日，慢火烤至表皮焦脆如薄餅、內部筋絡軟嫩，搭配酸菜與芥末，配上一杯冷冽純淨的頂級皮爾森歐克黃金啤酒，幸福感溢於言表。',
        imageUrl: 'https://images.unsplash.com/photo-1513807016779-d51c0c026263?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Old Town Square Prague'
      }
    ]
  },
  {
    dayNumber: 12,
    dateStr: '06/29',
    dayOfWeek: '週一',
    location: '布拉格 Prague',
    region: '捷克 czech',
    weather: { temp: 25, icon: 'sunny', desc: '陽光耀眼，午後微熱' },
    attractions: [
      {
        id: 'att-12-1',
        name: '布拉格城堡與聖維特大教堂',
        englishName: 'Prague Castle & St. Vitus Cathedral',
        timeSlot: '09:00 - 12:30',
        tags: ['需預約', '必訪景點'],
        description: '雄踞於伏爾塔瓦河西岸山丘上的布拉格城堡，是現今世界上規模最龐大的古城堡建築群，千年來一直是波希米亞國王與歷任總統的權力與神聖中心。城堡群最精美絕倫的寶石當屬聖維特大教堂，歷經近七百年方才完工，其極度高聳、雕刻無比繁複的哥德式飛扶壁與雙塔直指蒼芎。入內可以觀賞捷克新藝術大師慕夏(Alphonse Mucha)親手繪製的彩色玻璃窗，當陽光穿透斑斕的色塊，在靜謐的大理石地面灑落如落櫻般的七彩光束，神聖崇高之感令靈魂深深屏息。我們還將漫步至精緻玲瓏的黃金巷，探問卡夫卡曾執筆寫作的夢幻矮牆小屋。',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Prague Castle'
      },
      {
        id: 'att-12-2',
        name: '查理大橋 雕刻藝術的露天史詩畫廊',
        englishName: 'Charles Bridge',
        timeSlot: '15:30 - 18:30',
        tags: ['必訪景點', '攝影熱點'],
        description: '建於公元 1357 年的查理大橋以波希米亞砂岩修築，完全不靠水泥乾砌，是橫跨伏爾塔瓦河上最神聖宏偉的中世紀大橋。橋身兩側聳立著30尊出自巴洛克雕刻大師之手的聖人青銅與石雕，其中尤以因守護皇后祕密而被國王投入河中的聖約翰內波穆克雕像最負盛名，觸摸其底座的金色浮雕傳說能帶來永恆的幸福與重返布拉格的好運。傍晚時分，夕陽在伏爾塔瓦河金黃色的河面上泛起粼粼細波，手風琴街頭藝人拉起憂傷而唯美的捷克名曲，遠方的城堡剪影在晚霞中如童話宮殿般矗立，美得催人淚下。',
        imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Charles Bridge Prague'
      }
    ]
  },
  {
    dayNumber: 13,
    dateStr: '06/30',
    dayOfWeek: '週二',
    location: '布拉格 Prague',
    region: '捷克 czech',
    weather: { temp: 23, icon: 'sunny', desc: '微風舒適，全天大晴天' },
    attractions: [
      {
        id: 'att-13-1',
        name: '列特納公園俯瞰六橋同框極致天際線',
        englishName: 'Letna Park Six Bridges Overlook',
        timeSlot: '09:30 - 12:00',
        tags: ['攝影熱點', '私房景點'],
        description: '列特納公園位於伏爾塔瓦河畔的陡峭山丘頂端，是深受本地文青、藝術創作者和攝影師鍾愛的私房綠洲。這裡擁有全布拉格最震撼、也是明信片上最代表性的視景角度：能同時將橫跨於伏爾塔瓦河上的查理大橋等六座古老而優雅的橋樑一覽無遺，層層疊疊的橋拱在水波中劃出唯美的幾何弧線。夏日的上午，在繁茂的梧桐樹蔭下微風徐來，看著河道上悠閒划行的小木船和偶爾掠過空中的天鵝，是遠離觀光人潮、最能感受布拉格古典與浪漫生活美學的安靜聖地。',
        imageUrl: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Letna Park Prague'
      },
      {
        id: 'att-13-2',
        name: '約瑟夫區 精巧神祕的布拉格猶太區',
        englishName: 'Josefov Jewish Quarter',
        timeSlot: '14:00 - 16:30',
        tags: ['歷史探險', '文藝薰陶'],
        description: '猶太區約瑟夫區是布拉格歷史最悠久、卻也最完好保存的神秘街區。這裡完好保留了多座神聖的中世紀猶太會堂（猶太教堂）以及充滿滄桑重疊歷史的舊猶太公墓。這裡有著神話中由泥土製成、用來保護猶太人的巨大守護者「巨人泥人Golem」傳說，更是大文豪卡夫卡的誕生地。漫步在曲折而乾淨的街道，精緻的裝飾藝術風格和青春風格大樓與古老的希伯來文字和歷史痕跡交織在一起，散發著一種類似黑白電影般的神祕與克制美。導遊將為您講述那些沉重卻有著驚人生命力的猶太歷史故事。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Josefov Prague'
      }
    ]
  },
  {
    dayNumber: 14,
    dateStr: '07/01',
    dayOfWeek: '週三',
    location: '庫倫洛夫 Cesky Krumlov',
    region: '捷克 czech',
    weather: { temp: 26, icon: 'sunny', desc: '陽光明媚，河谷徐風' },
    attractions: [
      {
        id: 'att-14-1',
        name: '克魯姆洛夫城堡與彩繪雙塔',
        englishName: 'Cesky Krumlov Castle & Round Tower',
        timeSlot: '10:00 - 13:00',
        tags: ['需預約', '必訪景點'],
        description: '庫倫洛夫(Český Krumlov)被無數旅人譽為「世界上最純美、最富童話色彩的小鎮」，整座城市在1992年被完整列入世界文化遺產。庫倫洛夫城堡依山而建，規模僅次於布拉格城堡，其中最引人注目的莫過於矗立在懸崖頂上的彩繪圓塔。這座塔樓融合了哥德式和文藝復興風格，塔身表面繪有充滿浪漫夢幻色彩的彩繪壁畫。拾級登上高達147層的階梯來到塔頂，可以360度向下俯視被Ｓ型伏爾塔瓦河急流溫柔環擁的整座中古世紀小鎮：橘紅色的紅瓦屋頂鱗次櫛比，尖聳的煙囪與遠方鬱鬱蔥蔥的波西米亞森林交織，畫面宛如一幅精細動人的中世紀手繪圖卷。',
        imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Cesky Krumlov Castle'
      },
      {
        id: 'att-14-2',
        name: '伏爾塔瓦河畔 浪漫河魚手工餐館',
        englishName: 'Vltava River Bank Local Trout Bistro',
        timeSlot: '13:30 - 16:00',
        tags: ['必吃美食', '河畔微醺'],
        description: '庫倫洛夫的生命之源是溫柔流淌的伏爾塔瓦河。午餐我們在緊鄰潺潺河水的木質露台家庭餐館用餐，品嚐在庫倫洛夫極負盛名的現捕香煎伏爾塔瓦河鱒魚：主廚以黃油和少許迷迭香慢烤，魚皮焦香酥嫩，魚肉富含油脂，鮮美香嫩，擠上新鮮檸檬汁。伴著清涼的捷克手工拉格啤酒，一邊看著河面上勇敢的皮划艇愛好者順水急流直下，濺起晶瑩白色的水花，一邊看著岸邊野花叢生、中世紀古牆靜臥。午後，您可以深入充滿石子路和小木屋的小鎮手工藝街區，挑選由當地粘土製成的波希米亞小陶偶與優質的琥珀伴手禮。',
        imageUrl: 'https://images.unsplash.com/photo-1534085473010-3bd51577e025?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Cesky Krumlov Old Town'
      }
    ]
  },
  {
    dayNumber: 15,
    dateStr: '07/02',
    dayOfWeek: '週四',
    location: '維也納 Vienna',
    region: '奧地利 Austria',
    weather: { temp: 25, icon: 'sunny', desc: '陽光舒坦，高尚雅致' },
    attractions: [
      {
        id: 'att-15-1',
        name: '中歐景觀跨國高鐵前往哈布斯堡心臟',
        englishName: 'ÖBB Railjet Premium Journey to Vienna Space',
        timeSlot: '09:00 - 13:30',
        tags: ['景觀列車', '跨國列車'],
        description: '搭乘奧地利極致奢華舒適的國鐵 ÖBB Railjet 首等艙景觀列車，由布拉格出發，橫越風景如畫的捷克與奧地利邊境平原。火車大車窗外展現出一片又一片無邊無際的香檳色向日葵田和寧靜的中歐小鎮。我們將在車廂專享尊崇的點餐服務，一邊喝著奧地利頂級沙河蛋糕，一邊抵達歐洲音樂與古典帝國藝術的核心聖殿——維也納。出站後包車直達頂級五星維也納大酒店辦理入住，酒店位於極具歷史感著名的霍夫堡環形大道上，步行即可抵達各大藝術博物館，尊貴無比。',
        imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Vienna Main Station'
      },
      {
        id: 'att-15-2',
        name: '聖史蒂芬大教堂與維也納皇家炸牛排晚餐',
        englishName: 'St. Stephens Cathedral & Wiener Schnitzel Dinner',
        timeSlot: '15:00 - 19:30',
        tags: ['必吃美食', '必訪景點'],
        description: '聖史蒂芬大教堂矗立在維也納的最核心，是維也納的尊貴標誌，其五彩斑斕、拼滿哈布斯堡王朝雙頭鷹徽章的幾何瓷磚屋頂，在陽光下透出珠寶般的光彩。我們將進入教堂中，看著極致高聳繁複的哥德式立柱與在幽暗燭光中閃耀著神聖光芒的祭壇。隨後，晚餐特別安排在擁有上百年歷史的經典皇家老餐館，享用最道地的維也納名菜「Wiener Schnitzel 皇家小牛排」：嚴選極細嫩的小牛肉，經大師手工拍打至如紙般薄度，裹上新鮮麵包粉，以黃油煎成完美的金黃色，外殼鬆化無比，口感極其鮮嫩多汁，擠上黃檸檬汁伴著微酸甜的經典紅醋栗醬與小薯仔，給您的味蕾帶來最高規格的奧地利經典洗禮。',
        imageUrl: 'https://images.unsplash.com/photo-1513807016779-d51c0c026263?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'St. Stephens Cathedral Vienna'
      }
    ]
  },
  {
    dayNumber: 16,
    dateStr: '07/03',
    dayOfWeek: '週五',
    location: '維也納 Vienna',
    region: '奧地利 Austria',
    weather: { temp: 26, icon: 'sunny', desc: '艷陽普照，帝國花園微風' },
    attractions: [
      {
        id: 'att-16-1',
        name: '熊布朗宮 追尋哈布斯堡家族帝國榮光',
        englishName: 'Schonbrunn Palace & Gardens',
        timeSlot: '09:00 - 13:00',
        tags: ['需預約', '必訪景點'],
        description: '熊布朗宮（又稱美泉宮）是奧地利哈布斯堡王朝最輝煌奢華的巴洛克避暑夏宮，其歷史地位與凡爾賽宮齊名，也是法網恢恢的瑪麗安東尼特皇后和備受熱愛的「Sisi 茜茜公主」生活的皇宮。我們特別安排進入皇家華麗起居室參觀，欣賞鑲嵌著大理石、無價中式手工漆器、黃金浮雕和巨型水晶吊燈的輝煌廳堂。隨後，帶您慢行至宮殿後方一望無際、對稱嚴謹的經典法式皇家花園。這裡的林蔭大道修剪如綠色屏風，爬上花園頂端的凱旋門(Gloriette)高處平台，一杯冰涼咖啡在手，更能俯瞰整座美泉宮與維也納天際線的博大壯美。',
        imageUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Schonbrunn Palace Vienna'
      },
      {
        id: 'att-16-2',
        name: '霍夫堡皇宮與茜茜公主博物館',
        englishName: 'Hofburg Imperial Palace & Sisi Museum',
        timeSlot: '14:30 - 17:30',
        tags: ['需預約', '皇家足跡'],
        description: '霍夫堡皇宮是哈布斯堡王朝長達七百年的神聖權力核心，是一座由18個機關樓群、50多座庭院組成的宏偉龐大建築迷宮。走入皇宮，我們特別參觀茜茜公主博物館，這裡詳盡展出了這位歐洲歷史上最美麗、最富傳奇性與悲劇色彩的「Sisi 公主」生前的私密信件、華麗禮服骨董、美容運動器材等，讓您穿透歷史塵煙直面其充滿反叛與憂傷的真實靈魂。在出口處，著名的「皇家御用餐飲沙龍」德梅爾蛋糕店 (Demel) 就在不遠處，您可以品嚐其舉世聞名的精緻沙河蛋糕與香濃的皇家米蘭奇咖啡(Melange)。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Hofburg Palace Vienna'
      }
    ]
  },
  {
    dayNumber: 17,
    dateStr: '07/04',
    dayOfWeek: '週六',
    location: '維也納 Vienna',
    region: '奧地利 Austria',
    weather: { temp: 24, icon: 'sunny', desc: '和煦陽光，文藝氣息濃厚' },
    attractions: [
      {
        id: 'att-17-1',
        name: '美景宮 克林姆名作《吻》黃金朝聖',
        englishName: 'Belvedere Palace Gustav Klimt Art',
        timeSlot: '09:30 - 12:30',
        tags: ['需預約', '必訪景點'],
        description: '美景宮（美景度宮）由著名的薩伏伊歐根親王興建，分為上美景宮與下美景宮，是經典優雅的巴洛克宮殿建築。這裡如今是奧地利國家美術館，收藏了十九和二十世紀最顛峰的藝術創作成就。而美術館最大的瑰寶，當屬象徵主義奇才吉斯達夫‧克林姆(Gustav Klimt)的曠世巨作《吻 (The Kiss)》。當您站在原画前，看著克林姆以純金箔、銀箔和細膩的油彩，層層繪製出那對在繁花斑斕的崖邊緊緊相擁的戀人，其散發出的奢華、迷幻、神聖而極致浪漫的黃金光輝，將對您的心靈視覺產生無法言喻的強烈激盪，絕對是生命中不可錯過的藝術朝聖體驗。',
        imageUrl: 'https://images.unsplash.com/photo-1572953142332-1be13f66a91b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Belvedere Palace Vienna'
      },
      {
        id: 'att-17-2',
        name: '中央咖啡館 與貝多芬的靈魂下午茶',
        englishName: 'Cafe Central Traditional Coffee Salon',
        timeSlot: '14:30 - 17:00',
        tags: ['必吃美食', '需預約'],
        description: '「如果我不在咖啡館，就是在往咖啡館的路上。」這句名言正是中央咖啡館的真實寫照。自1876年開業以來，這座擁有十九世紀古典穹頂與文藝復興式大理石廊柱的優雅沙龍，曾是托洛斯基、佛洛伊德、以及文學泰斗茨威格每日相聚、辯論歷史與人生的精神搖籃。在這裡，耳邊迴盪著由現場鋼琴師溫柔演奏的蕭邦夜曲。我們為您預訂尊崇座席，品嚐最頂級的「溫納米蘭奇 (Wiener Melange) 」：將微苦香濃的濃縮咖啡注入精緻骨瓷杯，覆上如絲絨般綿密的手工發泡牛奶與少許可可粉，配上經典香脆的奧地利手工蘋果卷(Apfelstrudel)，時光彷彿在此靜止，極盡高雅之能事。',
        imageUrl: 'https://images.unsplash.com/photo-1572953142332-1be13f66a91b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Cafe Central Vienna'
      }
    ]
  },
  {
    dayNumber: 18,
    dateStr: '07/05',
    dayOfWeek: '週日',
    location: '維也納 Vienna',
    region: '奧地利 Austria',
    weather: { temp: 23, icon: 'cloudy', desc: '白雲悠悠，微風清雅' },
    attractions: [
      {
        id: 'att-18-1',
        name: '百水公寓 探尋沒有直線的奇幻建築學',
        englishName: 'Hundertwasserhaus',
        timeSlot: '10:00 - 12:30',
        tags: ['攝影熱點', '設計奇蹟'],
        description: '由奧地利二十世紀最特立獨行的藝術大師百水先生(Friedensreich Hundertwasser)設計的百水公寓，是維也納最具視覺衝擊力的「生態魔幻住宅」。百水先生堅信「直線是惡魔的工具」，因此在這座大樓中，您找不到任何一條絕對的直線。公寓外牆由如樂高積木般的藍、黃、紅、白不規則色塊拼貼而成，每戶窗戶形狀各異，屋頂甚至有茂盛的樹木和灌木野蠻生長、自窗框探出頭來。走在這片如同童話王國般色彩絢爛、波浪般起伏的立體奇思妙想前，您會感受到大師對大自然的極致歌頌與對呆板工業化體制的溫柔反叛。',
        imageUrl: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Hundertwasserhaus Vienna'
      },
      {
        id: 'att-18-2',
        name: '普拉特遊樂園 尋覓影史神聖百年巨輪',
        englishName: 'Prater Amusement Park & Giant Ferris Wheel',
        timeSlot: '15:00 - 18:30',
        tags: ['攝影熱點', '懷舊情懷'],
        description: '普拉特遊樂園是世界上最古老的公眾遊樂園之一，而矗立在園區中央的「維也納巨型摩天輪(Wiener Riesenrad) 」，則是1897年為慶祝皇帝法蘭茲約瑟夫登基五十週年而修築。這座摩天輪完好保留了標誌性的紅色木製懷舊包廂，更曾作為經典黑色電影《第三人 (The Third Man) 》與愛情名作《愛在黎明破曉時 (Before Sunrise ) 》的核心拍攝背景。搭上缓缓爬升的紅色木製包廂，看著維也納紅磚綠瓦的市容和遠方的藍色多瑙河在落日餘暉下逐漸化為金色。那一刻，古典鋼鐵的厚重與極致浪漫的懷舊情調融為一體，為維也納之行寫下完美感性的休止符。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Wiener Riesenrad'
      }
    ]
  },
  {
    dayNumber: 19,
    dateStr: '07/06',
    dayOfWeek: '週一',
    location: '札格雷布 Zagreb',
    region: '克羅地亞 Croatia',
    weather: { temp: 27, icon: 'sunny', desc: '湛藍晴天，巴爾幹陽光' },
    attractions: [
      {
        id: 'att-19-1',
        name: '札格雷布上城與聖馬爾谷教堂',
        englishName: 'St Marks Church Zagreb',
        timeSlot: '14:30 - 17:00',
        tags: ['必訪景點', '攝影熱點'],
        description: '告別優雅高貴的維也納，我們乘坐舒適的跨國列車翻越蜿蜒優美的山脈，進入位於巴爾幹半島、被上帝輕吻過的藍色國度——克羅埃西亞，抵達其首都札格雷布。札格雷布兼具哈布斯堡的典雅和南歐的率真。下午，帶您前往歷史悠久的上城區(Gornji Grad )，這裡矗立著著名的聖馬爾谷教堂(St. Mark\'s Church)。教堂最引人注目的是其如同馬賽克般拼貼的屋頂瓷磚，左側繪有克羅埃西亞中世紀三個王國的古老徽章，右側則是札格雷布市徽，色彩鮮豔精緻，猶如精美的童話糖果屋。踏在古老瓦斯路燈掩映的街道，聆聽迴盪在山谷中的教堂鐘聲，歷史神韻悠長。',
        imageUrl: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'St. Marks Church Zagreb'
      },
      {
        id: 'att-19-2',
        name: '失戀博物館 探尋生命裡的遺憾美學',
        englishName: 'Museum of Broken Relationships',
        timeSlot: '17:30 - 19:30',
        tags: ['必訪景點', '文藝薰陶'],
        description: '失戀博物館（失戀遺物博物館）是全球最具創意與情感張力的先鋒概念博物館，曾榮獲歐洲年度最具創意博物館獎。館內珍藏了來自世界各地、由失戀者自願捐贈的各式平凡物件：一隻高跟鞋、一只鬧鐘、甚至是一把斧頭，每件物品旁都附有捐贈者親筆撰寫、或酸澀、或溫存、或憤怒的真實愛情故事。在這裡慢慢走、細細讀，您會發現這裡並非僅僅展示悲傷，而是通過對失去的祭奠，教人們珍視生命中的每一次相遇與成長。極具現代克制美學的極簡展間，為克羅埃西亞的首夜注入了一抹溫柔動人的哲思。',
        imageUrl: 'https://images.unsplash.com/photo-1572953142332-1be13f66a91b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Museum of Broken Relationships Zagreb'
      }
    ]
  },
  {
    dayNumber: 20,
    dateStr: '07/07',
    dayOfWeek: '週二',
    location: '十六湖 Plitvice',
    region: '克羅地亞 Croatia',
    weather: { temp: 24, icon: 'sunny', desc: '山區涼爽，水氣豐盈' },
    attractions: [
      {
        id: 'att-20-1',
        name: '普利特維采湖群 下湖區與大瀑布',
        englishName: 'Plitvice Lakes National Park Lower Lakes',
        timeSlot: '09:00 - 13:00',
        tags: ['必訪景點', '攝影熱點'],
        description: '被無數旅遊雜誌公認為「地表上最純淨的水天堂」、名列聯合國自然遺產的普利特維采湖群國家公園（台灣俗稱十六湖國家公園）。這裡屬於典型喀斯特熔岩地貌，由于湖水中富含碳酸鈣和多種礦物質，使得十六座天然湖泊在陽光折射下，呈現出不可思議的翡翠綠、孔雀藍及曜石黑神聖色彩。我們先行進入下湖區(Lower Lakes)，沿著修築在翠綠湖面之上的木製棧道蛇行漫步，看著清澈見底的湖水中野鱒魚悠閒游動。當高達78公尺的克羅埃西亞最大瀑布「Veliki Slap」自陡峭石壁頂端奔騰砸下，水霧與彩虹在空中飛舞，其大自然的鬼斧神工，必定震撼您的靈魂。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Plitvice Lakes National Park'
      },
      {
        id: 'att-20-2',
        name: '十六湖 密林上湖區與電動環保船體驗',
        englishName: 'Plitvice Upper Lakes & Eco-Boat Cruise',
        timeSlot: '14:00 - 17:30',
        tags: ['必吃美食', '生態漫遊'],
        description: '午後，我們在碼頭搭乘安靜無聲的電動環保船跨越最寬闊的科茲雅克湖(Kozjak)前往上湖區(Upper Lakes )。上湖區深入茂密的巴爾幹原始山毛櫸森林，湖泊群被無數天然茂密的鈣華石屏障阻隔，形成層層疊疊、宛如神仙秘境般的無數小瀑布和小池潭。在此拾級而上，耳畔盡是潺潺水流聲和清脆的鳥鳴，呼吸著富含高濃度負離子的濕潤空氣。傍晚入住景區內的五星 Jezero 酒店。晚餐特別在林間傳統木屋餐館，享用當地的特色脆皮烤乳豬與特色香烤山溪鱒魚，配上一杯克羅埃西亞在地的傳統櫻桃利口酒，為野趣十足的一天完美收尾。',
        imageUrl: 'https://images.unsplash.com/photo-1534085473010-3bd51577e025?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Hotel Jezero Plitvice Lakes'
      }
    ]
  },
  {
    dayNumber: 21,
    dateStr: '07/08',
    dayOfWeek: '週三',
    location: '斯普利特 Split',
    region: '克羅地亞 Croatia',
    weather: { temp: 28, icon: 'sunny', desc: '陽光明媚，海風清爽' },
    attractions: [
      {
        id: 'att-21-1',
        name: '戴克里先宮 活在中世紀的羅馬古城',
        englishName: 'Diocletians Palace Split',
        timeSlot: '10:00 - 13:00',
        tags: ['需預約', '必訪景點'],
        description: '我們起程向南，翻越巍峨的迪納拉山脈，直奔蔚藍如鏡、礁石遍布的亞得里亞海岸，抵達達爾馬提亞地區的核心重鎮斯普利特。斯普利特的靈魂是戴克里先宮(Diocletian\'s Palace)，由羅馬帝國唯一自願退位的皇帝戴克里先於公元 305 年兴建，作為其退休夏宮。這座宏偉奢華的宮殿最神奇之處在於，它沒有成為死氣沉沉的歷史遺蹟，反而完美演變成了現今斯普利特最繁華熱鬧的老城生活中心：古羅馬的大理石廊柱間開滿了極具創意的現代咖啡館、精品買手店以及手工冰淇淋攤，居民的生活就在這座擁有一萬五千多民房的羅馬高牆下生生不息。導遊將帶領您步入保存無比完好的地下宏偉大拱廳，探秘昔日古羅馬帝國的暮日榮光。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Diocletians Palace Split'
      },
      {
        id: 'att-21-2',
        name: '里瓦臨海大道度過海風吹拂的黃昏',
        englishName: 'Riva Waterfront Promenade Walk',
        timeSlot: '16:00 - 19:30',
        tags: ['攝影熱點', '夕陽美景'],
        description: '里瓦大道(Riva)是全斯普利特最具朝氣與南歐慵懶生活美學的臨海林蔭散步大道。大道一側是巍峨的戴克里先宮南牆古老石壁，另一側則是無邊無際、停滿奢華白色遊艇的深藍色亞得里亞海，整排高大挺拔的棕櫚樹隨風輕擺。傍晚時分，達爾馬提亞海風吹來微鹹與溫熱，整片海面染上壯麗燦爛的玫瑰金。此時，本地人在街邊長椅上悠閒聊天。我們也安排在海景露台餐廳享用經典的達爾馬提亞墨魚燉飯：選用現捕新鮮墨魚和特級橄欖油，以白葡萄酒和小火燉煮出濃郁黑亮、充滿海洋鮮甜之香的米飯，佐以一杯在地的冰鎮 Posip 白葡萄酒，無比愜意。',
        imageUrl: 'https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Riva Split'
      }
    ]
  },
  {
    dayNumber: 22,
    dateStr: '07/09',
    dayOfWeek: '週四',
    location: '哈瓦爾島 Hvar',
    region: '克羅地亞 Croatia',
    weather: { temp: 29, icon: 'sunny', desc: '海天一色，艷陽普照' },
    attractions: [
      {
        id: 'att-22-1',
        name: '哈瓦爾城堡 俯瞰全亞德里亞海最美群島',
        englishName: 'Hvar Spanish Fortress Fortica',
        timeSlot: '10:00 - 13:00',
        tags: ['需預約', '必訪景點'],
        description: '今天我們從斯普利特碼頭搭乘寬敞平穩的高速雙體客輪，航向被《黑皮書》譽為「全球十大最美海島之一」的哈瓦爾島。這裡一年擁有超過2700小時的耀眼陽光，也是薰衣草和古老橄欖樹的浪漫樂園。抵達後，我們徒步登上位於小鎮後方峭壁之巔的西班牙古堡「Fortica Španjola」。這座建於16世紀的石砌要塞歷經風雨。當您站在飽經風霜的古老城拱前向下眺望，眼前的視角開闊到極致：哈瓦爾小鎮精緻的紅瓦老屋緊密排列，前方是一抹如寶石般深邃清亮、呈現漸層蔚藍的亞得里亞海，而遠方宛如珍珠般灑落在深藍海面上的帕克蓮尼(Pakleni)群島劃出美妙的弧線，畫面美不勝收。',
        imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Hvar Fortress'
      },
      {
        id: 'att-22-2',
        name: '哈瓦爾老城與薰衣草浪漫地攤',
        englishName: 'Hvar Old Town & Lavender Stall Stroll',
        timeSlot: '14:30 - 17:30',
        tags: ['伴手禮', '小島漫遊'],
        description: '從城堡走下，來到哈瓦爾老城的中心聖史蒂芬廣場(St. Stephen\'s Square )。這裡是由優雅的白色大理石鋪就、微風吹拂、充滿文藝復興氣息的優美公共沙龍。老街兩側的小巷子裡，到處都是擺滿哈瓦爾特產「手工薰衣草香包、薰衣草精油和當地野蜂蜜」的精緻地攤，空氣中洋溢著海風微鹹與薰衣草純淨舒緩的馥郁香氣。下午，我們在老街一角典雅的石造露天咖啡館享用傳統的無花果布丁，看著碼頭邊搖曳的紅色帆船和展翅飛翔的白海鷗，享受極致奢華放鬆的達爾馬提亞慢活午後。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Hvar Old Town'
      }
    ]
  },
  {
    dayNumber: 23,
    dateStr: '07/10',
    dayOfWeek: '週五',
    location: '杜布羅夫尼克 Dubrovnik',
    region: '克羅地亞 Croatia',
    weather: { temp: 28, icon: 'sunny', desc: '微風舒適，海景無垠' },
    attractions: [
      {
        id: 'att-23-1',
        name: '杜布羅夫尼克老城牆 漫步上帝的精雕護欄',
        englishName: 'Dubrovnik Ancient City Walls Walk',
        timeSlot: '15:00 - 18:30',
        tags: ['需預約', '必訪景點'],
        description: '我們乘車南下抵達名震全球、被蕭伯納譽為「人间若有天堂，就在杜布羅夫尼克（舊名拉古薩）」的絕對藝術瑰寶。這座城市四周被重重鋼鐵岩石般的古老石築城牆包圍，其防禦體系在歷史上從未被任何外敵攻破。我們在下午陽光漸柔時登上寬闊的古老城牆，全長近兩公里，漫步其上，一側是陡峭萬丈、浪花拍擊黑礁石、深邃清亮、呈現漸層深藍的亞得里亞海，另一側則是密密麻麻、高低錯落有致的琥珀色磚紅屋頂。這裡也是頂級史詩美劇《權力遊戲（Game of Thrones）》中君臨城(King\'s Landing)的元祖實景地，踏在光滑的白石城階，海風獵獵，英雄與帝國的史詩氣魄充盈胸懷，令人無比神往。',
        imageUrl: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Dubrovnik City Walls'
      },
      {
        id: 'att-23-2',
        name: '普拉卡大道與海鮮聖殿晚餐',
        englishName: 'Stradun Placa & Premium Seafood Banquet',
        timeSlot: '19:00 - 21:30',
        tags: ['必吃美食', '攝影熱點'],
        description: '普拉卡大道(Stradun)橫貫杜布羅夫尼克老城，是一條寬闊無比、完全由珍貴的達爾馬提亞白石鋪就的宏偉主街。歷經數百年行人鞋履的不斷摩擦與洗禮，整條石街在夜晚街燈和月光的對照下，折射出猶如鏡面般波光粼粼的夢幻光澤。今晚，我們特別安排在老城深處米其林推薦的頂級海鮮聖殿，享用極致奢華的達爾馬提亞海鮮盛宴：嚴選亞得里亞海現捕的特大深海吉拉多生蠔，現剝現吃，肉質滑嫩甘甜、帶有純淨冷冽的海水礦物質香氣；主菜則是香烤野生岩海鱸與現烤頂級小青龍螯蝦，淋上在地的特級冷壓初榨橄欖油與大蒜迷迭香草汁，為您的克羅埃西亞奢華首夜注入至高無上的尊榮感官印記。',
        imageUrl: 'https://images.unsplash.com/photo-1513807016779-d51c0c026263?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Placa Stradun Dubrovnik'
      }
    ]
  },
  {
    dayNumber: 24,
    dateStr: '07/11',
    dayOfWeek: '週六',
    location: '杜布羅夫尼克 Dubrovnik',
    region: '克羅地亞 Croatia',
    weather: { temp: 29, icon: 'sunny', desc: '陽光燦爛，氣候絕美' },
    attractions: [
      {
        id: 'att-24-1',
        name: '蘇拉德山登山纜車 俯瞰完美君臨城黃金落日',
        englishName: 'Mount Srd Cable Car & Panorama Sunset',
        timeSlot: '16:30 - 19:30',
        tags: ['需預約', '攝影熱點'],
        description: '杜布羅夫尼克最令人震撼的上帝視角，必須登上老城後方的蘇拉德山(Mount Srđ )之巔。我們搭乘極速、安靜平穩的亮橘色登山纜車，在短短四分鐘內即可急升至海拔412公尺的山頂景觀台。當您跨出纜車艙，極目遠眺，整座保存近千年的中世紀古城完美的橢圓形身姿靜靜安臥在深邃深藍的海中，城牆與護城河輪廓分明，帕克蓮尼群島在遠方海面上折射出淡淡的銀光。當黃昏落日西墜，夕陽餘暉穿透巴爾幹的山影，將一整片亞得里亞海與老城屋頂染上極致壯麗、燃燒般的紅金色，這份美景被譽為「歐洲一生必看的黃金落日」，美得令人屏息凝神，是宣告這場偉大旅行高潮的完美舞台。',
        imageUrl: 'https://images.unsplash.com/photo-1507608869274-d3177c8bb4c7?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Dubrovnik Cable Car Station'
      },
      {
        id: 'att-24-2',
        name: '老港海景懸崖小酒館與歡慶晚宴',
        englishName: 'Buza Cafe & Celebration Farewell Dinner',
        timeSlot: '20:00 - 22:30',
        tags: ['攝影熱點', '夕陽美景'],
        description: '在旅程的最後一晩，導遊將帶領您穿越城牆牆縫極窄的暗道，來到懸掛在絕壁之上的「Buža Cafe山壁懸崖酒館」。這裡沒有多餘的鋼筋水泥，木質露台就直接修築在垂直砸向亞得里亞海浪花的巨型黑焦岩壁之上。一邊喝著冰鎮的克羅埃西亞 Karlovacko 手工啤酒，一邊聽著腳下海浪猛烈拍擊礁石、激起白色浪花的澎湃聲響。隨後，我們踱步至老漁港畔，在極受歐洲政客與名流喜愛的老港精緻餐廳享用奢華歡慶 farewell 晚宴。回望25天來跨越倫敦的貴氣、蘇格蘭高地的蒼茫、布拉格的童話、維也納的音樂以及克羅埃西亞的藍色天堂，舉杯共慶這次偉大的人生意義探索之行。',
        imageUrl: 'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Buza Bar Dubrovnik'
      }
    ]
  },
  {
    dayNumber: 25,
    dateStr: '07/12',
    dayOfWeek: '週日',
    location: '杜布羅夫尼克 Dubrovnik',
    region: '克羅地亞 Croatia',
    weather: { temp: 27, icon: 'sunny', desc: '微風送行，晴空萬里' },
    attractions: [
      {
        id: 'att-25-1',
        name: '老城寧靜晨光咖啡與臨別依依',
        englishName: 'Dubrovnik Old Town Morning Cafe',
        timeSlot: '09:00 - 11:30',
        tags: ['慢活時光', '英倫序幕'],
        description: '最後一天的清晨，此時喧囂的遊客尚未湧入老城。導遊將伴隨您在光滑潔白的石街上慢行，享受這份最純粹、原汁原味的古城靜謐。我們在老鐘樓旁的露天庭院，享用一頓精緻溫馨的克羅埃西亞式早餐，喝一杯香濃柔滑的手磨瑪奇朵咖啡。看著晨光斜斜地投射在文藝復興風格的總督宮拱廊上，白海鷗在湛藍乾淨的天空下盤旋。導遊陪同您收拾行囊，做好退房，並做跨國退稅手續的最終細節叮嚀，帶著25天滿滿的歷史傳奇、自然神作和人文溫暖回憶，準備驅車前往杜布羅夫尼克國際機場，為這趟跨越大不列顛與中歐的世紀夢幻旅程畫上最完美的句點。',
        imageUrl: 'https://images.unsplash.com/photo-1534085473010-3bd51577e025?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Dubrovnik Airport'
      },
      {
        id: 'att-25-2',
        name: '杜布羅夫尼克國際機場起飛回台',
        englishName: 'Dubrovnik Airport Departure & Safe Flight Home',
        timeSlot: '15:30 - 18:50',
        tags: ['跨國航空', '珍重再見'],
        description: '抵達杜布羅夫尼克機場(DBV)，由導遊全程協助您辦理歐盟境內的商品退稅與繁雜的登機行李託運手續，確保無憂入境。下午 18:50，飛機緩緩離地起飛，向藍色的亞得里亞海岸告別。天空中再次展現壯麗斑斕的雲海。雖然旅程在此劃下終點，但這25天來歷經大英帝國的心臟、蘇格蘭高地的史詩與風笛低鳴、捷克童話城堡的浪漫、維也納金色音符的芬芳以及克羅埃西亞那抹令心靈陶醉的無垠海藍，都將化為您生命中最珍貴的中歐与大不列顛知性人文瑰寶，在往後的時光中源源不絕地提供溫暖、力量與美好靈感。',
        imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=80',
        googleMapsQuery: 'Dubrovnik Airport DBV'
      }
    ]
  }
];

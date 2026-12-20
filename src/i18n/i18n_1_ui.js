/* labels that live in the app's lists */
Object.assign(I18N.en.lab,{
 CAT:{zel:"Vegetables",ovo:"Fruit",mas:"Meat & fish",mli:"Dairy & chilled",pec:"Bakery",tr:"Pantry & tins",ore:"Nuts & seeds",kor:"Spices & herbs",mr:"Frozen"},
 AL:{G:"Gluten",M:"Milk & lactose",E:"Eggs",O:"Tree nuts",A:"Peanuts",F:"Fish",K:"Crustaceans",S:"Soy",Z:"Celery",H:"Mustard",Se:"Sesame"},
 CUIS:{sk:"Slovak",it:"Italian",med:"Mediterranean",asia:"Asian",mex:"Mexican",intl:"International"},
 SLN:{b:"Breakfast",s:"Morning snack",l:"Lunch",o:"Afternoon snack",d:"Dinner"},
 VIEWS:{dennik:"Daily tracker",ingrediencie:"Ingredients",nastavenia:"Settings",plan:"Meal plan",nakup:"Shopping",chladnicka:"Food at home",recepty:"Recipes",ciele:"Profile"},
 DIETS:{all:["I eat everything","Meat, fish and meat-free dishes"],flex:["Flexitarian","Mostly meat-free, meat now and then"],pesc:["Pescatarian","No meat, but fish"],veg:["Vegetarian","No meat or fish"],vegan:["Vegan","No animal products"]},
 GOALS:{lose:["Lose weight","Mild deficit, more protein"],keep:["Keep my weight","Balanced eating"],muscle:["Build muscle","Mild surplus, lots of protein"],gain:["Gain weight","More energy"]},
 ACTS:[["Almost no exercise","desk job"],["Light activity","1–3× a week"],["Moderate activity","3–5× a week"],["Very active","6–7× a week"],["Physical job or sport","daily"]],
 DISLIKE:{huby:"Mushrooms",bravcove:"Pork",hovadzie:"Beef",hydina:"Poultry",ryby:"Fish & seafood",strukoviny:"Legumes",kapusta:"Cabbage",tofu:"Tofu",kokos:"Coconut",cuketa:"Courgette",brokolica:"Broccoli",bryndza:"Bryndza"},
 MN:["January","February","March","April","May","June","July","August","September","October","November","December"],
 DN:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],DA:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]});
Object.assign(I18N.ko.lab,{
 CAT:{zel:"채소",ovo:"과일",mas:"육류·생선",mli:"유제품·냉장",pec:"빵류",tr:"건식품·통조림",ore:"견과류·씨앗",kor:"향신료·허브",mr:"냉동"},
 AL:{G:"글루텐",M:"우유·유당",E:"달걀",O:"견과류",A:"땅콩",F:"생선",K:"갑각류",S:"대두",Z:"셀러리",H:"겨자",Se:"참깨"},
 CUIS:{sk:"슬로바키아식",it:"이탈리아식",med:"지중해식",asia:"아시아식",mex:"멕시코식",intl:"세계 요리"},
 SLN:{b:"아침",s:"오전 간식",l:"점심",o:"오후 간식",d:"저녁"},
 VIEWS:{dennik:"일일 트래커",ingrediencie:"식재료",nastavenia:"설정",plan:"식단",nakup:"장보기",chladnicka:"재고",recepty:"레시피",ciele:"프로필"},
 DIETS:{all:["모두 먹어요","육류, 생선, 채식 요리 모두"],flex:["플렉시테리언","주로 채식, 가끔 육류"],pesc:["페스코","육류 없이, 생선은 포함"],veg:["채식","육류와 생선 없이"],vegan:["비건","동물성 식품 없이"]},
 GOALS:{lose:["체중 감량","적당한 칼로리 감소, 단백질 증가"],keep:["체중 유지","균형 잡힌 식단"],muscle:["근육 증가","적당한 칼로리 증가, 고단백"],gain:["체중 증가","더 많은 에너지"]},
 ACTS:[["거의 운동 안 함","좌식 업무"],["가벼운 활동","주 1–3회"],["보통 활동","주 3–5회"],["활발한 활동","주 6–7회"],["육체노동 또는 운동","매일"]],
 DISLIKE:{huby:"버섯",bravcove:"돼지고기",hovadzie:"소고기",hydina:"가금류",ryby:"생선·해산물",strukoviny:"콩류",kapusta:"양배추",tofu:"두부",kokos:"코코넛",cuketa:"애호박",brokolica:"브로콜리",bryndza:"브린자 치즈"},
 MN:["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"],
 DN:["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],DA:["일","월","화","수","목","금","토"]});

/* fixed texts: slovak|english|korean */
addDict(`
Hlavné menu|Main menu|메인 메뉴
Načítavam…|Loading…|불러오는 중…
Načítavam profil…|Loading profile…|프로필 불러오는 중…
Jedálniček a nákup|Meal plan and shopping|식단과 장보기
Jedálniček|Meal plan|식단
Denník|Diary|식사 기록
Nákup|Shopping|장보기
Chladnička|Fridge|냉장고
Recepty|Recipes|레시피
Profil|Profile|프로필
Čo ste zjedli|What you ate|먹은 음식
Zásoby doma|Food at home|집에 있는 식재료
Raňajky|Breakfast|아침
Desiata|Morning snack|오전 간식
Obed|Lunch|점심
Olovrant|Afternoon snack|오후 간식
Večera|Dinner|저녁
Desiata a olovrant|Snacks|간식
Obed a večera|Lunch and dinner|점심과 저녁
Hlavné jedlo|Main dish|메인 요리
Dnes|Today|오늘
Predchádzajúci deň|Previous day|이전 날
Nasledujúci deň|Next day|다음 날
Na dnešok|Back to today|오늘로
Označiť ako zjedené|Mark as eaten|먹음으로 표시
✓ Zjedené|✓ Eaten|✓ 먹음
zvyšok zo včera|leftovers from yesterday|어제 남은 음식
zo včera|from yesterday|어제 남은 음식
uvarte aj na zajtra|also cook for tomorrow|내일 몫까지 요리
aj na zajtra|also for tomorrow|내일 몫 포함
✓ zjedené|✓ eaten|✓ 먹음
Keď jedlo označíte, jeho suroviny sa odpočítajú zo zásob. Ďalším ťuknutím to vrátite.|When you mark a meal, its ingredients are taken out of your food at home. Tap again to undo.|식사를 표시하면 재료가 재고에서 차감됩니다. 다시 누르면 취소됩니다.
Ešte nemáte jedálniček|You don't have a meal plan yet|아직 식단이 없습니다
Najprv ho vytvorte, potom tu budete odškrtávať, čo ste zjedli.|Create one first, then tick off what you ate here.|먼저 식단을 만들면 여기에서 먹은 음식을 체크할 수 있습니다.
Vytvorte ho podľa vašich nastavení. Trvá to pár sekúnd.|Create it from your settings. It takes a few seconds.|설정에 맞춰 만들어 드립니다. 몇 초면 됩니다.
Vytvoriť jedálniček|Create meal plan|식단 만들기
Nový jedálniček|New meal plan|새 식단
Obdobie|Period|기간
Zostáva nakúpiť|Still to buy|남은 장보기
Na osobu a deň|Per person per day|1인 1일
varíte raz denne|you cook once a day|하루 한 번 요리
varíte dvakrát denne|you cook twice a day|하루 두 번 요리
Nevyužité čerstvé suroviny|Unused fresh food|남는 신선 식재료
zvyšky z balení, mäso sa dá zamraziť|leftover from packs, meat can be frozen|포장 단위 잔여분, 고기는 냉동 가능
Týždeň|Week|주
Osoba|Person|사람
Žiadny recept nevyhovuje filtrom|No recipe matches the filters|조건에 맞는 레시피가 없습니다
Žiadny recept nevyhovuje filtrom.|No recipe matches the filters.|조건에 맞는 레시피가 없습니다.
kcal|kcal|kcal
B g|P g|단백질 g
S g|C g|탄수 g
T g|F g|지방 g
Na dni|For days|기간
Cena nákupu|Trip cost|장보기 비용
Zostáva kúpiť|Left to buy|남은 품목
Celý mesiac|Whole month|한 달 전체
akcie|deals|할인
Ostatné, v ktoromkoľvek obchode|Everything else, any store|기타, 아무 매장
Máte doma, netreba kupovať|Already at home, no need to buy|집에 있어 살 필요 없음
Ďalšie veci|Other things|기타 품목
Napr. toaletný papier|E.g. toilet paper|예: 화장지
Ďalšia vec|Another item|다른 품목
Pridať|Add|추가
Odstrániť|Remove|삭제
Platné akcie z vybraných obchodov sa započítajú do ceny automaticky. Ostatné ceny sú orientačné.|Valid deals from your chosen stores are counted in automatically. Other prices are estimates.|선택한 매장의 유효한 할인이 가격에 자동 반영됩니다. 그 외 가격은 추정치입니다.
Vyhľadať akcie pre tento nákup|Find deals for this trip|이번 장보기 할인 찾기
Zastaviť|Stop|중지
Žiadne platné akcie.|No valid deals.|유효한 할인이 없습니다.
zdroj|source|출처
Surovina|Ingredient|식재료
Obchod|Store|매장
Cena €|Price €|가격 €
Balenie, napr. 250 g|Pack, e.g. 250 g|포장, 예: 250 g
Platí do|Valid until|유효 기간
Uložiť akciu|Save deal|할인 저장
Kúpené|Bought|구매함
Nákupný zoznam vznikne z jedálnička.|The shopping list is made from the meal plan.|장보기 목록은 식단에서 만들어집니다.
Tento jedálniček sa už skončil. Nový vytvoríte v časti Ciele.|This meal plan has ended. Create a new one under Profile.|이 식단은 끝났습니다. 프로필에서 새로 만드세요.
Tento jedálniček sa už skončil. Nový vytvoríte v časti Profil.|This meal plan has ended. Create a new one under Profile.|이 식단은 끝났습니다. 프로필에서 새로 만드세요.
Hľadám akcie, môže to trvať aj minútu…|Looking for deals, this can take a minute…|할인을 찾는 중입니다. 1분 정도 걸릴 수 있습니다…
Nenašiel som platné akcie pre tieto suroviny.|I found no valid deals for these ingredients.|이 식재료에 대한 유효한 할인을 찾지 못했습니다.
Limit Claude je vyčerpaný. Skúste neskôr.|Claude's limit is used up. Try later.|Claude 사용 한도를 다 썼습니다. 나중에 다시 시도하세요.
Claude nie je pre túto stránku povolený.|Claude isn't allowed for this page.|이 페이지에서 Claude를 사용할 수 없습니다.
Zastavené.|Stopped.|중지했습니다.
Vyhľadávanie sa nepodarilo. Skúste to znova.|The search failed. Try again.|검색에 실패했습니다. 다시 시도하세요.
Akciu sa nepodarilo uložiť.|The deal couldn't be saved.|할인을 저장하지 못했습니다.
Zmenu sa nepodarilo uložiť. Skúste to znova.|The change couldn't be saved. Try again.|변경 사항을 저장하지 못했습니다. 다시 시도하세요.
Máte doma|At home|집에 있음
Pridať do zásob|Add to your food at home|재고에 추가
Ťuknutím pridáte jedno balenie. Odškrtnuté veci z nákupu sa pridajú samé.|Tap to add one pack. Items you tick off while shopping are added automatically.|누르면 한 포장이 추가됩니다. 장보기에서 체크한 품목은 자동으로 추가됩니다.
Hľadať surovinu|Search ingredients|식재료 검색
Zásoby sú prázdne. Pridajte, čo máte doma, alebo odškrtnite veci v nákupe.|Nothing at home yet. Add what you have, or tick off items while shopping.|재고가 비어 있습니다. 집에 있는 것을 추가하거나 장보기에서 항목을 체크하세요.
Nič nevyhovuje hľadaniu.|Nothing matches your search.|검색 결과가 없습니다.
Zelenina a ovocie|Vegetables & fruit|채소·과일
Mäso a ryby|Meat & fish|육류·생선
Mliečne a chladené|Dairy & chilled|유제품·냉장
Pečivo|Bakery|빵류
Trvanlivé a konzervy|Pantry & tins|건식품·통조림
Mrazené|Frozen|냉동
Zelenina|Vegetables|채소
Ovocie|Fruit|과일
Hodnota zásob asi|Stock worth about|재고 가치 약
Čerstvé:|Fresh:|신선 식품:
Všetky|All|전체
💪 Fitness a kulturistika|💪 Fitness & bodybuilding|💪 피트니스·보디빌딩
Fitness a kulturistika|Fitness & bodybuilding|피트니스·보디빌딩
Jedlá s veľa bielkovinami, odmeranými prílohami a menej tukom. Hodia sa na budovanie svalov aj na chudnutie. Nájdete tu aj shaky a desiaty pred tréningom a po ňom. V jedálničku sa porcie prepočítajú podľa cieľa každého človeka.|High-protein meals with measured sides and less fat, good for building muscle or losing weight. You'll also find shakes and snacks for before and after training. In the meal plan, portions are adjusted to each person's goal.|단백질이 풍부하고 곁들임 양을 맞추고 지방을 줄인 식사로, 근육 증가와 체중 감량에 모두 좋습니다. 운동 전후용 쉐이크와 간식도 있습니다. 식단에서는 각자의 목표에 맞춰 양이 조정됩니다.
Sekcia receptov|Recipe section|레시피 구분
Hľadať recept|Search recipes|레시피 검색
Zoradiť|Sort|정렬
Najlacnejšie|Cheapest|가장 저렴한 순
Najviac bielkovín|Most protein|단백질 많은 순
Najmenej kalórií|Fewest calories|칼로리 적은 순
Najrýchlejšie|Quickest|빠른 순
Filtre|Filters|필터
Jedlo|Meal|식사
Strava|Diet|식단 유형
Vegetariánske|Vegetarian|채식
Vegánske|Vegan|비건
Bez mäsa, s rybami|No meat, with fish|육류 없이, 생선 포함
Veľa bielkovín|High protein|고단백
Málo sacharidov|Low carb|저탄수화물
Bez alergénu|Without allergen|알레르기 성분 제외
Kuchyňa|Cuisine|요리 종류
Čas prípravy|Preparation time|조리 시간
Len recepty podľa môjho profilu|Only recipes that fit my profile|내 프로필에 맞는 레시피만
Bez lepku|Gluten-free|글루텐 프리
Bez laktózy|Lactose-free|유당 프리
Pikantné|Spicy|매운맛
Fitness|Fitness|피트니스
Bielkoviny|Protein|단백질
Sacharidy|Carbs|탄수화물
Tuky|Fat|지방
Kalórie|Calories|칼로리
Dashboard|Dashboard|대시보드
Rozdelenie makroživín|Macronutrient split|다량영양소 비율
Zavrieť|Close|닫기
Porcie|Portions|1인분 양
Suroviny pre celú domácnosť|Ingredients for the whole household|가족 전체 재료
Suroviny na 1 porciu|Ingredients for 1 serving|1인분 재료
Soľ, korenie a voda sa predpokladajú doma. Chlieb, ktorý nezjete do 3 dní, zamrazte.|Salt, spices and water are assumed at home. Freeze bread you won't eat within 3 days.|소금, 향신료, 물은 집에 있다고 가정합니다. 3일 안에 먹지 않을 빵은 냉동하세요.
Postup|Method|조리법
Vymeniť jedlo|Swap meal|메뉴 바꾸기
Vymeniť za|Swap for|바꿀 메뉴
Vybrať|Choose|선택
Žiadna iná možnosť podľa vašich filtrov.|No other option fits your filters.|조건에 맞는 다른 메뉴가 없습니다.
Uvarte aj na zajtrajší obed. Množstvá nižšie to už zahŕňajú.|Also cook for tomorrow's lunch. The amounts below already include it.|내일 점심 몫까지 요리하세요. 아래 양에 이미 포함되어 있습니다.
Zvyšok zo včerajšej večere, netreba variť.|Leftovers from last night's dinner, no cooking needed.|어제 저녁 남은 음식이라 요리할 필요가 없습니다.
žiadne z hlavných 11|none of the main 11|주요 11가지 없음
Aktívny profil|Active profile|사용 중인 프로필
Prepnúť alebo spravovať|Switch or manage|전환 또는 관리
+ Nový profil|+ New profile|+ 새 프로필
uložené v tomto prehliadači|saved in this browser|이 브라우저에 저장됨
vidíte ich len vy|only you can see them|나만 볼 수 있음
Vaše preferencie|Your preferences|내 설정
Upraviť preferencie|Edit preferences|설정 수정
Vytvoriť nový jedálniček|Create a new meal plan|새 식단 만들기
Ciele sú výpočet podľa rovnice Mifflin-St Jeor a slúžia na orientáciu. Pri zdravotných ťažkostiach, tehotenstve alebo u detí sa poraďte s lekárom alebo nutričným terapeutom.|Targets are calculated with the Mifflin-St Jeor equation and are only a guide. For health problems, pregnancy or children, ask a doctor or dietitian.|목표치는 Mifflin-St Jeor 공식으로 계산한 참고값입니다. 건강 문제, 임신 중이거나 어린이의 경우 의사나 영양사와 상담하세요.
Plán v priemere:|Plan on average:|식단 평균:
a|and|및
denne|a day|하루
kcal/deň|kcal/day|kcal/일
Viac bielkovín|More protein|단백질 추가
Menej sacharidov|Fewer carbs|탄수화물 줄이기
Fitness jedlá|Fitness meals|피트니스 식사
Všetky kuchyne|All cuisines|모든 요리
Bez časového limitu|No time limit|시간 제한 없음
Nepikantné|Not spicy|맵지 않게
Varíme na 2 dni|We cook for 2 days|이틀 치 요리
Varíme každý deň|We cook every day|매일 요리
Nákup 2× týždenne|Shopping twice a week|주 2회 장보기
Nákup raz týždenne|Shopping once a week|주 1회 장보기
Moje profily|My profiles|내 프로필
Profily sú uložené vo vašom účte a vidíte ich len vy.|Profiles are saved in your account and only you can see them.|프로필은 내 계정에 저장되며 나만 볼 수 있습니다.
Profily sú uložené v tomto prehliadači.|Profiles are saved in this browser.|프로필은 이 브라우저에 저장됩니다.
Každý profil má vlastný jedálniček, nákup, chladničku a denník.|Each profile has its own meal plan, shopping, fridge and diary.|프로필마다 식단, 장보기, 냉장고, 식사 기록이 따로 있습니다.
Aktívny|Active|사용 중
Prepnúť|Switch|전환
Premenovať|Rename|이름 변경
Zmazať|Delete|삭제
Uložiť|Save|저장
Zrušiť|Cancel|취소
Nový názov profilu|New profile name|새 프로필 이름
Zmazať profil aj s jedálničkom a chladničkou?|Delete the profile with its meal plan and fridge?|식단과 냉장고까지 포함해 프로필을 삭제할까요?
Áno, zmazať|Yes, delete|네, 삭제
Nie|No|아니요
Pridať ukážkový profil|Add sample profile|샘플 프로필 추가
Otvoriť ukážkový profil|Open sample profile|샘플 프로필 열기
Ukážka|Sample|샘플
Ukážkový profil.|Sample profile.|샘플 프로필입니다.
Jana a Peter s jedálničkom na mesiac. Všetko si môžete vyskúšať, nič sa nepokazí.|Jana and Peter with a month's meal plan. Try anything, nothing will break.|한 달 식단이 있는 야나와 페테르의 프로필입니다. 마음껏 사용해 보세요.
Vytvoriť vlastný profil|Create your own profile|내 프로필 만들기
Ukážkový profil je hotový|The sample profile is ready|샘플 프로필이 준비되었습니다
Zmeny v profile sú uložené|Profile changes saved|프로필 변경 사항이 저장되었습니다
Zjedené. Suroviny sme odpísali zo zásob.|Eaten. The ingredients were taken out of your food at home.|먹음. 재료를 재고에서 차감했습니다.
Zjedené. V zásobách nebolo čo odpísať.|Eaten. There was nothing at home to take out.|먹음. 재고에서 차감할 재료가 없었습니다.
Zjedené, bol to zvyšok zo včera|Eaten, it was yesterday's leftovers|먹음. 어제 남은 음식이었습니다
Údaje profilu sa nepodarilo načítať.|The profile data couldn't be loaded.|프로필 데이터를 불러오지 못했습니다.
Údaje sa zatiaľ nedajú načítať. Skontrolujte pripojenie.|The data can't be loaded yet. Check your connection.|아직 데이터를 불러올 수 없습니다. 연결을 확인하세요.
Profily sa nepodarilo načítať.|The profiles couldn't be loaded.|프로필을 불러오지 못했습니다.
Profily sa zatiaľ nedajú načítať. Skontrolujte pripojenie.|The profiles can't be loaded yet. Check your connection.|아직 프로필을 불러올 수 없습니다. 연결을 확인하세요.
Profil sa nepodarilo uložiť.|The profile couldn't be saved.|프로필을 저장하지 못했습니다.
Profily sa ukladajú len v tomto prehliadači. Do účtu ich uložíte, keď sa prihlásite alebo dostanete prístup na úpravy.|Profiles are only saved in this browser. To save them to your account, sign in or get edit access.|프로필은 이 브라우저에만 저장됩니다. 계정에 저장하려면 로그인하거나 편집 권한을 받으세요.
Sprievodca|Setup guide|설정 도우미
Začať|Start|시작
Ďalej|Next|다음
Späť|Back|뒤로
Uložiť profil|Save profile|프로필 저장
Uložiť zmeny|Save changes|변경 사항 저장
Vyskúšať s ukážkou|Try a sample|샘플로 체험
Naplánujme vám jedlo na celý mesiac|Let's plan your meals for the whole month|한 달 식사를 계획해 볼까요
Pár otázok o vás a vašej domácnosti. Potom dostanete jedálniček, výživové ciele pre každého a nákupný zoznam s čo najnižšou cenou.|A few questions about you and your household. Then you get a meal plan, nutrition targets for everyone and the cheapest shopping list.|나와 가족에 대한 몇 가지 질문에 답하면 식단, 각자의 영양 목표, 가장 저렴한 장보기 목록을 받을 수 있습니다.
Ciele pre každého|Targets for everyone|모두를 위한 목표
Kalórie, bielkoviny, sacharidy a tuky podľa veku, váhy a cieľa.|Calories, protein, carbs and fat by age, weight and goal.|나이, 체중, 목표에 따른 칼로리, 단백질, 탄수화물, 지방.
Jedálniček na mesiac|A month's meal plan|한 달 식단
Raňajky, desiata, obed, olovrant a večera, bez alergénov a jedál, ktoré nemáte radi.|Breakfast, snacks, lunch and dinner, without allergens and foods you don't like.|알레르기 성분과 싫어하는 음식을 뺀 아침, 간식, 점심, 저녁.
Nákup na celé balenia|Shopping in whole packs|포장 단위 장보기
Suroviny sa opakujú, aby sa nič nevyhodilo, a akcie z letákov znížia cenu.|Ingredients are reused so nothing is thrown away, and leaflet deals lower the price.|재료를 다시 활용해 버리는 것이 없고, 전단 할인으로 비용이 줄어듭니다.
Zaberie to asi 3 minúty. Ak si to chcete len pozrieť, ťuknite na|It takes about 3 minutes. If you just want to look around, tap|약 3분 걸립니다. 둘러보기만 하려면 다음을 누르세요:
Kto bude jesť?|Who will be eating?|누가 먹나요?
Názov profilu|Profile name|프로필 이름
Napríklad Ja, Mama alebo Objem|For example Me, Mum or Bulking|예: 나, 엄마, 벌크업
Podľa týchto údajov vypočítame, koľko energie a bielkovín kto potrebuje.|From this we calculate how much energy and protein each person needs.|이 정보로 각자에게 필요한 에너지와 단백질을 계산합니다.
Meno|Name|이름
Žena|Woman|여성
Muž|Man|남성
Vek|Age|나이
Výška|Height|키
Hmotnosť|Weight|체중
roky|years|세
Pohyb|Activity|활동량
+ Pridať ďalšiu osobu|+ Add another person|+ 사람 추가
Doplňte meno, vek (14–100 rokov), výšku (120–220 cm) a hmotnosť (35–250 kg) pre každého.|Fill in name, age (14–100 years), height (120–220 cm) and weight (35–250 kg) for everyone.|모든 사람의 이름, 나이(14–100세), 키(120–220 cm), 체중(35–250 kg)을 입력하세요.
Zadajte názov profilu.|Enter a profile name.|프로필 이름을 입력하세요.
Aký je cieľ?|What's the goal?|목표는 무엇인가요?
Každý môže mať iný cieľ. Porcie sa upravia pre každého zvlášť.|Everyone can have a different goal. Portions are adjusted for each person.|사람마다 목표가 달라도 됩니다. 양은 각자에 맞게 조정됩니다.
Ako sa stravujete?|How do you eat?|어떻게 드시나요?
Doplnkové zameranie|Extra focus|추가 목표
Pre šport a sýtosť|For sport and feeling full|운동과 포만감을 위해
Menej príloh, viac tukov|Fewer sides, more fats|곁들임을 줄이고 지방을 늘림
Viac fitness jedál a proteínových shakov|More fitness meals and protein shakes|피트니스 식사와 단백질 쉐이크 추가
Alergie a čo nejete|Allergies and what you don't eat|알레르기와 먹지 않는 음식
Recepty s týmito surovinami sa do plánu nedostanú.|Recipes with these ingredients won't be planned.|이 재료가 들어간 레시피는 식단에서 제외됩니다.
Alergie a intolerancie|Allergies and intolerances|알레르기와 불내증
Nemám rád/rada|I don't like|싫어하는 음식
S týmito obmedzeniami nezostal žiadny hlavný recept. Skúste niečo odobrať.|With these limits no main dish is left. Try removing something.|이 조건으로는 남는 메인 요리가 없습니다. 몇 가지를 빼 보세요.
Chute a varenie|Tastes and cooking|입맛과 요리
Obľúbené kuchyne|Favourite cuisines|좋아하는 요리
Nevyberiete nič? Budeme striedať všetky.|Pick nothing and we'll mix them all.|선택하지 않으면 모든 요리를 번갈아 넣습니다.
Pikantné jedlá|Spicy food|매운 음식
Áno, kľudne|Yes, sure|네, 좋아요
Radšej nie|Rather not|아니요
Koľko času na varenie|Time for cooking|요리 시간
Nezáleží|Doesn't matter|상관없음
Všetky práva vyhradené|All rights reserved|판권 소유
Vitajte späť|Welcome back|다시 오신 것을 환영합니다
Prihláste sa a pokračujte v plánovaní jedál.|Sign in to keep planning your meals.|로그인하고 식단 계획을 이어 가세요.
Vytvorte si účet|Create your account|계정 만들기
Vytvorte prvý účet|Create the first account|첫 계정 만들기
Pár sekúnd a môžete plánovať.|A few seconds and you can start planning.|몇 초면 계획을 시작할 수 있어요.
Heslo (aspoň 5 znakov)|Password (at least 5 characters)|비밀번호 (5자 이상)
Jedálniček, nákup a zásoby pre celú rodinu|Meal plan, shopping and pantry for the whole family|온 가족을 위한 식단, 장보기, 식재료 관리
Toto meno už niekto používa.|This name is already taken.|이미 사용 중인 이름입니다.
Meno musí mať aspoň 2 znaky.|The name needs at least 2 characters.|이름은 2자 이상이어야 합니다.
Heslo musí mať aspoň 5 znakov.|The password needs at least 5 characters.|비밀번호는 5자 이상이어야 합니다.
Prvý účet bude správcom. Ďalší členovia rodiny sa pridajú s rodinným kódom.|The first account will be the admin. Other family members join with the family code.|첫 계정이 관리자가 됩니다. 다른 가족은 가족 코드로 가입합니다.
Vitajte|Welcome|환영합니다
Prihláste sa svojím menom a heslom.|Sign in with your name and password.|이름과 비밀번호로 로그인하세요.
Vitajte! Vytvorme vám účet|Welcome! Let's create your account|환영합니다! 계정을 만들어 봐요
Stačí si vymyslieť meno a heslo, zaberie to minútu.|Just pick a name and a password, it takes a minute.|이름과 비밀번호만 정하면 됩니다. 1분이면 충분해요.
Vitajte! Vytvorte prvý účet|Welcome! Create the first account|환영합니다! 첫 계정을 만드세요
Tento účet bude správcom aplikácie.|This account will be the app's admin.|이 계정이 앱 관리자가 됩니다.
Ako sa prihlásiť|How to sign in|로그인 방법
Ako si vytvoriť účet|How to create an account|계정 만드는 방법
Do políčka „Meno“ napíšte svoje meno.|Type your name in the "Name" box.|"이름" 칸에 이름을 입력하세요.
Do políčka „Heslo“ napíšte svoje heslo.|Type your password in the "Password" box.|"비밀번호" 칸에 비밀번호를 입력하세요.
Stlačte zelené tlačidlo „Prihlásiť sa“.|Press the green "Sign in" button.|초록색 "로그인" 버튼을 누르세요.
Do políčka „Meno“ napíšte meno, ktorým sa chcete prihlasovať.|Type the name you want to sign in with in the "Name" box.|"이름" 칸에 로그인에 사용할 이름을 입력하세요.
Do políčka „Heslo“ vymyslite heslo, aspoň 5 znakov, a zapíšte si ho.|Make up a password in the "Password" box, at least 5 characters, and write it down.|"비밀번호" 칸에 5자 이상의 비밀번호를 정하고 적어 두세요.
Do políčka „Rodinný kód“ napíšte kód, ktorý ste dostali od rodiny.|Type the code you got from your family in the "Family code" box.|"가족 코드" 칸에 가족에게 받은 코드를 입력하세요.
Stlačte zelené tlačidlo „Vytvoriť účet“.|Press the green "Create account" button.|초록색 "계정 만들기" 버튼을 누르세요.
Ešte nemáte účet? Ťuknite hore na „Nový účet“.|No account yet? Tap "New account" at the top.|계정이 없나요? 위의 "새 계정"을 누르세요.
Už máte účet? Ťuknite hore na „Prihlásiť sa“.|Already have an account? Tap "Sign in" at the top.|이미 계정이 있나요? 위의 "로그인"을 누르세요.
Zabudli ste heslo? Požiadajte správcu, nastaví vám nové.|Forgot your password? Ask the admin, they will set a new one.|비밀번호를 잊으셨나요? 관리자에게 요청하면 새로 설정해 줍니다.
Správa|Admin|관리
Všetky účty a profily|All accounts and profiles|모든 계정과 프로필
Testovacia ukážka.|Test preview.|테스트 미리보기.
V artifacte patria všetky profily jednému účtu Claude. Skutočné zobrazenie všetkých používateľov s ich vlastnými profilmi funguje na serveri.|In the artifact all profiles belong to one Claude account. The real view of all users with their own profiles works on the server.|아티팩트에서는 모든 프로필이 하나의 Claude 계정에 속합니다. 사용자별 프로필의 실제 보기는 서버에서 작동합니다.
Práve pracujete v účte|You are now working in the account of|현재 작업 중인 계정
Späť na môj účet|Back to my account|내 계정으로 돌아가기
účtov|accounts|계정
profilov|profiles|프로필
Obnoviť|Refresh|새로고침
správca|admin|관리자
to ste vy|that's you|나
Účet vytvorený|Account created|계정 생성일
Otvoriť ako tento používateľ|Open as this user|이 사용자로 열기
Stiahnuť údaje|Download data|데이터 내려받기
Zatiaľ žiadny profil.|No profile yet.|아직 프로필이 없습니다.
Naozaj zmazať|Really delete|정말 삭제
Zmazať profil|Delete profile|프로필 삭제
Nastaviť heslo|Set password|비밀번호 설정
Odobrať správcu|Remove admin|관리자 해제
Urobiť správcom|Make admin|관리자로 지정
Naozaj zmazať účet|Really delete account|계정을 정말 삭제
Zmazať účet|Delete account|계정 삭제
Testovacie jedlá|Test meals|테스트 식사
Kulturistické jedlá|Bodybuilding meals|보디빌딩 식사
Jedlá na chudnutie|Weight-loss meals|다이어트 식사
Testovacie|Test|테스트
Táto sekcia je zatiaľ prázdna|This section is empty for now|이 섹션은 아직 비어 있습니다
Vyladené recepty sem pridáme neskôr. Zatiaľ si môžete pozrieť testovacie jedlá.|We will add polished recipes here later. For now you can look at the test meals.|다듬어진 레시피는 나중에 추가됩니다. 지금은 테스트 식사를 확인해 보세요.
Ako často varíte|How often do you cook|얼마나 자주 요리하나요
Každý deň|Every day|매일
Čerstvé jedlo, varíte denne|Fresh food, you cook daily|신선한 음식, 매일 요리
Raz týždenne (meal prep)|Once a week (meal prep)|주 1회 (밀프렙)
Uvaríte naraz na celý týždeň a rozdelíte do krabičiek|Cook everything at once for the whole week and portion it into boxes|일주일치를 한 번에 요리해 용기에 나눠 담기
Koľko rôznych jedál na týždeň|How many different dishes per week|주당 요리 가짓수
Menej jedál je menej varenia, ale viac opakovania. Obedy a večere sa opakujú počas týždňa.|Fewer dishes means less cooking but more repetition. Lunches and dinners repeat through the week.|가짓수가 적을수록 요리는 줄지만 반복이 늘어납니다. 점심과 저녁이 한 주 동안 반복됩니다.
Ktorý deň varíte a nakupujete|Which day you cook and shop|요리하고 장보는 요일
Pri meal prepe nakupujete raz týždenne, v deň varenia.|With meal prep you shop once a week, on cooking day.|밀프렙은 요리하는 날 주 1회 장을 봅니다.
Pondelok|Monday|월요일
Utorok|Tuesday|화요일
Streda|Wednesday|수요일
Štvrtok|Thursday|목요일
Piatok|Friday|금요일
Sobota|Saturday|토요일
Nedeľa|Sunday|일요일
varíte raz týždenne|you cook once a week|주 1회 요리
z mrazničky|from the freezer|냉동실에서
V tento deň nakúpite a uvaríte obedy a večere na|On this day you shop and cook lunches and dinners for|이 날 장을 보고 점심과 저녁을 요리합니다 ·
Kórejské jedlá|Korean dishes|한국 요리
Morské plody|Seafood|해산물
Na dva dni|For two days|이틀치
Večera vystačí aj na zajtrajší obed|Dinner also covers tomorrow's lunch|저녁이 내일 점심까지 됩니다
Dvakrát týždenne|Twice a week|주 2회
Uvaríte na 3 až 4 dni, potom znova|Cook for 3 to 4 days, then again|3~4일치를 요리하고 다시 요리
Obedy vopred, večere čerstvé|Lunches ahead, fresh dinners|점심은 미리, 저녁은 신선하게
Raz týždenne uvaríte obedy do krabičiek, večere varíte denne|Cook lunches into boxes once a week, cook dinners daily|점심은 주 1회 도시락으로, 저녁은 매일 요리
Nakupujete v dňoch varenia, preto sa na frekvenciu nákupu nepýtame.|You shop on cooking days, so we don't ask how often.|요리하는 날 장을 보므로 빈도는 묻지 않습니다.
varíte dvakrát týždenne|you cook twice a week|주 2회 요리
Nahrať fotku|Upload photo|사진 올리기
Zmazať fotku|Delete photo|사진 삭제
Do ďalšieho jedla zostáva|Time until the next meal|다음 식사까지
Do jedla|Until meal|식사까지
Mešká|Late|지연
Nezjedené|Not eaten|먹지 않음
Vynechať|Skip|건너뛰기
↷ Vynechané (vrátiť)|↷ Skipped (undo)|↷ 건너뜀 (되돌리기)
Týždeň jedným klikom|One-click week|한 번에 주간 식단
Vytvoriť na mesiac|Create for the month|한 달 식단 만들기
Nákup podľa obchodov|Shopping by store|매장별 장보기
Spolu|Total|합계
Zo zásob ušetríte|Saved from stock|재고로 절약
Zásoby doma (chladnička a špajza)|Stock at home (fridge and pantry)|집 재고 (냉장고와 식료품 창고)
Upraviť zásoby|Edit stock|재고 수정
Pripomienky|Reminders|알림
Čas jedla|Meal time|식사 시간
Pitný režim|Drinking water|물 마시기
Deň meal prepu|Meal prep day|밀프렙 날
Nákupný deň|Shopping day|장 보는 날
Pripomenúť jedlo vopred|Remind before the meal|식사 전 알림
V čase jedla|At meal time|식사 시간에
Pitie vody každých|Drink water every|물 마시는 간격
Povoliť oznámenia prehliadača|Allow browser notifications|브라우저 알림 허용
Vyskúšať pripomienku|Try a reminder|알림 시험
Hlásenie sa ukáže v aplikácii a ako oznámenie prehliadača, kým je stránka otvorená.|Reminders appear in the app and as a browser notification while the page is open.|페이지가 열려 있는 동안 앱과 브라우저 알림으로 표시됩니다.
Vyskúšať ukážku bez registrácie|Try the demo without signing up|가입 없이 체험하기
Otvorí ukážkový profil s hotovým jedálničkom. Nič sa nezakladá, účet netreba.|Opens a sample profile with a ready meal plan. Nothing is created, no account needed.|완성된 식단이 있는 샘플 프로필을 엽니다. 계정이 필요 없습니다.
Spustiť sprievodcu znova|Run the setup wizard again|설정 마법사 다시 실행
Rodinný režim|Family mode|가족 모드
Spoločný jedálniček, nákup a zásoby pre rodinu: každý člen má svoj profil a vlastný tracker. Najprv vytvorte ďalší profil (Profil, + Nový profil), potom ho tu pripojíte k rodine.|Shared meal plan, shopping and stock for the family: each member has their own profile and tracker. First create another profile (Profile, + New profile), then join it to the family here.|가족 공동 식단, 장보기, 재고: 구성원마다 자기 프로필과 트래커가 있습니다. 먼저 다른 프로필을 만든 다음 여기서 가족에 연결하세요.
Rodina (profil, ktorý drží spoločný plán)|Family (the profile that holds the shared plan)|가족 (공동 계획을 가진 프로필)
Ja som|I am|나는
Pripojiť k rodine|Join the family|가족에 연결
Odpojiť od rodiny|Leave the family|가족에서 나가기
Radšej nastaviť vlastný profil|Set up my own profile instead|내 프로필을 직접 설정
Stravovanie|Meal planning|식사 관리|Ernährung
Zoznam zmien|Change log|변경 내역
Autor|Author|제작자
Časy jedál|Meal times|식사 시간
Na dashboarde uvidíte, kedy je najbližšie jedlo a koľko času zostáva.|The dashboard shows when the next meal is and how much time is left.|대시보드에서 다음 식사 시간과 남은 시간을 볼 수 있습니다.
Do jedla zostáva|Time until the meal|식사까지 남은 시간
Meškanie oproti plánu|Behind schedule|계획보다 늦음
Čas jedla|Meal time|식사 시간
Hodiny|Clock|시계
Jedlá počas dňa|Meals during the day|하루 식사
Plánovať aj raňajky|Plan breakfast too|아침도 계획
Malé jedlo dopoludnia|Small meal in the morning|오전의 가벼운 식사
Malé jedlo popoludní|Small meal in the afternoon|오후의 가벼운 식사
Variť na dva dni|Cook for two days|이틀 치 요리
Večera vystačí aj na zajtrajší obed|Dinner also covers tomorrow's lunch|저녁을 다음 날 점심까지 활용
Rozpočet a nákupy|Budget and shopping|예산과 장보기
Rozpočet na jedlo na osobu a mesiac:|Food budget per person per month:|1인 월 식비 예산:
Kam chodíte nakupovať|Where you shop|자주 가는 매장
Najviac obchodov na jeden nákup|Most stores per trip|한 번에 들를 최대 매장 수
Ako často nakupujete|How often you shop|장보기 빈도
Raz týždenne|Once a week|주 1회
Menej ciest, viac trvanlivých surovín|Fewer trips, more long-life food|방문은 적게, 오래가는 식재료 위주
Dvakrát týždenne|Twice a week|주 2회
Čerstvejšie, menej zvyškov|Fresher, less waste|더 신선하고 남는 것이 적음
Na ktorý mesiac|For which month|어느 달
Od dnes do konca mesiaca|From today to the end of the month|오늘부터 월말까지
Celý mesiac|Whole month|한 달 전체
Vyberte aspoň jeden obchod.|Choose at least one store.|매장을 하나 이상 선택하세요.
Všetko je pripravené|All set|준비가 끝났습니다
Hlavné jedlo · |Main dish · |메인 요리 ·
Jem všetko|I eat everything|모두 먹어요
Prihlásenie|Sign in|로그인
Jedálniček a nákup pre rodinu|Meal plan and shopping for the family|가족을 위한 식단과 장보기
Vytvorte prvý účet. Bude správcom a ďalší členovia rodiny sa pridajú s rodinným kódom z config.php.|Create the first account. It will be the admin, and other family members join with the family code from config.php.|첫 계정을 만드세요. 관리자가 되며, 다른 가족은 config.php의 가족 코드로 가입합니다.
Prihlásiť sa|Sign in|로그인
Nový účet|New account|새 계정
Heslo|Password|비밀번호
Heslo (aspoň 8 znakov)|Password (at least 8 characters)|비밀번호(8자 이상)
Rodinný kód|Family code|가족 코드
Vytvoriť účet|Create account|계정 만들기
Heslo si zapamätajte. Ak ho zabudnete, správca vám nastaví nové.|Remember your password. If you forget it, the admin will set a new one.|비밀번호를 기억하세요. 잊어버리면 관리자가 새로 설정해 줍니다.
Skúsiť znova|Try again|다시 시도
Účet|Account|계정
Prihlásený ako|Signed in as|로그인 계정:
· správca|· admin|· 관리자
Súčasné heslo|Current password|현재 비밀번호
Nové heslo, aspoň 8 znakov|New password, at least 8 characters|새 비밀번호(8자 이상)
Zmeniť heslo|Change password|비밀번호 변경
Účty v rodine|Family accounts|가족 계정
Keď niekto zabudne heslo, nastavte mu nové a povedzte mu ho osobne.|If someone forgets their password, set a new one and tell them in person.|누군가 비밀번호를 잊으면 새로 설정하고 직접 알려 주세요.
Nové heslo|New password|새 비밀번호
Nastaviť|Set|설정
Odhlásiť sa|Sign out|로그아웃
Heslo je zmenené.|Password changed.|비밀번호가 변경되었습니다.
Nové heslo je nastavené.|The new password is set.|새 비밀번호가 설정되었습니다.
Nesprávne meno alebo heslo.|Wrong name or password.|이름 또는 비밀번호가 틀렸습니다.
Nesprávny rodinný kód.|Wrong family code.|가족 코드가 틀렸습니다.
Toto meno už niekto používa. Vyberte iné.|Someone already uses this name. Choose another.|이미 사용 중인 이름입니다. 다른 이름을 고르세요.
Meno musí mať 2 až 40 znakov.|The name must have 2 to 40 characters.|이름은 2–40자여야 합니다.
Heslo musí mať aspoň 8 znakov.|The password must have at least 8 characters.|비밀번호는 8자 이상이어야 합니다.
Nové heslo musí mať aspoň 8 znakov.|The new password must have at least 8 characters.|새 비밀번호는 8자 이상이어야 합니다.
Súčasné heslo nie je správne.|The current password is wrong.|현재 비밀번호가 틀렸습니다.
Priveľa neúspešných pokusov. Skúste to o 15 minút.|Too many failed attempts. Try again in 15 minutes.|실패 횟수가 너무 많습니다. 15분 후에 다시 시도하세요.
Priveľa pokusov. Skúste to o hodinu.|Too many attempts. Try again in an hour.|시도 횟수가 너무 많습니다. 1시간 후에 다시 시도하세요.
Registrácia nových účtov je vypnutá.|New account sign-up is turned off.|새 계정 가입이 꺼져 있습니다.
Nepodarilo sa pripojiť k databáze. Skontrolujte údaje v config.php.|Couldn't connect to the database. Check the details in config.php.|데이터베이스에 연결하지 못했습니다. config.php의 정보를 확인하세요.
Server nie je dostupný. Skontrolujte pripojenie.|The server isn't reachable. Check your connection.|서버에 연결할 수 없습니다. 연결을 확인하세요.
Prihláste sa.|Please sign in.|로그인하세요.
Dnešný limit vyhľadávaní je vyčerpaný.|Today's search limit is used up.|오늘 검색 한도를 다 썼습니다.
Nepodarilo sa.|That didn't work.|실패했습니다.
Mriežka|Grid|격자
Zoznam|List|목록
Zobrazenie|View|보기
za porciu|per serving|1인분
Príklad|Example|예시
Vlastný recept|My recipe|내 레시피
Vlastná ingrediencia|My ingredient|내 식재료
Štítky|Tags|태그
Štítky:|Tags:|태그:
Všetky štítky|All tags|모든 태그
Bez štítkov|No tags|태그 없음
Nový štítok, napr. Rýchle|New tag, e.g. Quick|새 태그 (예: 빠른 요리)
Nový štítok|New tag|새 태그
Pridať štítok|Add tag|태그 추가
Fotka|Photo|사진
Pridať fotku|Add photo|사진 추가
Zmeniť fotku|Change photo|사진 변경
Odstrániť fotku|Remove photo|사진 삭제
Bez fotky sa zobrazí pôvodný obrázok.|Without a photo, the original picture is shown.|사진이 없으면 기본 그림이 표시됩니다.
Fotka je uložená|Photo saved|사진을 저장했습니다
Fotka je odstránená|Photo removed|사진을 삭제했습니다
Túto fotku sa nepodarilo načítať. Skúste JPG alebo PNG.|This photo couldn't be loaded. Try a JPG or PNG.|이 사진을 불러오지 못했습니다. JPG나 PNG로 시도해 보세요.
Fotka sa nezmestí do pamäte prehliadača. Odstráňte niektoré fotky.|The photo doesn't fit in the browser's storage. Remove some photos.|사진이 브라우저 저장 공간에 들어가지 않습니다. 일부 사진을 삭제하세요.
Upravené|Edited|수정됨
Obnoviť pôvodný recept|Restore original recipe|원래 레시피로 복원
Obnoviť pôvodnú ingredienciu|Restore original ingredient|원래 식재료로 복원
Pôvodný recept je obnovený|Original recipe restored|원래 레시피로 복원했습니다
Pôvodná ingrediencia je obnovená|Original ingredient restored|원래 식재료로 복원했습니다
kusy (ks)|pieces (pcs)|개수(개)
Špajza|Pantry|팬트리
Špajza je prázdna.|The pantry is empty.|팬트리가 비어 있어요.
Ostatné chladené|Other chilled|기타 냉장
Koreniny|Spices|향신료
Oleje a omáčky|Oils & sauces|오일·소스
Pečivo|Bread|빵
Trvanlivé a konzervy|Pantry & tins|건식품·통조림
Orechy a semienka|Nuts & seeds|견과류·씨앗
Zatiaľ nemáte nič doma. Pridajte suroviny nižšie alebo odškrtnite veci v nákupe.|Nothing at home yet. Add ingredients below or tick off items while shopping.|아직 집에 있는 재료가 없어요. 아래에서 추가하거나 장보기에서 체크하세요.
Zásoby|Food at home|재고
Mrazené|Frozen|냉동
Zelenina|Vegetables|채소
Ovocie|Fruit|과일
Hodnota zásob asi|Stock worth about|재고 가치 약
Čerstvé:|Fresh:|신선 식품:
Chladnička je prázdna.|The fridge is empty.|냉장고가 비어 있어요.
Pridajte, čo máte doma, alebo odškrtnite veci v nákupe.|Add what you have at home, or tick items off in Shopping.|집에 있는 것을 추가하거나 장보기에서 항목을 체크하세요.
Ťuknite na surovinu pre detail|Tap an ingredient for details|재료를 누르면 자세히 볼 수 있어요
Naplánujme si jedlo na celý mesiac|Let's plan our meals for the whole month|한 달 식사를 계획해 봐요
Pár otázok o nás doma: kto je, čo máme radi a koľko chceme minúť. Z toho vznikne jedálniček, ciele pre každého a nákupný zoznam.|A few questions about our home: who eats, what we like and how much we want to spend. From that you get a meal plan, targets for everyone and a shopping list.|우리 집에 대한 몇 가지 질문: 누가 먹는지, 무엇을 좋아하는지, 얼마를 쓰고 싶은지. 이를 바탕으로 식단, 각자의 목표, 장보기 목록이 만들어집니다.
Zaberie to asi 3 minúty.|It takes about 3 minutes.|약 3분 걸립니다.
Farba stránky|Page colour|페이지 색상
Zelená|Green|초록
Modrá|Blue|파랑
Fialová|Violet|보라
Ružová|Pink|분홍
Oranžová|Orange|주황
Tyrkysová|Teal|청록
Sivá|Grey|회색
Vzhľad, farba a jazyk|Appearance, colour and language|화면, 색상, 언어
Balenie|Pack|포장
Cena|Price|가격
+ Nová ingrediencia|+ New ingredient|+ 새 식재료
+ Nový recept|+ New recipe|+ 새 레시피
+ Pridať balenie do zásob|+ Add a pack to your food at home|+ 재고에 한 팩 추가
Ak energiu nevyplníte, dopočíta sa z bielkovín, sacharidov a tukov.|If you leave energy empty, it's calculated from protein, carbs and fat.|에너지를 비워 두면 단백질, 탄수화물, 지방으로 계산됩니다.
Alergény|Allergens|알레르기 성분
Balenie a cena|Pack and price|포장과 가격
Bežné balenie|Usual pack|일반 포장
Cena balenia|Pack price|포장 가격
Cena porcie|Price per serving|1인분 가격
Chýba vám surovina?|Missing an ingredient?|원하는 식재료가 없나요?
Pridajte novú ingredienciu|Add a new ingredient|새 식재료를 추가하고
a potom sa k receptu vráťte.|and you'll come back to the recipe.|레시피로 돌아오세요.
Ciele sú výpočet podľa rovnice Mifflin-St Jeor. Pri zdravotných ťažkostiach sa poraďte s lekárom alebo nutričným terapeutom.|Targets are calculated with the Mifflin-St Jeor equation. If you have health problems, talk to a doctor or dietitian.|목표는 미플린-세인트 지어 공식으로 계산합니다. 건강 문제가 있으면 의사나 영양사와 상담하세요.
Databáza surovín|Ingredient database|식재료 데이터베이스
Doma v zásobách|At home|집에 있음
Druh|Type|종류
Energia|Energy|에너지
Hodnoty na 1 porciu. Takýto recept sa nepridáva do nákupu.|Values per serving. A recipe like this isn't added to the shopping list.|1인분 기준 값입니다. 이런 레시피는 장보기 목록에 추가되지 않습니다.
Hovädzie|Beef|소고기
Bravčové|Pork|돼지고기
Hydina|Poultry|가금류
Iné mäso|Other meat|기타 육류
Ryby|Fish|생선
Morské plody|Seafood|해산물
Vajcia|Eggs|달걀
Med|Honey|꿀
Mlieko a mliečne výrobky|Milk and dairy|우유·유제품
Rastlinné, bez živočíšnych zložiek|Plant-based, no animal products|식물성(동물성 성분 없음)
Hľadať ingredienciu|Search ingredients|식재료 검색
Hľadať ingredienciu, napr. kuracie|Search ingredients, e.g. chicken|식재료 검색 (예: 닭고기)
Ingrediencie|Ingredients|식재료
Jazyk · Language · 언어|Jazyk · Language · 언어|Jazyk · Language · 언어
Jednotka|Unit|단위
Kategória|Category|분류
Mesačný rozpočet na osobu|Monthly budget per person|1인당 월 예산
Najviac kalórií|Most calories|칼로리 높은 순
Napr. Babkina kapustnica|E.g. Grandma's cabbage soup|예: 할머니의 양배추 수프
Napr. Domáci syr|E.g. Homemade cheese|예: 수제 치즈
Nastavenia|Settings|설정
Nová ingrediencia|New ingredient|새 식재료
Nový recept|New recipe|새 레시피
Nutričné hodnoty|Nutrition values|영양 성분
Nutričné hodnoty na 100 g|Nutrition per 100 g|100 g당 영양 성분
Nutričné hodnoty na 100 ml|Nutrition per 100 ml|100 ml당 영양 성분
Nutričné hodnoty na 100 g alebo 100 ml|Nutrition per 100 g or 100 ml|100 g 또는 100 ml당 영양 성분
Nutričné hodnoty receptu sú zadané ručne, preto sa jeho suroviny nepridávajú do nákupu ani neodpisujú z chladničky.|This recipe's nutrition values were entered by hand, so its ingredients aren't added to shopping or taken from the fridge.|이 레시피의 영양 성분은 직접 입력한 값이라 장보기에 추가되거나 냉장고에서 차감되지 않습니다.
Názov|Name|이름
Názov receptu|Recipe name|레시피 이름
O aplikácii|About the app|앱 정보
Obchody, v ktorých nakupujete|Stores where you shop|이용하는 매장
Obrázok|Picture|그림
Obsahuje mäso|Contains meat|고기 포함
Orientačná cena balenia|Estimated pack price|예상 포장 가격
Podľa názvu|By name|이름순
Podľa zariadenia|Same as device|기기 설정에 따름
Počet porcií|Servings|인분 수
Pridajte suroviny s množstvom pre celý recept. Hodnoty na porciu sa dopočítajú a suroviny pôjdu do nákupu.|Add ingredients with amounts for the whole recipe. Values per serving are calculated and the ingredients go to the shopping list.|레시피 전체 분량으로 식재료를 추가하세요. 1인분 값이 계산되고 식재료는 장보기에 추가됩니다.
Pridať ingredienciu|Add ingredient|식재료 추가
Pridať recept|Add recipe|레시피 추가
Profily|Profiles|프로필
Recept je pridaný|Recipe added|레시피를 추가했습니다
Recept je uložený|Recipe saved|레시피를 저장했습니다
Recept je zmazaný|Recipe deleted|레시피를 삭제했습니다
Ingrediencia je pridaná|Ingredient added|식재료를 추가했습니다
Ingrediencia je uložená|Ingredient saved|식재료를 저장했습니다
Ingrediencia je zmazaná|Ingredient deleted|식재료를 삭제했습니다
Nastavenie je uložené|Setting saved|설정을 저장했습니다
Zadajte názov ingrediencie.|Enter the ingredient's name.|식재료 이름을 입력하세요.
Zadajte názov receptu.|Enter the recipe's name.|레시피 이름을 입력하세요.
Pridajte aspoň jednu ingredienciu s množstvom.|Add at least one ingredient with an amount.|분량과 함께 식재료를 하나 이상 추가하세요.
Zadajte energiu alebo bielkoviny, sacharidy a tuky na porciu.|Enter the energy, or protein, carbs and fat per serving.|1인분의 에너지나 단백질·탄수화물·지방을 입력하세요.
Bielkoviny, sacharidy a tuky spolu nemôžu mať viac ako 100 g na 100 g.|Protein, carbs and fat together can't exceed 100 g per 100 g.|단백질, 탄수화물, 지방의 합은 100 g당 100 g을 넘을 수 없습니다.
Energia nemôže byť viac ako 900 kcal na 100 g.|Energy can't be more than 900 kcal per 100 g.|에너지는 100 g당 900 kcal를 넘을 수 없습니다.
Nič sa nenašlo.|Nothing found.|찾을 수 없습니다.
Nie je v automatickom jedálničku|Not in the automatic meal plan|자동 식단에 포함 안 됨
Upraviť ingredienciu|Edit ingredient|식재료 수정
Zmazať túto ingredienciu?|Delete this ingredient?|이 식재료를 삭제할까요?
Upraviť|Edit|수정
⭐ Vlastná ingrediencia|⭐ My ingredient|⭐ 내 식재료
⭐ Moje|⭐ Mine|⭐ 내 항목
⭐ Moje recepty|⭐ My recipes|⭐ 내 레시피
Čerstvé|Fresh|신선 식품
Trvanlivé|Long-life|보존 식품
Čerstvé, kazí sa|Fresh, perishable|신선 식품(상하기 쉬움)
Trvanlivosť|Shelf life|보관성
Režim zobrazenia|Display mode|화면 모드
Svetlý|Light|라이트
Tmavý|Dark|다크
Spôsob zadania|How to enter|입력 방식
Tracker|Tracker|트래커
Ukladajú sa v tomto prehliadači a môžete ich použiť vo všetkých profiloch.|They're saved in this browser and you can use them in all profiles.|이 브라우저에 저장되며 모든 프로필에서 사용할 수 있습니다.
Ukladajú sa do vášho účtu a môžete ich použiť vo všetkých profiloch.|They're saved to your account and you can use them in all profiles.|내 계정에 저장되며 모든 프로필에서 사용할 수 있습니다.
Upraviť recept|Edit recipe|레시피 수정
Zmazať recept|Delete recipe|레시피 삭제
Zmazať tento recept?|Delete this recipe?|이 레시피를 삭제할까요?
Veľkosť balenia|Pack size|포장 크기
Viac|More|더보기
Vlastné ingrediencie|My ingredients|내 식재료
Vlastné recepty|My recipes|내 레시피
Vlastné ingrediencie a recepty|My ingredients and recipes|내 식재료와 레시피
Vlastný recept|My recipe|내 레시피
Vzhľad a jazyk|Appearance and language|화면과 언어
Zadať hodnoty ručne|Enter values by hand|직접 값 입력
Zaradiť do automatického jedálnička|Include in the automatic meal plan|자동 식단에 포함
Zatiaľ ju nepoužíva žiadny recept.|No recipe uses it yet.|아직 이 식재료를 쓰는 레시피가 없습니다.
Zatiaľ žiadne suroviny.|No ingredients yet.|아직 식재료가 없습니다.
Zatiaľ nemáte vlastný recept. Zložte ho z ingrediencií alebo zadajte hodnoty ručne.|You don't have your own recipe yet. Build one from ingredients or enter the values by hand.|아직 내 레시피가 없습니다. 식재료로 만들거나 값을 직접 입력하세요.
Zložiť z ingrediencií|Build from ingredients|식재료로 만들기
Zmena obchodov a nakupovania sa prejaví hneď v nákupnom zozname. Rozpočet a preferencie sa použijú pri ďalšom jedálničku.|Changes to stores and shopping show up in the shopping list right away. The budget and preferences are used for the next meal plan.|매장과 장보기 설정은 장보기 목록에 바로 반영됩니다. 예산과 선호도는 다음 식단에 적용됩니다.
Nutričné hodnoty sú orientačné, na 100 g alebo 100 ml suroviny. Ceny sú odhady, akcie z letákov ich spresnia.|Nutrition values are approximate, per 100 g or 100 ml. Prices are estimates; leaflet deals make them more precise.|영양 성분은 100 g 또는 100 ml 기준 근사값입니다. 가격은 추정치이며 전단 할인으로 더 정확해집니다.
gramy (g)|grams (g)|그램(g)
mililitre (ml)|millilitres (ml)|밀리리터(ml)
hodnoty na 100 g alebo 100 ml|values per 100 g or 100 ml|100 g 또는 100 ml 기준
každý krok na nový riadok|one step per line|한 줄에 한 단계씩
porcie|servings|인분
Databáza|Database|데이터베이스
Domov|Home|홈
Dobré ráno|Good morning|좋은 아침이에요
Dobrý deň|Hello|안녕하세요
Dobrý večer|Good evening|좋은 저녁이에요
Pokojnú noc|Have a peaceful night|편안한 밤 되세요
Najbližšie jedlo|Next meal|다음 식사
Recept|Recipe|레시피
Dnes máte všetko zjedené|You've eaten everything planned for today|오늘 식사를 모두 마쳤어요
Zajtra na raňajky|Tomorrow for breakfast|내일 아침
jedál zjedených|meals eaten|끼니 먹음
Najbližší nákup|Next shopping trip|다음 장보기
položiek ostáva kúpiť|items still to buy|개 더 사야 함
Nákup je hotový|Shopping done|장보기 완료
Do konca mesiaca|Until the end of the month|이번 달 남은 기간
rozpočet|budget|예산
Zásoby doma|Food at home|집에 있는 재고
Prázdna|Empty|비어 있음
Zajtra|Tomorrow|내일
Tento týždeň|This week|이번 주
Celý jedálniček|Full meal plan|전체 식단
Otvoriť denník|Open the diary|식사 기록 열기
Prezrieť recepty|Browse recipes|레시피 보기
Doplniť zásoby|Stock up|재고 채우기
Dnešný deň nie je v jedálničku.|Today isn't in your meal plan.|오늘은 식단에 없습니다.
Vytvorte nový jedálniček na tento mesiac.|Create a new meal plan for this month.|이번 달 새 식단을 만드세요.
Zvyšok zo včera|Leftovers from yesterday|어제 남은 음식
Uvarte aj na zajtra|Cook extra for tomorrow|내일 것도 함께 요리
Zapnúť tmavý režim|Switch to dark mode|다크 모드로 전환
Zapnúť svetlý režim|Switch to light mode|라이트 모드로 전환
zjedené|eaten|먹음
označiť ako zjedené|mark as eaten|먹음으로 표시
· správca|· admin|· 관리자
Cesta je príliš dlhá.|The path is too long.|경로가 너무 깁니다.
Dokument je príliš veľký.|The document is too large.|문서가 너무 큽니다.
Dokument musí byť objekt.|The document must be an object.|문서는 객체여야 합니다.
Limit služby AI je vyčerpaný.|The AI service limit has been reached.|AI 서비스 한도를 모두 사용했습니다.
Neplatná cesta.|Invalid path.|잘못된 경로입니다.
Neznáma požiadavka.|Unknown request.|알 수 없는 요청입니다.
Sem nemáte prístup.|You don't have access here.|접근 권한이 없습니다.
Služba AI neodpovedá.|The AI service isn't responding.|AI 서비스가 응답하지 않습니다.
Vyhľadávanie cez AI nie je zapnuté.|AI search is not turned on.|AI 검색이 켜져 있지 않습니다.
Účet neexistuje.|The account doesn't exist.|계정이 없습니다.
Odpoveď nie je JSON.|The response isn't JSON.|응답이 JSON 형식이 아닙니다.
Profily sú uložené v tomto prehliadači. Každý profil má vlastný jedálniček, nákup, chladničku a denník.|Profiles are saved in this browser. Each profile has its own meal plan, shopping, fridge and diary.|프로필은 이 브라우저에 저장됩니다. 프로필마다 식단, 장보기, 냉장고, 식사 기록이 따로 있습니다.
Profily sú uložené vo vašom účte a vidíte ich len vy. Každý profil má vlastný jedálniček, nákup, chladničku a denník.|Profiles are saved in your account and only you can see them. Each profile has its own meal plan, shopping, fridge and diary.|프로필은 내 계정에 저장되며 나만 볼 수 있습니다. 프로필마다 식단, 장보기, 냉장고, 식사 기록이 따로 있습니다.
`);

/* texts with numbers or names */
(()=>{const u=(s,L)=>s.replace(/(\d) ks\b/g,L==="en"?"$1 pcs":"$1개");
const pl=(n,one,many)=>+String(n).replace(",",".")===1?one:many;
const koMonth=s=>s.replace(/^(\d+)월 (\d{4})$/,"$2년 $1월");
const T=t=>trT(t);
I18N.en.rules.push(
 [/^(\d+) aktívne$/,"$1 active"],
 [/^(\d+) dní · (\d+) (?:osoba|osoby|osôb)$/,(m,a,b)=>`${a} days · ${b} ${pl(b,"person","people")}`],
 [/^([\d\s,.]+) g bielkovín$/,"$1 g protein"],
 [/^B (\S+) · S (\S+) · T (\S+) g$/,"P $1 · C $2 · F $3 g"],[/^(.+) kcal · B (.+) g · (.+) €\/porcia$/,"$1 kcal · P $2 g · $3 €/serving"],
 [/^(.+) kcal · B (.+) g · S (.+) g · T (.+) g$/,"$1 kcal · P $2 g · C $3 g · F $4 g"],
 [/^(\d+) nákupov do konca mesiaca$/,(m,a)=>`${a} shopping ${pl(a,"trip","trips")} until month end`],
 [/^(\d+) (?:obchod|obchody)$/,(m,a)=>`${a} ${pl(a,"store","stores")}`],
 [/^(\d+) porcia: (.+) kcal$/,"$1 serving: $2 kcal"],
 [/^(\d+) (?:recept|recepty|receptov)$/,(m,a)=>`${a} ${pl(a,"recipe","recipes")}`],
 [/^(\d+) (?:uložený profil|uložené profily|uložených profilov)$/,(m,a)=>`${a} saved ${pl(a,"profile","profiles")}`],
 [/^(\d+) × ([^·]+?)( \(akcia od (\d+) ks\))?$/,(m,a,b,c,d)=>`${a} × ${u(b,"en")}${c?` (deal from ${d} pcs)`:""}`],
 [/^potrebné (.+)$/,(m,a)=>`needed ${u(a,"en")}`],[/^doma (.+)$/,(m,a)=>`at home ${u(a,"en")}`],[/^do (\d.+)$/,"until $1"],
 [/^(\d+)\. nákup$/,"Trip $1"],[/^B (.+) g$/,"P $1 g"],[/^S (.+) g$/,"C $1 g"],[/^T (.+) g$/,"F $1 g"],
 [/^(.+) za porciu$/,"$1 per serving"],[/^Bielkoviny (\S+) g · Sacharidy (\S+) g · Tuky (\S+) g$/,"Protein $1 g · Carbs $2 g · Fat $3 g"],[/^· B (\S+) g · S (\S+) g · T (\S+) g$/,"· P $1 g · C $2 g · F $3 g"],[/^Najbližšie jedlo · (.+)$/,(m,a)=>"Next meal · "+T(a)],[/^Farba stránky: (.+)$/,(m,a)=>"Page colour: "+T(a)],[/^(.+): (zjedené|označiť ako zjedené)$/,(m,a,b)=>T(a)+": "+T(b)],[/^(\S+) (.+): (\d+)\/(\d+)$/,(m,a,b,c,d)=>T(a)+" "+b+": "+c+"/"+d],[/^(\d+) ingredienci(a|e|í)$/,(m,n)=>n+(n==="1"?" ingredient":" ingredients")],[/^Recepty s touto surovinou \((\d+)\)$/,"Recipes with this ingredient ($1)"],[/^Ingredienciu používa recept „(.+)“\. Najprv ju z neho odstráňte\.$/,"The recipe “$1” uses this ingredient. Remove it from the recipe first."],[/^Množstvo: (.+)$/,(m,a)=>"Amount: "+T(a)],[/^Odobrať: (.+)$/,(m,a)=>"Remove: "+T(a)],[/^Stravovanie · (\d+) ingredienci\S+ · (\d+) receptov$/,"Stravovanie · $1 ingredients · $2 recipes"],[/^Akcie z letákov \((\d+)\)$/,"Leaflet deals ($1)"],[/^(.+) \(správca\)$/,"$1 (admin)"],[/^Alergény: (.+)$/,(m,a)=>"Allergens: "+T(a)],
 [/^(.+) je doma v zásobách$/,"$1 is now in your food at home"],[/^(.+): \+(.+)$/,(m,a,b)=>`${a}: +${u(b,"en")}`],
 [/^Bazálny metabolizmus (.+)$/,"Basal metabolism $1"],[/^výdaj s pohybom (.+)$/,"with activity $1"],
 [/^Bez: (.+)$/,"Without $1"],[/^Nejem: (.+)$/,"No $1"],[/^Kúpené: (.+)$/,"Bought: $1"],[/^Menej: (.+)$/,"Less: $1"],[/^Viac: (.+)$/,"More: $1"],
 [/^Odstrániť: (.+)$/,"Remove: $1"],[/^Recept: (.+)$/,"Recipe: $1"],[/^Krok (\d+) z (\d+)$/,"Step $1 of $2"],[/^Do (\d+) min$/,"Up to $1 min"],
 [/^(.+): zjedené (\d+) z (\d+) jedál$/,"$1: ate $2 of $3 meals"],[/^([\d,.]+) porcie$/,"$1 servings"],
 [/^(.+)\. (\d+) receptov vyhovuje vašim filtrom\.$/,(m,a,b)=>`${a.replace(", bez: ",", without: ")}. ${b} recipes match your filters.`],
 [/^Máte doma \((\d+)\)$/,"At home ($1)"],
 [/^Plán je o (.+) nad rozpočtom\. .*$/,"The plan is $1 over budget. Create a new meal plan, or allow more stores or cuisines in your preferences."],
 [/^Profil (.+), zmeniť profil$/,(m,a)=>`Profile ${T(a)}, change profile`],[/^Profil „(.+)“ je uložený$/,"Profile “$1” saved"],[/^Profil „(.+)“ je zmazaný$/,"Profile “$1” deleted"],
 [/^Profil „(.+)“ sa uloží v tomto prehliadači\.$/,(m,a)=>`Profile “${T(a)}” will be saved in this browser.`],[/^Profil „(.+)“ sa uloží do vášho účtu a uvidíte ho len vy\.$/,"Profile “$1” will be saved to your account, visible only to you."],
 [/^Profil: (.+)$/,"Profile: $1"],[/^Rozpočet (.+)\/osoba\/mesiac$/,"Budget $1/person/month"],[/^rozpočet na (\d+) dní (.+)$/,"budget for $1 days $2"],
 [/^Jedálniček na (.+)$/,"Meal plan for $1"],[/^Dnes$/,"Today"],[/^(Dobré ráno|Dobrý deň|Dobrý večer|Pokojnú noc)(, (.+))?!$/,(m,a,b,c)=>T(a)+(c?", "+c:"")+"!"],
 [/^Našiel som (\d+) (?:akciu|akcie|akcií) a prepočítal ceny\. Pred nákupom si ich overte\.$/,(m,a)=>`Found ${a} ${pl(a,"deal","deals")} and updated prices. Check them before you shop.`],
 [/^Nové heslo pre (.+)$/,"New password for $1"],[/^(.+) \(správca\)$/,"$1 (admin)"],
 [/^(.*\d ks\b.*)$/,m=>u(m,"en")]);
I18N.ko.rules.push(
 [/^(\d+) aktívne$/,"$1개 적용"],
 [/^(\d+) dní · (\d+) (?:osoba|osoby|osôb)$/,"$1일 · $2명"],
 [/^([\d\s,.]+) g bielkovín$/,"단백질 $1 g"],
 [/^B (\S+) · S (\S+) · T (\S+) g$/,"단 $1 · 탄 $2 · 지 $3 g"],[/^(.+) kcal · B (.+) g · (.+) €\/porcia$/,"$1 kcal · 단백질 $2 g · 1인분 $3 €"],
 [/^(.+) kcal · B (.+) g · S (.+) g · T (.+) g$/,"$1 kcal · 단백질 $2 g · 탄수화물 $3 g · 지방 $4 g"],
 [/^(\d+) nákupov do konca mesiaca$/,"월말까지 장보기 $1회"],[/^(\d+) (?:obchod|obchody)$/,"매장 $1곳"],[/^(\d+) porcia: (.+) kcal$/,"$1인분: $2 kcal"],
 [/^(\d+) (?:recept|recepty|receptov)$/,"레시피 $1개"],[/^(\d+) (?:uložený profil|uložené profily|uložených profilov)$/,"저장된 프로필 $1개"],
 [/^(\d+) × ([^·]+?)( \(akcia od (\d+) ks\))?$/,(m,a,b,c,d)=>`${a} × ${u(b,"ko")}${c?` (${d}개 이상 구매 시 할인)`:""}`],
 [/^potrebné (.+)$/,(m,a)=>`필요량 ${u(a,"ko")}`],[/^doma (.+)$/,(m,a)=>`보유 ${u(a,"ko")}`],[/^do (\d.+)$/,"$1까지"],
 [/^(\d+)\. nákup$/,"$1번째 장보기"],[/^B (.+) g$/,"단백질 $1 g"],[/^S (.+) g$/,"탄수화물 $1 g"],[/^T (.+) g$/,"지방 $1 g"],
 [/^(.+) za porciu$/,"1인분 $1"],[/^Bielkoviny (\S+) g · Sacharidy (\S+) g · Tuky (\S+) g$/,"단백질 $1 g · 탄수화물 $2 g · 지방 $3 g"],[/^· B (\S+) g · S (\S+) g · T (\S+) g$/,"· 단백질 $1 g · 탄수화물 $2 g · 지방 $3 g"],[/^Najbližšie jedlo · (.+)$/,(m,a)=>"다음 식사 · "+T(a)],[/^Farba stránky: (.+)$/,(m,a)=>"페이지 색상: "+T(a)],[/^(.+): (zjedené|označiť ako zjedené)$/,(m,a,b)=>T(a)+": "+T(b)],[/^(\S+) (.+): (\d+)\/(\d+)$/,(m,a,b,c,d)=>T(a)+" "+b+": "+c+"/"+d],[/^(\d+) ingredienci(a|e|í)$/,"식재료 $1개"],[/^Recepty s touto surovinou \((\d+)\)$/,"이 식재료를 쓰는 레시피 ($1)"],[/^Ingredienciu používa recept „(.+)“\. Najprv ju z neho odstráňte\.$/,"“$1” 레시피에서 이 식재료를 사용합니다. 먼저 레시피에서 빼 주세요."],[/^Množstvo: (.+)$/,(m,a)=>"분량: "+T(a)],[/^Odobrať: (.+)$/,(m,a)=>"빼기: "+T(a)],[/^Stravovanie · (\d+) ingredienci\S+ · (\d+) receptov$/,"Stravovanie · 식재료 $1개 · 레시피 $2개"],[/^Akcie z letákov \((\d+)\)$/,"전단 할인 ($1)"],[/^(.+) \(správca\)$/,"$1 (관리자)"],[/^Alergény: (.+)$/,(m,a)=>"알레르기 성분: "+T(a)],
 [/^(.+) je doma v zásobách$/,"$1, 재고에 추가됨"],[/^(.+): \+(.+)$/,(m,a,b)=>`${a}: +${u(b,"ko")}`],
 [/^Bazálny metabolizmus (.+)$/,"기초대사량 $1"],[/^výdaj s pohybom (.+)$/,"활동 포함 $1"],
 [/^Bez: (.+)$/,"$1 제외"],[/^Nejem: (.+)$/,"$1 안 먹음"],[/^Kúpené: (.+)$/,"구매함: $1"],[/^Menej: (.+)$/,"줄이기: $1"],[/^Viac: (.+)$/,"늘리기: $1"],
 [/^Odstrániť: (.+)$/,"삭제: $1"],[/^Recept: (.+)$/,"레시피: $1"],[/^Krok (\d+) z (\d+)$/,"$2단계 중 $1단계"],[/^Do (\d+) min$/,"$1분 이내"],
 [/^(.+): zjedené (\d+) z (\d+) jedál$/,"$1: $3끼 중 $2끼 먹음"],[/^([\d,.]+) porcie$/,"$1인분"],
 [/^(.+)\. (\d+) receptov vyhovuje vašim filtrom\.$/,(m,a,b)=>`${a.replace(", bez: ",", 제외: ")}. 조건에 맞는 레시피 ${b}개.`],
 [/^Máte doma \((\d+)\)$/,"집에 있음 ($1)"],
 [/^Plán je o (.+) nad rozpočtom\. .*$/,"식단이 예산보다 $1 많습니다. 새 식단을 만들거나 설정에서 매장이나 요리 종류를 더 허용하세요."],
 [/^Profil (.+), zmeniť profil$/,(m,a)=>`프로필 ${T(a)}, 프로필 변경`],[/^Profil „(.+)“ je uložený$/,"“$1” 프로필이 저장되었습니다"],[/^Profil „(.+)“ je zmazaný$/,"“$1” 프로필이 삭제되었습니다"],
 [/^Profil „(.+)“ sa uloží v tomto prehliadači\.$/,(m,a)=>`“${T(a)}” 프로필은 이 브라우저에 저장됩니다.`],[/^Profil „(.+)“ sa uloží do vášho účtu a uvidíte ho len vy\.$/,"“$1” 프로필은 내 계정에 저장되며 나만 볼 수 있습니다."],
 [/^Profil: (.+)$/,"프로필: $1"],[/^Rozpočet (.+)\/osoba\/mesiac$/,"예산 1인 월 $1"],[/^rozpočet na (\d+) dní (.+)$/,"$1일 예산 $2"],
 [/^Jedálniček na (.+)$/,(m,a)=>`${koMonth(a)} 식단`],[/^(Dobré ráno|Dobrý deň|Dobrý večer|Pokojnú noc)(, (.+))?!$/,(m,a,b,c)=>(c?c+"님, ":"")+T(a)],[/^(\d+)월 (\d{4})$/,"$2년 $1월"],
 [/^Našiel som (\d+) (?:akciu|akcie|akcií) a prepočítal ceny\. Pred nákupom si ich overte\.$/,"할인 $1건을 찾아 가격을 다시 계산했습니다. 장보기 전에 확인하세요."],
 [/^Nové heslo pre (.+)$/,"$1의 새 비밀번호"],[/^(.+) \(správca\)$/,"$1 (관리자)"],
 [/^(.*\d ks\b.*)$/,m=>u(m,"ko")]);
})();

I18N.en.rules.push([/^\+ (.+)$/,(m,a)=>"+ "+trT(a)],[/^Odobrať štítok: (.+)$/,(m,a)=>"Remove tag: "+trT(a)]);
I18N.ko.rules.push([/^\+ (.+)$/,(m,a)=>"+ "+trT(a)],[/^Odobrať štítok: (.+)$/,(m,a)=>"태그 삭제: "+trT(a)]);
/* additional texts (v0.5.x): slovak|english|korean|german */
addDict(`
TESTOVACIA UKÁŽKA.|TEST PREVIEW.|테스트 미리보기.|TESTVORSCHAU.
Nie je to skutočná ochrana, účty sú len v tomto prehliadači. Správca: meno|This is not real protection, accounts exist only in this browser. Admin: name|실제 보안이 아니며 계정은 이 브라우저에만 있습니다. 관리자: 이름|Das ist kein echter Schutz, die Konten gibt es nur in diesem Browser. Administrator: Name
, heslo|, password|, 비밀번호|, Passwort
Hosť (ukážka)|Guest (demo)|게스트 (체험)|Gast (Demo)
Môj profil|My profile|내 프로필|Mein Profil
Vynechať jedlo|Skip meal|식사 건너뛰기|Mahlzeit auslassen
Jedlo vynechané, zásoby sa nemenia|Meal skipped, your stock stays unchanged|식사를 건너뛰었습니다. 재고는 그대로입니다.|Mahlzeit ausgelassen, die Vorräte bleiben unverändert
🏷️ Akcie a ceny|🏷️ Deals and prices|🏷️ 할인 및 가격|🏷️ Angebote und Preise
Akcie naposledy overené:|Deals last checked:|할인 마지막 확인:|Angebote zuletzt geprüft:
Ceny z akčných ponúk platia:|Prices from deals are valid:|할인 가격 적용 기간:|Preise aus Angeboten gelten:
Momentálne nie sú žiadne platné akcie, ceny sú orientačné odhady.|There are no valid deals at the moment, prices are estimates.|현재 유효한 할인이 없으며 가격은 추정치입니다.|Derzeit gibt es keine gültigen Angebote, die Preise sind Schätzwerte.
Týždenná aktualizácia akcií, hľadám…|Weekly deals update, searching…|주간 할인 업데이트, 검색 중…|Wöchentliche Aktualisierung der Angebote, ich suche…
V zásobách zatiaľ nič nie je, preto sa kupuje všetko. Čo máte doma, pridajte v časti Zásoby a plán aj nákup to hneď započítajú.|Nothing is in stock yet, so everything is bought. Add what you have at home under Food at home and the plan and shopping will count it right away.|재고에 아직 아무것도 없어 모든 것을 구매합니다. 집에 있는 것을 재고에 추가하면 식단과 장보기에 바로 반영됩니다.|In den Vorräten ist noch nichts, daher wird alles gekauft. Fügen Sie unter Vorräte hinzu, was Sie zu Hause haben, und Plan und Einkauf berücksichtigen es sofort.
pre celú domácnosť|for the whole household|온 가족용|für den ganzen Haushalt
Reporty a grafy|Reports and charts|리포트와 차트|Berichte und Diagramme
História je zatiaľ prázdna|History is empty so far|아직 기록이 없습니다|Der Verlauf ist noch leer
Keď v Denníku alebo na Dashboarde označíte jedlo ako zjedené, zapíše sa sem. Potom tu uvidíte reporty a grafy: kalórie, živiny a výdavky.|When you mark a meal as eaten in the Diary or on the Dashboard, it is recorded here. Then you will see reports and charts here: calories, nutrients and spending.|일기장이나 대시보드에서 식사를 먹은 것으로 표시하면 여기에 기록됩니다. 그러면 칼로리, 영양소, 지출 리포트와 차트를 볼 수 있습니다.|Wenn Sie im Tagebuch oder im Dashboard eine Mahlzeit als gegessen markieren, wird sie hier erfasst. Dann sehen Sie hier Berichte und Diagramme: Kalorien, Nährstoffe und Ausgaben.
Otvoriť denný tracker|Open the daily tracker|일일 트래커 열기|Tages-Tracker öffnen
Otvoriť tracker|Open the tracker|트래커 열기|Tracker öffnen
7 dní|7 days|7일|7 Tage
30 dní|30 days|30일|30 Tage
Všetko|All|전체|Alle
Stiahnuť CSV|Download CSV|CSV 다운로드|CSV herunterladen
Zjedené jedlá|Meals eaten|먹은 식사|Gegessene Mahlzeiten
Priemer kalórií|Average calories|평균 칼로리|Durchschnittliche Kalorien
Výdavky na jedlo|Food spending|식비|Ausgaben für Essen
Kalórie po dňoch|Calories by day|일별 칼로리|Kalorien pro Tag
Výdavky po dňoch|Spending by day|일별 지출|Ausgaben pro Tag
Ceny sú orientačné, podľa cien surovín v aplikácii.|Prices are estimates, based on the ingredient prices in the app.|가격은 앱의 식재료 가격 기준 추정치입니다.|Die Preise sind Richtwerte nach den Zutatenpreisen in der App.
Podiel živín z energie|Share of energy from nutrients|에너지 중 영양소 비율|Anteil der Nährstoffe an der Energie
bielkoviny|protein|단백질|Eiweiß
sacharidy|carbs|탄수화물|Kohlenhydrate
tuky|fat|지방|Fett
Jedlá podľa času|Meals by time|시간대별 식사|Mahlzeiten nach Tageszeit
Najčastejšie jedlá|Most frequent meals|가장 자주 먹은 식사|Häufigste Mahlzeiten
Najdrahšie jedlá|Most expensive meals|가장 비싼 식사|Teuerste Mahlzeiten
Zoznam zjedených jedál|List of meals eaten|먹은 식사 목록|Liste der gegessenen Mahlzeiten
Zatiaľ nič.|Nothing yet.|아직 없습니다.|Noch nichts.
Zatiaľ prázdne.|Empty so far.|아직 비어 있습니다.|Noch leer.
Dátum|Date|날짜|Datum
Jedlo (čas)|Meal (time)|식사 (시간)|Mahlzeit (Zeit)
Bielkoviny g|Protein g|단백질 g|Eiweiß g
Sacharidy g|Carbs g|탄수화물 g|Kohlenhydrate g
Tuky g|Fat g|지방 g|Fett g
Cena €|Price €|가격 €|Preis €
Upraviť údaje|Edit details|정보 수정|Daten bearbeiten
Zapísať miery|Log measurements|신체 치수 기록|Maße erfassen
Zapísať meranie|Log measurement|측정 기록|Messung erfassen
Nové meranie|New measurement|새 측정|Neue Messung
Meranie je zapísané|Measurement logged|측정이 기록되었습니다|Messung erfasst
Denné ciele|Daily targets|일일 목표|Tagesziele
Cieľ|Goal|목표|Ziel
Telo a miery|Body and measurements|몸과 신체 치수|Körper und Maße
Základné údaje|Basic details|기본 정보|Grunddaten
Uložiť údaje|Save details|정보 저장|Daten speichern
Údaje sú uložené|Details saved|정보가 저장되었습니다|Daten gespeichert
Pás|Waist|허리|Taille
Boky|Hips|엉덩이|Hüfte
Hrudník|Chest|가슴|Brust
Paža|Arm|팔|Oberarm
Stehno|Thigh|허벅지|Oberschenkel
Krk|Neck|목|Hals
Telesný tuk|Body fat|체지방|Körperfett
Cieľová hmotnosť|Target weight|목표 체중|Zielgewicht
kg, nepovinné|kg, optional|kg, 선택 사항|kg, optional
× zapísané|× logged|× 기록됨|× erfasst
Zatiaľ nemáte zapísané žiadne miery. Zapíšte prvé meranie a uvidíte, ako sa vyvíjate.|You haven't logged any measurements yet. Log your first measurement and you'll see how you're progressing.|아직 기록된 신체 치수가 없습니다. 첫 측정을 기록하면 변화를 볼 수 있습니다.|Sie haben noch keine Maße erfasst. Erfassen Sie die erste Messung und Sie sehen, wie Sie vorankommen.
Vyplňte aspoň jednu mieru.|Fill in at least one measurement.|최소 한 가지 치수를 입력하세요.|Füllen Sie mindestens ein Maß aus.
Vyplňte len to, čo ste merali. Obvody merajte krajčírskym metrom, ráno nalačno, vždy na rovnakom mieste.|Fill in only what you measured. Measure girths with a tape measure, in the morning on an empty stomach, always at the same spot.|측정한 것만 입력하세요. 둘레는 줄자로 아침 공복에 항상 같은 위치에서 재세요.|Füllen Sie nur aus, was Sie gemessen haben. Messen Sie Umfänge mit einem Maßband, morgens nüchtern und immer an derselben Stelle.
Skontrolujte meno, vek (1–110), výšku (80–250 cm) a hmotnosť (20–400 kg).|Check the name, age (1–110), height (80–250 cm) and weight (20–400 kg).|이름, 나이(1–110), 키(80–250 cm), 체중(20–400 kg)을 확인하세요.|Prüfen Sie Name, Alter (1–110), Größe (80–250 cm) und Gewicht (20–400 kg).
Rýchle úpravy stravovania|Quick diet tweaks|빠른 식단 조정|Schnelle Ernährungsanpassungen
Platia hneď, v jedálničku sa prejavia pri novom jedálničku.|They apply immediately and show up in the meal plan the next time you create one.|바로 적용되며 새 식단을 만들 때 반영됩니다.|Sie gelten sofort und zeigen sich beim nächsten Speiseplan.
Zameranie|Focus|중점|Schwerpunkt
Čas na varenie|Cooking time|조리 시간|Kochzeit
Kuchyne (nič = všetky)|Cuisines (none = all)|요리 종류 (선택 없음 = 전체)|Küchen (nichts = alle)
Čo nejete|What you don't eat|먹지 않는 것|Was Sie nicht essen
Všetko krok za krokom (sprievodca)|Everything step by step (wizard)|모든 것을 단계별로 (마법사)|Alles Schritt für Schritt (Assistent)
Nákup a rozpočet|Shopping and budget|장보기와 예산|Einkauf und Budget
nákup raz týždenne|shopping once a week|장보기 주 1회|Einkauf einmal pro Woche
nákup 2× týždenne|shopping twice a week|장보기 주 2회|Einkauf 2× pro Woche
v norme|normal|정상|normal
podváha|underweight|저체중|Untergewicht
nadváha|overweight|과체중|Übergewicht
obezita|obese|비만|Adipositas
Aktuálna verzia:|Current version:|현재 버전:|Aktuelle Version:
Pripravovaná|Upcoming|준비 중|In Vorbereitung
Zoznam zmien|Change log|변경 내역|Änderungsprotokoll
Pripojte tento profil k rodine: bude mať spoločný jedálniček, nákup a zásoby s ostatnými, každý si ale odškrtáva a sleduje svoje jedlá. Vlastný jedálniček tohto profilu sa po pripojení nezobrazí.|Join this profile to the family: it will share the meal plan, shopping and stock with the others, but everyone ticks off and tracks their own meals. This profile's own meal plan won't be shown once it is joined.|이 프로필을 가족에 연결하면 식단, 장보기, 재고를 다른 구성원과 공유하지만 각자 자신의 식사를 체크하고 기록합니다. 연결하면 이 프로필의 자체 식단은 표시되지 않습니다.|Verbinden Sie dieses Profil mit der Familie: Es teilt Speiseplan, Einkauf und Vorräte mit den anderen, aber jede Person hakt ihre Mahlzeiten selbst ab und verfolgt sie. Der eigene Speiseplan dieses Profils wird nach dem Verbinden nicht mehr angezeigt.
Tento profil je pripojený k rodine|This profile is joined to the family|이 프로필은 다음 가족에 연결되어 있습니다:|Dieses Profil ist mit der Familie verbunden
. Jedálniček, nákup, zásoby a ciele sú spoločné, denný tracker (čo ste zjedli) má každý svoj.|. The meal plan, shopping, stock and targets are shared; everyone has their own daily tracker (what you ate).|. 식단, 장보기, 재고, 목표는 공유되고 일일 트래커(먹은 것)는 각자 따로입니다.|. Speiseplan, Einkauf, Vorräte und Ziele sind gemeinsam, den Tages-Tracker (was Sie gegessen haben) hat jede Person für sich.
Vybraný profil ešte nemá jedálniček, najprv ho vytvorte tam.|The selected profile doesn't have a meal plan yet, create one there first.|선택한 프로필에 아직 식단이 없습니다. 먼저 그곳에서 식단을 만드세요.|Das gewählte Profil hat noch keinen Speiseplan, erstellen Sie ihn zuerst dort.
Profil je odpojený od rodiny|The profile has left the family|프로필이 가족에서 분리되었습니다|Das Profil wurde von der Familie getrennt
Oznámenia sú povolené|Notifications are allowed|알림이 허용되었습니다|Benachrichtigungen sind erlaubt
Oznámenia nie sú povolené|Notifications are not allowed|알림이 허용되지 않았습니다|Benachrichtigungen sind nicht erlaubt
Tento prehliadač oznámenia nepodporuje.|This browser doesn't support notifications.|이 브라우저는 알림을 지원하지 않습니다.|Dieser Browser unterstützt keine Benachrichtigungen.
Takto bude vyzerať pripomienka. Dobrú chuť!|This is what a reminder will look like. Enjoy your meal!|알림은 이렇게 표시됩니다. 맛있게 드세요!|So sieht eine Erinnerung aus. Guten Appetit!
Napite sa vody|Drink some water|물을 마시세요|Trinken Sie etwas Wasser
Dnes je deň meal prepu: navarte jedlá vopred.|Today is meal prep day: cook the meals ahead.|오늘은 밀프렙 날입니다. 식사를 미리 만들어 두세요.|Heute ist Meal-Prep-Tag: Kochen Sie die Mahlzeiten vor.
Dnes je nákupný deň, pozrite si nákupný zoznam.|Today is shopping day, take a look at the shopping list.|오늘은 장보는 날입니다. 장보기 목록을 확인하세요.|Heute ist Einkaufstag, sehen Sie sich die Einkaufsliste an.
Podľa nich sa počítajú kalórie a bielkoviny. Jedálniček sa nemení, len porcie.|Calories and protein are calculated from them. The meal plan doesn't change, only the portions.|이를 기준으로 칼로리와 단백질이 계산됩니다. 식단은 바뀌지 않고 1회 분량만 바뀝니다.|Danach werden Kalorien und Eiweiß berechnet. Der Speiseplan ändert sich nicht, nur die Portionen.
Tento účet zmazať nemôžete.|You can't delete this account.|이 계정은 삭제할 수 없습니다.|Dieses Konto können Sie nicht löschen.
Rola je zmenená.|The role has been changed.|역할이 변경되었습니다.|Die Rolle wurde geändert.
Účet je zmazaný.|The account has been deleted.|계정이 삭제되었습니다.|Das Konto wurde gelöscht.
Profil je zmazaný.|The profile has been deleted.|프로필이 삭제되었습니다.|Das Profil wurde gelöscht.
Nepodarilo sa načítať.|Couldn't load.|불러오지 못했습니다.|Das Laden ist fehlgeschlagen.
Týždeň je hotový|The week is ready|한 주 식단이 완성되었습니다|Die Woche ist fertig
Dátum;Jedlo (čas);Recept;kcal;Bielkoviny g;Sacharidy g;Tuky g;Cena €|Date;Meal (time);Recipe;kcal;Protein g;Carbs g;Fat g;Price €|날짜;식사(시간);레시피;kcal;단백질 g;탄수화물 g;지방 g;가격 €|Datum;Mahlzeit (Zeit);Rezept;kcal;Eiweiß g;Kohlenhydrate g;Fett g;Preis €
Nákupný zoznam je zoskupený podľa obchodov, každý obchod má medzisúčet a hore je prehľad „Nákup podľa obchodov“|The shopping list is grouped by store, each store has a subtotal and there is an overview "Shopping by store" at the top|장보기 목록이 매장별로 묶이고 매장마다 소계가 있으며 상단에 "매장별 장보기" 요약이 있습니다|Die Einkaufsliste ist nach Geschäften gruppiert, jedes Geschäft hat eine Zwischensumme und oben gibt es die Übersicht „Einkauf nach Geschäften“
Zásoby z chladničky a špajze vidno aj v nákupe: koľko ušetríte zo zásob a čo sa z nich použije|Stock from the fridge and pantry also shows in shopping: how much you save from stock and what gets used|냉장고와 식료품 저장실의 재고가 장보기에도 표시됩니다: 재고로 얼마나 절약하고 무엇을 쓰는지 보여줍니다|Die Vorräte aus Kühlschrank und Vorratskammer sieht man auch im Einkauf: wie viel Sie durch die Vorräte sparen und was davon verbraucht wird
Týždenný jedálniček jedným klikom podľa cieľov a rozpočtu (tlačidlo „Týždeň jedným klikom“)|A weekly meal plan in one click based on goals and budget ("One-click week" button)|목표와 예산에 맞춘 주간 식단을 한 번의 클릭으로 ("한 번에 한 주" 버튼)|Wochenspeiseplan mit einem Klick nach Zielen und Budget (Schaltfläche „Woche mit einem Klick“)
Rodinný režim: profil sa dá pripojiť k rodine so spoločným jedálničkom, nákupom a zásobami, každý má svoj tracker (serverová časť je pripravená v kóde)|Family mode: a profile can join a family with a shared meal plan, shopping and stock, each person has their own tracker (the server part is prepared in the code)|가족 모드: 프로필을 가족에 연결해 식단, 장보기, 재고를 공유하고 각자 자신의 트래커를 쓸 수 있습니다 (서버 부분은 코드에 준비되어 있습니다)|Familienmodus: Ein Profil kann sich mit einer Familie verbinden und Speiseplan, Einkauf und Vorräte teilen, jede Person hat ihren eigenen Tracker (der Serverteil ist im Code vorbereitet)
V profile je tlačidlo „Spustiť sprievodcu znova“ a tlačidlo Odhlásiť sa je vždy vľavo dole|The profile has a "Run the setup wizard again" button, and the Sign out button is always at the bottom left|프로필에 "마법사 다시 시작" 버튼이 있고 로그아웃 버튼은 항상 왼쪽 아래에 있습니다|Im Profil gibt es die Schaltfläche „Assistenten erneut starten“, und die Schaltfläche Abmelden ist immer links unten
Tmavšia prihlasovacia stránka a tlačidlo „Vyskúšať ukážku bez registrácie“, ktoré hneď otvorí ukážkový profil|A darker sign-in page and a "Try the demo without signing up" button that opens a sample profile right away|더 어두운 로그인 페이지와 체험 프로필을 바로 여는 "가입 없이 체험하기" 버튼|Eine dunklere Anmeldeseite und die Schaltfläche „Demo ohne Registrierung ausprobieren“, die sofort ein Beispielprofil öffnet
Pripomienky: čas jedla, pitný režim, deň meal prepu a nákupný deň (v Nastaveniach; hlásenie v aplikácii a oznámenie prehliadača, kým je stránka otvorená)|Reminders: meal time, drinking water, meal prep day and shopping day (in Settings; shown in the app and as a browser notification while the page is open)|알림: 식사 시간, 물 마시기, 밀프렙 날, 장보는 날 (설정에서; 페이지가 열려 있는 동안 앱과 브라우저 알림으로 표시)|Erinnerungen: Essenszeit, Trinken, Meal-Prep-Tag und Einkaufstag (in den Einstellungen; Hinweis in der App und als Browser-Benachrichtigung, solange die Seite geöffnet ist)
Farebná téma a svetlý/tmavý režim sa ukladajú k účtu a po prihlásení sa vrátia také, aké ste naposledy nastavili|The colour theme and light/dark mode are saved to your account and come back as you last set them after signing in|색상 테마와 라이트/다크 모드가 계정에 저장되어 로그인하면 마지막 설정 그대로 돌아옵니다|Farbthema und heller/dunkler Modus werden im Konto gespeichert und kehren nach der Anmeldung so zurück, wie Sie sie zuletzt eingestellt haben
Profil prerobený: karta pre každého člena s dennými cieľmi a telom a mierami vedľa seba, rýchle úpravy stravovania priamo v profile|Profile redesigned: a card for each member with daily targets and body and measurements side by side, quick diet tweaks right in the profile|프로필 개편: 구성원마다 일일 목표와 몸·신체 치수를 나란히 보여주는 카드, 프로필에서 바로 하는 빠른 식단 조정|Profil überarbeitet: eine Karte für jedes Mitglied mit Tageszielen sowie Körper und Maßen nebeneinander, schnelle Ernährungsanpassungen direkt im Profil
Telesné miery v čase (hmotnosť, pás, boky, hrudník, paža, stehno, krk, tuk) s grafom a cieľovou hmotnosťou, odhadom času a odporúčaným pitným režimom|Body measurements over time (weight, waist, hips, chest, arm, thigh, neck, fat) with a chart and target weight, time estimate and recommended fluid intake|시간에 따른 신체 치수(체중, 허리, 엉덩이, 가슴, 팔, 허벅지, 목, 체지방)를 그래프, 목표 체중, 예상 기간, 권장 수분 섭취량과 함께 제공|Körpermaße im Zeitverlauf (Gewicht, Taille, Hüfte, Brust, Oberarm, Oberschenkel, Hals, Fett) mit Diagramm und Zielgewicht, Zeitschätzung und empfohlener Trinkmenge
História a reporty za 7 dní, 30 dní alebo celé obdobie: kalórie, živiny, výdavky, grafy a export do CSV|History and reports for 7 days, 30 days or the whole period: calories, nutrients, spending, charts and CSV export|7일, 30일 또는 전체 기간의 기록과 리포트: 칼로리, 영양소, 지출, 차트, CSV 내보내기|Verlauf und Berichte für 7 Tage, 30 Tage oder den gesamten Zeitraum: Kalorien, Nährstoffe, Ausgaben, Diagramme und CSV-Export
Meškanie jedla: časovače na Dashboarde aj v Dennom trackeri, odpočítavanie do najbližšieho jedla a možnosť jedlo vynechať bez odpisu zo zásob|Late meals: timers on the Dashboard and in the Daily tracker, a countdown to the next meal, and the option to skip a meal without taking it from stock|식사 지연: 대시보드와 일일 트래커의 타이머, 다음 식사까지 카운트다운, 재고 차감 없이 식사 건너뛰기|Verspätete Mahlzeiten: Timer im Dashboard und im Tages-Tracker, Countdown bis zur nächsten Mahlzeit und die Möglichkeit, eine Mahlzeit ohne Abzug von den Vorräten auszulassen
Svetlé témy Micín, Žaby a Potkany majú výrazné obrysy kariet a polí a tmavšie pozadie, aby sa biele plochy nestrácali|The light themes Micín, Frogs and Rats have bold outlines on cards and fields and a darker background so white areas don't get lost|밝은 테마 Micín, 개구리, 쥐는 카드와 입력란의 윤곽이 뚜렷하고 배경이 더 어두워 흰 영역이 묻히지 않습니다|Die hellen Themen Micín, Frösche und Ratten haben deutliche Umrisse bei Karten und Feldern und einen dunkleren Hintergrund, damit weiße Flächen nicht untergehen
V menu je poradie Ingrediencie a Recepty, tlačidlo Odhlásiť sa je stále na dohľad|In the menu the order is Ingredients and Recipes, and the Sign out button is always in view|메뉴 순서가 식재료, 레시피로 바뀌었고 로그아웃 버튼이 항상 보입니다|Im Menü steht die Reihenfolge Zutaten und Rezepte, die Schaltfläche Abmelden ist immer in Sicht
Téma Micín je úplne bez zelenej: aj tmavnutie za oknami, oznámenia, chladnička a farba lišty prehliadača|The Micín theme has no green at all: also the darkening behind windows, notices, the fridge and the browser bar colour|Micín 테마에는 초록색이 전혀 없습니다: 창 뒤의 어두운 배경, 알림, 냉장고, 브라우저 막대 색까지|Das Thema Micín kommt völlig ohne Grün aus: auch das Abdunkeln hinter Fenstern, Hinweise, Kühlschrank und die Farbe der Browserleiste
Profilová fotka: nahranie, zmena a zmazanie|Profile photo: upload, change and delete|프로필 사진: 업로드, 변경, 삭제|Profilfoto: hochladen, ändern und löschen
Nová farebná téma Micín podľa kocúra Felixa a prekreslené tapety Žaby a Potkany (téma Potkany je sivá s ružovými prvkami)|A new Micín colour theme based on Felix the cat and redrawn Frogs and Rats wallpapers (the Rats theme is grey with pink elements)|고양이 펠릭스를 본뜬 새 색상 테마 Micín, 그리고 다시 그린 개구리와 쥐 배경화면 (쥐 테마는 회색에 분홍색 요소)|Ein neues Farbthema Micín nach dem Kater Felix und neu gezeichnete Hintergründe Frösche und Ratten (das Thema Ratten ist grau mit rosa Elementen)
Zoznam zmien pod účtom správcu a číslo verzie s kódovým menom na prihlásení|The change log under the admin account and the version number with its code name on the sign-in page|관리자 계정 아래의 변경 내역과 로그인 화면의 코드명이 붙은 버전 번호|Änderungsprotokoll unter dem Administratorkonto und die Versionsnummer mit Codenamen auf der Anmeldeseite
Správa pre administrátora: všetky účty a profily, zmena roly, reset hesla, zmazanie a otvorenie ako používateľ|Admin area: all accounts and profiles, role change, password reset, deletion and opening as a user|관리자 화면: 모든 계정과 프로필, 역할 변경, 비밀번호 재설정, 삭제, 사용자로 열기|Verwaltung für Administratoren: alle Konten und Profile, Rollenwechsel, Passwort zurücksetzen, Löschen und als Benutzer öffnen
Sekcie receptov (Testovacie, Kulturistické, Na chudnutie, Kórejské, Moje recepty) a 20 kórejských receptov s novými surovinami|Recipe sections (Test, Bodybuilding, Weight loss, Korean, My recipes) and 20 Korean recipes with new ingredients|레시피 섹션(테스트, 보디빌딩, 다이어트, 한식, 내 레시피)과 새 식재료가 포함된 한식 레시피 20개|Rezeptbereiche (Test, Bodybuilding, Abnehmen, Koreanisch, Meine Rezepte) und 20 koreanische Rezepte mit neuen Zutaten
Meal prep: každý deň, na dva dni, dvakrát týždenne, raz týždenne alebo len obedy vopred, s kartami pre deň varenia|Meal prep: every day, for two days, twice a week, once a week or just lunches ahead, with cards for the cooking day|밀프렙: 매일, 이틀 치, 주 2회, 주 1회 또는 점심만 미리, 요리하는 날용 카드 포함|Meal Prep: jeden Tag, für zwei Tage, zweimal pro Woche, einmal pro Woche oder nur Mittagessen vorab, mit Karten für den Kochtag
Panel „Akcie a ceny“ v nákupe, ryby a morské plody v preferenciách zvlášť|An "Deals and prices" panel in shopping, and fish and seafood listed separately in preferences|장보기의 "할인 및 가격" 패널, 선호 설정에서 생선과 해산물을 따로 표시|Bereich „Angebote und Preise“ im Einkauf, Fisch und Meeresfrüchte getrennt in den Einstellungen
Prvá pre-alpha verzia: nová prihlasovacia stránka s obrázkom, návodom krok za krokom, výberom jazyka (SK, EN, KO) a impressom|The first pre-alpha version: a new sign-in page with a picture, step-by-step guide, language choice (SK, EN, KO) and an imprint|첫 프리알파 버전: 그림, 단계별 안내, 언어 선택(SK, EN, KO), 저작권 표기가 있는 새 로그인 페이지|Erste Pre-Alpha-Version: neue Anmeldeseite mit Bild, Schritt-für-Schritt-Anleitung, Sprachauswahl (SK, EN, KO) und Impressum
Hodiny a dátum v hlavičke, časy jedál počas dňa a odpočítavanie do najbližšieho jedla|Clock and date in the header, meal times during the day and a countdown to the next meal|상단의 시계와 날짜, 하루 중 식사 시간, 다음 식사까지의 카운트다운|Uhr und Datum in der Kopfzeile, Essenszeiten im Tagesverlauf und Countdown bis zur nächsten Mahlzeit
Farebné témy S&B, Žaby a Potkany s tapetou|Colour themes S&B, Frogs and Rats with a wallpaper|배경화면이 있는 색상 테마 S&B, 개구리, 쥐|Farbthemen S&B, Frösche und Ratten mit Hintergrundbild
Účet správcu z nastavení servera, minimálne heslo 5 znakov, testovacie prihlásenie v artifacte|The admin account from the server settings, a minimum password of 5 characters, a test sign-in in the artifact|서버 설정에서 만든 관리자 계정, 최소 비밀번호 5자, 아티팩트의 테스트 로그인|Administratorkonto aus den Servereinstellungen, Mindestpasswort 5 Zeichen, Testanmeldung im Artifact
Nasadenie na GitHub Pages s ukážkou odkazu a skripty na inštaláciu a aktualizáciu servera|Deployment to GitHub Pages with a link preview and scripts for installing and updating the server|링크 미리보기가 있는 GitHub Pages 배포와 서버 설치 및 업데이트 스크립트|Bereitstellung auf GitHub Pages mit Link-Vorschau sowie Skripte zur Installation und Aktualisierung des Servers
Základ aplikácie: recepty, jedálniček na mesiac, nákupný zoznam, chladnička, denník, profily, jazyky SK/EN/KO, prihlásenie a registrácia na hosting|App foundation: recipes, a month's meal plan, shopping list, fridge, diary, profiles, SK/EN/KO languages, sign-in and registration on hosting|앱 기본 틀: 레시피, 월간 식단, 장보기 목록, 냉장고, 일기장, 프로필, SK/EN/KO 언어, 호스팅 로그인과 회원가입|Grundlage der App: Rezepte, Speiseplan für einen Monat, Einkaufsliste, Kühlschrank, Tagebuch, Profile, Sprachen SK/EN/KO, Anmeldung und Registrierung auf dem Hosting
splnené|reached|달성|erreicht
Nemčina ako štvrtý jazyk (SK, EN, DE, KO): všetky texty, suroviny, recepty aj zoznam zmien|German as the fourth language (SK, EN, DE, KO): all texts, ingredients, recipes and the change log|독일어가 네 번째 언어로 추가되었습니다(SK, EN, DE, KO): 모든 텍스트, 식재료, 레시피, 변경 내역|Deutsch als vierte Sprache (SK, EN, DE, KO): alle Texte, Zutaten, Rezepte und das Änderungsprotokoll
Doplnené chýbajúce preklady v angličtine a kórejčine: stav jedla (Nezjedené), Vynechať jedlo, História a reporty, Profil, Telo a miery, nákup podľa obchodov, upozornenia a ďalšie texty|Added missing English and Korean translations: meal status (Not eaten), Skip meal, History and reports, Profile, Body and measurements, shopping by store, notices and other texts|누락된 영어·한국어 번역 추가: 식사 상태(안 먹음), 식사 건너뛰기, 기록과 리포트, 프로필, 몸과 신체 치수, 매장별 장보기, 알림 등|Fehlende englische und koreanische Übersetzungen ergänzt: Mahlzeitenstatus (Nicht gegessen), Mahlzeit auslassen, Verlauf und Berichte, Profil, Körper und Maße, Einkauf nach Geschäften, Hinweise und weitere Texte
Preložené sú aj oznámenia prehliadača a hlavička exportu CSV; v nemčine sa ceny píšu s desatinnou čiarkou|Browser notifications and the CSV export header are translated too; in German prices use a decimal comma|브라우저 알림과 CSV 내보내기 머리글도 번역되었으며, 독일어에서는 가격에 소수점 쉼표를 사용합니다|Auch Browser-Benachrichtigungen und die Kopfzeile des CSV-Exports sind übersetzt; im Deutschen werden Preise mit Dezimalkomma geschrieben
Správca sa po prihlásení dostane rovno na stránku Správa a úvodný sprievodca sa mu zbytočne nespúšťa|After signing in, the administrator goes straight to the Admin page and the setup guide no longer starts needlessly|로그인하면 관리자는 바로 관리 페이지로 이동하며 초기 설정 마법사가 불필요하게 시작되지 않습니다|Nach der Anmeldung gelangt der Administrator direkt zur Verwaltungsseite, und der Einrichtungsassistent startet nicht unnötig
Balík pre hosting je bez súboru config.php, takže pri aktualizácii na FTP sa vyplnené nastavenia neprepíšu|The hosting package comes without config.php, so a FTP update does not overwrite your filled-in settings|호스팅용 패키지에는 config.php가 없으므로 FTP로 업데이트해도 입력한 설정이 덮어쓰이지 않습니다|Das Hosting-Paket enthält keine config.php, daher werden beim FTP-Update die ausgefüllten Einstellungen nicht überschrieben
Prihlásenie je tolerantnejšie na mobile: odstránia sa medzery navyše v mene aj v hesle a rozdielny zápis diakritiky, pole mena nepíše automaticky veľké písmeno|Sign-in is more forgiving on phones: extra spaces in the name and password and different ways of writing accents are ignored, and the name field no longer capitalises automatically|로그인이 휴대폰에서 더 관대해졌습니다. 이름과 비밀번호의 불필요한 공백과 악센트 표기 차이는 무시되고, 이름 입력란은 자동으로 대문자를 쓰지 않습니다|Die Anmeldung ist auf dem Handy nachsichtiger: überflüssige Leerzeichen in Name und Passwort sowie unterschiedliche Schreibweisen von Akzenten werden ignoriert, und das Namensfeld schreibt nicht mehr automatisch groß
Server si poradí aj s neviditeľným znakom alebo prázdnym riadkom v config.php (chyba „Cannot read properties of null“) a pri neplatnej odpovedi ukáže zrozumiteľnú hlášku|The server also copes with an invisible character or a blank line in config.php (the "Cannot read properties of null" error) and shows a clear message on an invalid reply|서버는 config.php의 보이지 않는 문자나 빈 줄("Cannot read properties of null" 오류)도 처리하고, 잘못된 응답에는 알아보기 쉬운 메시지를 표시합니다|Der Server kommt auch mit einem unsichtbaren Zeichen oder einer Leerzeile in config.php zurecht (Fehler „Cannot read properties of null“) und zeigt bei einer ungültigen Antwort eine verständliche Meldung
V sprievodcovi pri údajoch o ľuďoch sa zlé pole zvýrazní červeno a hláška povie presne, čo opraviť (napr. „Vek musí byť 1 až 120 rokov.“), pre každú osobu zvlášť; povolené hodnoty sú voľnejšie (vek 1–120, výška 40–250 cm, hmotnosť 3–400 kg) a pre deti a mladistvých sa energia počíta vhodnejším vzorcom|In the setup guide the wrong field in the people step is highlighted in red and the message says exactly what to fix (e.g. "Age must be 1 to 120 years."), for each person separately; the allowed values are wider (age 1–120, height 40–250 cm, weight 3–400 kg) and energy for children and teenagers is calculated with a more suitable formula|설정 마법사의 인원 단계에서 잘못된 입력란이 빨갛게 표시되고 무엇을 고쳐야 하는지(예: "나이는 1세에서 120세 사이여야 합니다.") 사람별로 정확히 안내합니다. 허용 범위가 넓어졌고(나이 1–120, 키 40–250cm, 몸무게 3–400kg) 어린이와 청소년의 에너지는 더 적합한 공식으로 계산합니다|Im Einrichtungsassistenten wird im Schritt Personen das falsche Feld rot markiert, und die Meldung nennt genau, was zu korrigieren ist (z. B. „Das Alter muss 1 bis 120 Jahre betragen.“), für jede Person einzeln; die erlaubten Werte sind weiter gefasst (Alter 1–120, Größe 40–250 cm, Gewicht 3–400 kg), und der Energiebedarf von Kindern und Jugendlichen wird mit einer geeigneteren Formel berechnet
Na prihlasovacej stránke je nová ilustrácia (robot-kuchár varí pre rodinu), ktorá sa pri zmene veľkosti okna aj na mobile prispôsobí bez useknutia loga|The sign-in page has a new illustration (a robot chef cooking for a family) that adapts when the window is resized and on mobile without cutting off the logo|로그인 페이지에 새 일러스트(가족을 위해 요리하는 로봇 셰프)가 추가되었으며 창 크기를 바꾸거나 모바일에서도 로고가 잘리지 않고 맞춰집니다|Die Anmeldeseite hat eine neue Illustration (ein Roboterkoch kocht für eine Familie), die sich bei Größenänderung des Fensters und auf dem Handy anpasst, ohne das Logo abzuschneiden
V sprievodcovi pribudli pomocné texty: ako vyplniť údaje o ľuďoch, aké hodnoty sú povolené a že názov profilu je meno, ktoré sa zobrazí na Dashboarde|The setup guide now has help texts: how to fill in the people, which values are allowed and that the profile name is the name shown on the Dashboard|설정 마법사에 도움말이 추가되었습니다: 인원 입력 방법, 허용되는 값, 그리고 프로필 이름이 대시보드에 표시되는 이름이라는 점|Der Einrichtungsassistent hat jetzt Hilfetexte: wie die Personen auszufüllen sind, welche Werte erlaubt sind und dass der Profilname der auf dem Dashboard angezeigte Name ist
Názov profilu je meno, pod ktorým sa profil zobrazí na Dashboarde (napríklad vaše meno alebo „Rodina Novákovci“). Neskôr ho môžete zmeniť.|The profile name is the name shown for this profile on the Dashboard (for example your name or "The Novak family"). You can change it later.|프로필 이름은 대시보드에 표시되는 이름입니다(예: 본인 이름 또는 "노바크 가족"). 나중에 변경할 수 있습니다.|Der Profilname ist der Name, unter dem das Profil auf dem Dashboard erscheint (zum Beispiel Ihr Name oder „Familie Novák“). Sie können ihn später ändern.
Ako vyplniť|How to fill it in|작성 방법|So füllen Sie es aus
Pridajte každého, kto sa bude stravovať (tlačidlo „+ Pridať ďalšiu osobu“). Do políčok píšte len čísla.|Add everyone who will be eating (the "+ Add another person" button). Type only numbers in the fields.|식사하는 모든 사람을 추가하세요("+ 사람 추가" 버튼). 입력란에는 숫자만 입력하세요.|Fügen Sie alle hinzu, die mitessen (Schaltfläche „+ Weitere Person hinzufügen“). Tragen Sie in die Felder nur Zahlen ein.
Povolené hodnoty: vek 1 až 120 rokov, výška 40 až 250 cm, hmotnosť 3 až 400 kg. Zlé políčko sa po stlačení „Ďalej“ zvýrazní červeno.|Allowed values: age 1 to 120 years, height 40 to 250 cm, weight 3 to 400 kg. A wrong field is highlighted in red after you press "Next".|허용 값: 나이 1~120세, 키 40~250cm, 몸무게 3~400kg. 잘못된 입력란은 "다음"을 누르면 빨갛게 표시됩니다.|Erlaubte Werte: Alter 1 bis 120 Jahre, Größe 40 bis 250 cm, Gewicht 3 bis 400 kg. Ein falsches Feld wird nach dem Klick auf „Weiter“ rot markiert.
Pre deti a mladistvých do 18 rokov je výpočet len orientačný a nenahrádza radu lekára alebo pediatra.|For children and teenagers under 18 the calculation is only a guide and does not replace the advice of a doctor or paediatrician.|18세 미만 어린이와 청소년의 계산은 참고용이며 의사나 소아과 의사의 조언을 대체하지 않습니다.|Für Kinder und Jugendliche unter 18 Jahren ist die Berechnung nur ein Richtwert und ersetzt nicht den Rat eines Arztes oder Kinderarztes.
Na prihlasovacej stránke serverovej verzie je tlačidlo ukážky bez registrácie: ukážkový profil beží len v prehliadači návštevníka a nič sa neukladá na server ani do databázy|The sign-in page of the server version has a button to try the demo without registering: the sample profile runs only in the visitor's browser and nothing is saved to the server or the database|서버 버전의 로그인 페이지에 가입 없이 체험하는 버튼이 추가되었습니다. 샘플 프로필은 방문자의 브라우저에서만 실행되며 서버나 데이터베이스에는 아무것도 저장되지 않습니다|Auf der Anmeldeseite der Serverversion gibt es eine Schaltfläche zum Ausprobieren ohne Registrierung: Das Beispielprofil läuft nur im Browser des Besuchers, und auf dem Server oder in der Datenbank wird nichts gespeichert
Otvorí ukážkový profil s hotovým jedálničkom. Nič sa neukladá na server a účet netreba.|Opens a sample profile with a ready meal plan. Nothing is saved to the server and no account is needed.|완성된 식단이 있는 샘플 프로필을 엽니다. 서버에는 아무것도 저장되지 않으며 계정이 필요 없습니다.|Öffnet ein Beispielprofil mit fertigem Speiseplan. Es wird nichts auf dem Server gespeichert und kein Konto ist nötig.
V ukážke to nie je možné. Vytvorte si účet.|This is not possible in the demo. Create an account.|체험에서는 사용할 수 없습니다. 계정을 만드세요.|Das ist in der Demo nicht möglich. Erstellen Sie ein Konto.
Nové logo aplikácie: robot kuchár s modrými očami na prekríženej lyžici a vidličke v zlatom odznaku s tromi hviezdami; je v ponuke, na prihlasovacej stránke aj ako ikonka v záložke prehliadača|New app logo: a robot chef with blue eyes on a crossed spoon and fork in a golden badge with three stars; it is in the menu, on the sign-in page and as the browser tab icon|새 앱 로고: 별 세 개가 있는 금색 배지 안에서 교차한 숟가락과 포크 위에 있는 파란 눈의 로봇 셰프이며, 메뉴, 로그인 페이지, 브라우저 탭 아이콘에 사용됩니다|Neues App-Logo: ein Roboterkoch mit blauen Augen auf gekreuztem Löffel und Gabel in einem goldenen Abzeichen mit drei Sternen; es ist im Menü, auf der Anmeldeseite und als Symbol im Browser-Tab zu sehen
Na prihlasovacej stránke je značka vývojára DuLabs|The sign-in page shows the DuLabs developer mark|로그인 페이지에 개발사 DuLabs 표시가 추가되었습니다|Die Anmeldeseite zeigt das Entwicklerzeichen DuLabs
Pri obchodoch sa všade zobrazujú ich loga (Lidl, Kaufland, Tesco, Billa, COOP Jednota, Biedronka): v nákupe, v prehľade „Nákup podľa obchodov“, pri akciách z letákov aj pri výbere obchodov; neznámy obchod ostáva s písmenom|Store logos are shown everywhere stores appear (Lidl, Kaufland, Tesco, Billa, COOP Jednota, Biedronka): in shopping, in the "Shopping by store" overview, for leaflet deals and when choosing stores; an unknown store keeps its letter|매장이 표시되는 모든 곳에 로고가 표시됩니다(Lidl, Kaufland, Tesco, Billa, COOP Jednota, Biedronka): 장보기, "매장별 장보기" 요약, 전단 행사, 매장 선택 화면. 알 수 없는 매장은 글자로 표시됩니다|Überall, wo Geschäfte erscheinen, werden ihre Logos angezeigt (Lidl, Kaufland, Tesco, Billa, COOP Jednota, Biedronka): im Einkauf, in der Übersicht „Einkauf nach Geschäften“, bei Prospektangeboten und bei der Geschäftsauswahl; ein unbekanntes Geschäft behält den Buchstaben
Doplňte meno.|Enter a name.|이름을 입력하세요.|Bitte einen Namen eingeben.
Vek musí byť 1 až 120 rokov.|Age must be 1 to 120 years.|나이는 1세에서 120세 사이여야 합니다.|Das Alter muss 1 bis 120 Jahre betragen.
Výška musí byť 40 až 250 cm.|Height must be 40 to 250 cm.|키는 40cm에서 250cm 사이여야 합니다.|Die Größe muss 40 bis 250 cm betragen.
Hmotnosť musí byť 3 až 400 kg.|Weight must be 3 to 400 kg.|몸무게는 3kg에서 400kg 사이여야 합니다.|Das Gewicht muss 3 bis 400 kg betragen.
Osoba 1:|Person 1:|1번째 사람:|Person 1:
Osoba 2:|Person 2:|2번째 사람:|Person 2:
Osoba 3:|Person 3:|3번째 사람:|Person 3:
Osoba 4:|Person 4:|4번째 사람:|Person 4:
Osoba 5:|Person 5:|5번째 사람:|Person 5:
Osoba 6:|Person 6:|6번째 사람:|Person 6:
Žaby|Frogs|개구리|Frösche
Potkany|Rats|쥐|Ratten
`);

/* additional rules with numbers or names (v0.5.x), for en, ko and de */
(()=>{const pl=(n,one,many)=>+String(n).replace(",",".")===1?one:many;const T=t=>trT(t);
const BM=/^(podváha|v norme|nadváha|obezita) \(orientačne, nerozlišuje svaly a tuk\)$/;
I18N.en.rules.push(
 [/^(.+) kg (dole|hore)$/,(m,a,w)=>`${a} kg ${w==="dole"?"to lose":"to gain"}`],
 [/^(.+): nezjedené, meškanie (.+)$/,(m,a,b)=>`${T(a)}: not eaten, ${b} late`],[/^(.+): nezjedené$/,(m,a)=>`${T(a)}: not eaten`],
 [/^Profil (.+), otvoriť sekciu Profil$/,(m,a)=>`Profile ${T(a)}, open the Profile section`],
 [/^(Chladnička|Špajza): (\d+)$/,(m,a,n)=>`${T(a)}: ${n}`],
 [/^(\d+) (?:položka|položky|položiek)$/,(m,n)=>`${n} ${pl(n,"item","items")}`],
 [/^Plán aj nákup s nimi počítajú, preto ich nekupujete znova\. Zo zásob sa použije (\d+) (?:surovina|surovín) ?, ušetríte asi$/,(m,n)=>`The plan and shopping count them, so you don't buy them again. From stock, ${n} ${pl(n,"ingredient","ingredients")} will be used, saving about`],
 [/^Plán aj nákup s nimi počítajú, preto ich nekupujete znova\. Zo zásob sa použije (\d+) (?:surovina|surovín), ušetríte asi$/,(m,n)=>`The plan and shopping count them, so you don't buy them again. From stock, ${n} ${pl(n,"ingredient","ingredients")} will be used, saving about`],
 [/^(\d+) (?:deň|dni|dní) so záznamom$/,(m,n)=>`${n} ${pl(n,"day","days")} with entries`],
 [/^za deň, cieľ (.+)$/,"per day, goal $1"],[/^≈ (.+) za deň$/,"≈ $1 per day"],[/^cieľ (.+)$/,"goal $1"],
 [/^(\d+) (?:rok|roky|rokov)$/,(m,n)=>`${n} ${pl(n,"year","years")}`],
 [BM,(m,a)=>`${T(a)} (approximate, doesn't distinguish muscle from fat)`],
 [/^Rozumné rozpätie hmotnosti pre vašu výšku: (.+) kg\. Odporúčaný pitný režim asi (.+) l denne\.$/,"A reasonable weight range for your height: $1 kg. Recommended fluid intake is about $2 l a day."],
 [/^Pri dodržaní plánu približne (.+) týždňov \((.+) kg týždenne\)\.$/,"If you stick to the plan, in about $1 weeks ($2 kg per week)."],
 [/^Vývoj hmotnosti \((.+)\)$/,"Weight trend ($1)"],
 [/^Týždeň je hotový: nákup asi (.+) z rozpočtu (.+)$/,"The week is ready: shopping about $1 of a $2 budget"],
 [/^(\d+) jedál · asi (\d+) min$/,(m,a,b)=>`${a} ${pl(a,"meal","meals")} · about ${b} min`],
 [/^Deň varenia: (.+)$/,(m,a)=>"Cooking day: "+T(a)],
 [/^V tento deň nakúpite a uvaríte (obedy|obedy a večere) na (\d+) (?:deň|dni|dní)\. Rozdeľte do krabičiek: čo sa nezje do 3 dní, patrí do mrazničky\.$/,(m,a,n)=>`On this day you shop and cook ${a==="obedy"?"lunches":"lunches and dinners"} for ${n} ${pl(n,"day","days")}. Portion them into boxes: whatever won't be eaten within 3 days goes in the freezer.`],
 [/^(\d+) porcií do (chladničky|mrazničky)$/,(m,n,w)=>`${n} ${pl(n,"serving","servings")} for the ${w==="chladničky"?"fridge":"freezer"}`],
 [/^od (.+) do (.+)$/,"from $1 to $2"],[/^\((\d+) akčných cien\)$/,"($1 deal prices)"],[/^(.+) o (\d{1,2}:\d{2})$/,"$1 at $2"],
 [/^Verzia (.+)$/,"Version $1"],[/^· kódové meno „(.+)“$/,"· code name “$1”"],
 [/^🔔 (.+)$/,(m,a)=>"🔔 "+T(a)],[/^Je čas: (.+)$/,(m,a)=>"Time for: "+T(a)],[/^Za (\d+) min: (.+)$/,(m,n,a)=>`In ${n} min: ${T(a)}`],
 [/^Napite sa vody \(denne asi (.+) l\)$/,"Drink some water (about $1 l a day)"]);
I18N.ko.rules.push(
 [/^(.+) kg (dole|hore)$/,(m,a,w)=>`${a} kg ${w==="dole"?"감량 필요":"증량 필요"}`],
 [/^(.+): nezjedené, meškanie (.+)$/,(m,a,b)=>`${T(a)}: 안 먹음, ${b} 지연`],[/^(.+): nezjedené$/,(m,a)=>`${T(a)}: 안 먹음`],
 [/^Profil (.+), otvoriť sekciu Profil$/,(m,a)=>`프로필 ${T(a)}, 프로필 섹션 열기`],
 [/^(Chladnička|Špajza): (\d+)$/,(m,a,n)=>`${T(a)}: ${n}`],
 [/^(\d+) (?:položka|položky|položiek)$/,"$1개 항목"],
 [/^Plán aj nákup s nimi počítajú, preto ich nekupujete znova\. Zo zásob sa použije (\d+) (?:surovina|surovín), ušetríte asi$/,"식단과 장보기에 이미 반영되어 다시 사지 않습니다. 재고에서 식재료 $1개를 사용하며 절약 금액은 약"],
 [/^(\d+) (?:deň|dni|dní) so záznamom$/,"기록이 있는 날 $1일"],
 [/^za deň, cieľ (.+)$/,"하루 기준, 목표 $1"],[/^≈ (.+) za deň$/,"≈ 하루 $1"],[/^cieľ (.+)$/,"목표 $1"],
 [/^(\d+) (?:rok|roky|rokov)$/,"$1세"],
 [BM,(m,a)=>`${T(a)} (대략적이며 근육과 지방을 구분하지 않음)`],
 [/^Rozumné rozpätie hmotnosti pre vašu výšku: (.+) kg\. Odporúčaný pitný režim asi (.+) l denne\.$/,"키에 적절한 체중 범위: $1 kg. 권장 수분 섭취량은 하루 약 $2 l입니다."],
 [/^Pri dodržaní plánu približne (.+) týždňov \((.+) kg týždenne\)\.$/,"계획을 지키면 약 $1주 ($2 kg/주)."],
 [/^Vývoj hmotnosti \((.+)\)$/,"체중 변화 ($1)"],
 [/^Týždeň je hotový: nákup asi (.+) z rozpočtu (.+)$/,"한 주 식단 완성: 장보기 약 $1 (예산 $2)"],
 [/^(\d+) jedál · asi (\d+) min$/,"$1끼 · 약 $2분"],
 [/^Deň varenia: (.+)$/,(m,a)=>"요리하는 날: "+T(a)],
 [/^V tento deň nakúpite a uvaríte (obedy|obedy a večere) na (\d+) (?:deň|dni|dní)\. Rozdeľte do krabičiek: čo sa nezje do 3 dní, patrí do mrazničky\.$/,(m,a,n)=>`이 날 장을 보고 ${n}일 치 ${a==="obedy"?"점심":"점심과 저녁"}을 만듭니다. 용기에 나눠 담고 3일 안에 먹지 않을 것은 냉동하세요.`],
 [/^(\d+) porcií do (chladničky|mrazničky)$/,(m,n,w)=>`${w==="chladničky"?"냉장":"냉동"} ${n}인분`],
 [/^od (.+) do (.+)$/,"$1부터 $2까지"],[/^\((\d+) akčných cien\)$/,"(할인 가격 $1개)"],[/^(.+) o (\d{1,2}:\d{2})$/,"$1 $2"],
 [/^Verzia (.+)$/,"버전 $1"],[/^· kódové meno „(.+)“$/,"· 코드명 “$1”"],
 [/^🔔 (.+)$/,(m,a)=>"🔔 "+T(a)],[/^Je čas: (.+)$/,(m,a)=>"식사 시간: "+T(a)],[/^Za (\d+) min: (.+)$/,(m,n,a)=>`${n}분 후: ${T(a)}`],
 [/^Napite sa vody \(denne asi (.+) l\)$/,"물을 마시세요 (하루 약 $1 l)"]);
I18N.de.rules.push(
 [/^(.+) kg (dole|hore)$/,(m,a,w)=>`${a} kg ${w==="dole"?"abzunehmen":"zuzunehmen"}`],
 [/^(.+): nezjedené, meškanie (.+)$/,(m,a,b)=>`${T(a)}: nicht gegessen, ${b} Verspätung`],[/^(.+): nezjedené$/,(m,a)=>`${T(a)}: nicht gegessen`],
 [/^Profil (.+), otvoriť sekciu Profil$/,(m,a)=>`Profil ${T(a)}, Bereich Profil öffnen`],
 [/^(Chladnička|Špajza): (\d+)$/,(m,a,n)=>`${T(a)}: ${n}`],
 [/^(\d+) (?:položka|položky|položiek)$/,(m,n)=>`${n} ${pl(n,"Position","Positionen")}`],
 [/^Plán aj nákup s nimi počítajú, preto ich nekupujete znova\. Zo zásob sa použije (\d+) (?:surovina|surovín), ušetríte asi$/,(m,n)=>`Plan und Einkauf berücksichtigen sie, deshalb kaufen Sie sie nicht noch einmal. Aus den Vorräten ${pl(n,"wird","werden")} ${n} ${pl(n,"Zutat","Zutaten")} verwendet, Sie sparen etwa`],
 [/^(\d+) (?:deň|dni|dní) so záznamom$/,(m,n)=>`${n} ${pl(n,"Tag","Tage")} mit Einträgen`],
 [/^za deň, cieľ (.+)$/,"pro Tag, Ziel $1"],[/^≈ (.+) za deň$/,"≈ $1 pro Tag"],[/^cieľ (.+)$/,"Ziel $1"],
 [/^(\d+) (?:rok|roky|rokov)$/,"$1 Jahre"],
 [BM,(m,a)=>`${T(a)} (Richtwert, unterscheidet nicht zwischen Muskeln und Fett)`],
 [/^Rozumné rozpätie hmotnosti pre vašu výšku: (.+) kg\. Odporúčaný pitný režim asi (.+) l denne\.$/,"Vernünftiger Gewichtsbereich für Ihre Größe: $1 kg. Empfohlene Trinkmenge etwa $2 l pro Tag."],
 [/^Pri dodržaní plánu približne (.+) týždňov \((.+) kg týždenne\)\.$/,"Wenn Sie sich an den Plan halten, in etwa $1 Wochen ($2 kg pro Woche)."],
 [/^Vývoj hmotnosti \((.+)\)$/,"Gewichtsverlauf ($1)"],
 [/^Týždeň je hotový: nákup asi (.+) z rozpočtu (.+)$/,"Die Woche ist fertig: Einkauf etwa $1 bei einem Budget von $2"],
 [/^(\d+) jedál · asi (\d+) min$/,(m,a,b)=>`${a} ${pl(a,"Mahlzeit","Mahlzeiten")} · etwa ${b} Min.`],
 [/^Deň varenia: (.+)$/,(m,a)=>"Kochtag: "+T(a)],
 [/^V tento deň nakúpite a uvaríte (obedy|obedy a večere) na (\d+) (?:deň|dni|dní)\. Rozdeľte do krabičiek: čo sa nezje do 3 dní, patrí do mrazničky\.$/,(m,a,n)=>`An diesem Tag kaufen Sie ein und kochen ${a==="obedy"?"Mittagessen":"Mittag- und Abendessen"} für ${n} ${pl(n,"Tag","Tage")}. Teilen Sie alles in Boxen auf: Was Sie nicht innerhalb von 3 Tagen essen, kommt ins Gefrierfach.`],
 [/^(\d+) porcií do (chladničky|mrazničky)$/,(m,n,w)=>`${n} ${pl(n,"Portion","Portionen")} für ${w==="chladničky"?"den Kühlschrank":"das Gefrierfach"}`],
 [/^od (.+) do (.+)$/,"von $1 bis $2"],[/^\((\d+) akčných cien\)$/,"($1 Angebotspreise)"],[/^(.+) o (\d{1,2}:\d{2})$/,"$1 um $2"],
 [/^Verzia (.+)$/,"Version $1"],[/^· kódové meno „(.+)“$/,"· Codename „$1“"],
 [/^🔔 (.+)$/,(m,a)=>"🔔 "+T(a)],[/^Je čas: (.+)$/,(m,a)=>"Zeit für: "+T(a)],[/^Za (\d+) min: (.+)$/,(m,n,a)=>`In ${n} Min.: ${T(a)}`],
 [/^Napite sa vody \(denne asi (.+) l\)$/,"Trinken Sie etwas Wasser (etwa $1 l pro Tag)"]);
for(const L of [I18N.en,I18N.ko,I18N.de])L.rules.push([/^(.+?)\. (Ciele sú výpočet podľa rovnice Mifflin-St Jeor a slúžia na orientáciu\. .*)$/,(m,a,b)=>T(a)+". "+T(b)]);
})();

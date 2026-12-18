/* ingredients: id|name|category|kcal|protein|carbs|fat (per 100 g)|€ per kg (estimate)|pack g|allergens|kind|shelf (f fresh, p pantry) */
const RAW_ING=`ovs|Ovsené vločky|tr|372|13|60|7|1.6|500|G||p
mli|Mlieko 1,5 %|mli|46|3.3|4.8|1.5|0.95|1000|M|dairy|f
jog|Biely jogurt|mli|66|4.5|5.5|3|2.4|400|M|dairy|f
grj|Grécky jogurt|mli|73|10|4|2|4.5|400|M|dairy|f
tva|Tvaroh polotučný|mli|110|13|3.5|4.5|4.4|250|M|dairy|f
vaj|Vajcia|mli|143|12.6|0.7|9.5|4|550|E|egg|p
eid|Syr eidam 30 %|mli|264|30|0|16|8|250|M|dairy|p
moz|Mozzarella|mli|240|18|1|18|8|125|M|dairy|f
bry|Bryndza|mli|258|18|1.5|20|12|125|M|dairy|f
sme|Kyslá smotana 15 %|mli|160|2.7|3.5|15|3.5|200|M|dairy|f
mas|Maslo|mli|740|0.7|0.6|82|6|250|M|dairy|p
tof|Tofu|mli|144|15|3|8.7|7.5|180|S||f
kup|Kuracie prsia|mas|110|23|0|1.5|8|500||poultry|f
kus|Kuracie stehná bez kosti|mas|160|19|0|9|6.5|500||poultry|f
brk|Bravčové karé|mas|143|21|0|6|7.5|500||pork|f
hmt|Mleté hovädzie mäso|mas|176|20|0|10|10|500||beef|f
sla|Údená slanina|mas|448|13|0|44|10|150||pork|f
klo|Údená klobása|mas|300|15|2|26|8|250||pork|f
sun|Morčacia šunka|mas|105|19|1.5|2.5|10|100||poultry|f
los|Losos|mas|208|20|0|13|22|250|F|fish|f
tre|Treska filé mrazená|mr|82|18|0|0.8|9|400|F|fish|p
kre|Krevety mrazené|mr|99|24|0.2|0.3|18|250|K|sea|p
tun|Tuniak vo vlastnej šťave|tr|116|26|0|1|12|120|F|fish|p
sos|Červená šošovica|tr|349|24|60|1.5|2.6|500|||p
cic|Cícer v konzerve|tr|139|7|20|2.6|4.1|240|||p
faz|Červená fazuľa v konzerve|tr|127|8.7|22|0.5|3.8|240|||p
ryz|Ryža|tr|360|7|79|0.6|2|1000|||p
ces|Cestoviny|tr|360|13|72|1.5|1.8|500|G||p
kss|Kuskus|tr|376|12.8|77|0.6|3.2|500|G||p
poh|Pohánka|tr|343|13|72|3.4|3.5|500|||p
muk|Múka hladká|tr|364|10|76|1|0.8|1000|G||p
chl|Chlieb kváskový|pec|250|8.5|48|1.5|3.2|500|G||p
tor|Tortilly|pec|310|8|51|8|6|250|G||p
zem|Zemiaky|zel|77|2|17|0.1|0.9|2000|||p
cib|Cibuľa|zel|40|1.1|9|0.1|1.2|1000|||p
csn|Cesnak|zel|149|6.4|33|0.5|6|100|||p
mrk|Mrkva|zel|41|0.9|10|0.2|1|1000|||p
pap|Paprika|zel|31|1|6|0.3|4|150|||f
par|Paradajky|zel|18|0.9|3.9|0.2|3|100|||f
uho|Uhorka|zel|15|0.7|3.6|0.1|2.5|300|||f
bro|Brokolica|zel|34|2.8|7|0.4|3.5|400|||f
kap|Biela kapusta|zel|25|1.3|6|0.1|1|1000|||p
kys|Kyslá kapusta|zel|19|0.9|4.3|0.1|2|500|||p
cuk|Cuketa|zel|17|1.2|3.1|0.3|2.8|250|||f
sam|Šampiňóny|zel|22|3.1|3.3|0.3|4.4|250|||f
zlr|Zeler buľvový|zel|42|1.5|9|0.3|2|500|Z||f
sal|Ľadový šalát|zel|14|0.9|3|0.1|3|400|||f
jab|Jablká|ovo|52|0.3|14|0.2|1.6|1000|||p
ban|Banány|ovo|89|1.1|23|0.3|1.5|150|||f
cit|Citróny|ovo|29|1.1|9|0.3|3|250|||p
spe|Špenát mrazený|mr|23|2.9|3.6|0.4|3|450|||p
zmz|Zeleninová zmes mrazená|mr|45|2.5|7|0.4|2.6|400|||p
ovm|Lesné ovocie mrazené|mr|50|1|11|0.3|5.5|400|||p
pdk|Drvené paradajky v konzerve|tr|32|1.6|5.5|0.3|2.2|400|||p
kuk|Kukurica v konzerve|tr|80|2.6|16|1.2|3.5|285|||p
kok|Kokosové mlieko|tr|197|2|2.8|20|4.5|400|||p
orv|Vlašské orechy|ore|654|15|14|65|14|100|O||p
arm|Arašidové maslo|ore|588|25|20|50|8|340|A||p
med|Med|tr|304|0.3|82|0|9|500||honey|p
soj|Sójová omáčka|tr|53|8|5|0.6|6|150|S G||p
hor|Horčica|tr|98|5|7|5|3|200|H||p
sez|Sezam|ore|573|18|23|50|8|100|Se||p
olo|Olivový olej|tr|884|0|0|100|10|500|||p
olr|Repkový olej|tr|884|0|0|100|2.2|1000|||p
kar|Karfiol|zel|25|1.9|5|0.3|2.5|600|||f
hra|Hrášok mrazený|mr|81|5.4|14|0.4|3|450|||p
whe|Srvátkový proteín|tr|390|78|7|6|24|1000|M|dairy|p
rpr|Rastlinný proteín|tr|380|75|5|7|25|500|||p
cot|Cottage cheese|mli|98|11|3.4|4.3|7|200|M|dairy|f
sky|Skyr|mli|63|11|4|0.2|5|450|M|dairy|f
tvn|Tvaroh nízkotučný|mli|72|12.5|4|0.5|4.4|250|M|dairy|f
bie|Vaječné bielky|mli|48|11|0.7|0.2|5|500|E|egg|f
mor|Morčacie prsia|mas|105|23.5|0|1.2|11|500||poultry|f
hov|Hovädzie zadné|mas|125|22|0|4|16|500||beef|f
bat|Batáty|zel|86|1.6|20|0.1|3|500|||p
qui|Quinoa|tr|368|14|64|6|8|500|||p
rch|Ryžové chlebíky|tr|387|8|81|3|10|100|||p
man|Mandle|ore|579|21|22|50|15|100|O||p
avo|Avokádo|ovo|160|2|8.5|14.7|5|200|||f
zfa|Zelená fazuľka mrazená|mr|31|1.8|7|0.2|3|450|||p
chi|Chia semienka|ore|486|17|42|31|9|200|||p
cce|Celozrnné cestoviny|tr|350|13|65|2.5|2.4|500|G||p
str|Strúhanka|tr|395|13|72|5|2.5|500|G||p
kne|Knedľa kysnutá|pec|230|7|46|1.5|4|500|G E M|egg|p
hrl|Hrach lúpaný|tr|348|23|60|1.2|2|500|||p
kru|Krupica|tr|350|10|72|1|1.6|500|G||p
cvk|Cvikla|zel|43|1.6|9.6|0.2|1.2|1000|||f
pet|Petržlen koreň|zel|55|3|10|0.6|3|500|||f
por|Pór|zel|31|1.5|7|0.3|2.5|300|||f
ccp|Cherry paradajky|zel|18|0.9|3.9|0.2|5|250|||f
bak|Baklažán|zel|25|1|6|0.2|3|300|||f
tek|Tekvica hokaido|zel|40|1.2|8.7|0.2|1.8|1200|||f
tep|Tekvica muškátová|zel|45|1|12|0.1|2|1000|||f
kch|Kaleráb|zel|27|1.7|6|0.1|2|300|||f
cka|Červená kapusta|zel|31|1.4|7.4|0.2|1.3|1000|||f
kel|Kel|zel|43|3.3|6|0.6|2|500|||f
ruz|Ružičkový kel|zel|43|3.4|9|0.3|5|500|||f
ccb|Červená cibuľa|zel|40|1.1|9.3|0.1|1.8|500|||f
jcb|Jarná cibuľka|zel|32|1.8|7.3|0.2|8|100|||f
red|Reďkovky|zel|16|0.7|3.4|0.1|6|150|||f
ruk|Rukola|zel|25|2.6|3.7|0.7|20|100|||f
rim|Rímsky šalát|zel|17|1.2|3.3|0.3|6|300|||f
cpa|Špenát čerstvý|zel|23|2.9|3.6|0.4|12|200|||f
cze|Stonkový zeler|zel|16|0.7|3|0.2|4|400|Z||f
sgl|Špargľa zelená|zel|20|2.2|3.9|0.1|16|250|||f
chp|Chilli papričky|zel|40|1.9|9|0.4|15|100|||f
zaz|Zázvor čerstvý|zel|80|1.8|18|0.8|6|100|||f
rpa|Paprika ramiro|zel|31|1|6|0.3|5|300|||f
fen|Fenikel|zel|31|1.2|7.3|0.2|5|300|||f
hli|Hliva ustricová|zel|33|3.3|6|0.4|10|200|||f
mzo|Mladé zemiaky|zel|70|1.7|15.5|0.1|1.6|1000|||f
kcs|Kukurica klas|zel|86|3.3|19|1.4|5|500|||f
olv|Olivy čierne|tr|115|0.8|6|10.7|10|150|||p
kpa|Pečená paprika v pohári|tr|35|1|6|0.5|6|300|||p
nuh|Sterilizované uhorky|tr|20|0.5|4|0.1|3|650|H||p
hru|Hrušky|ovo|57|0.4|15|0.1|2|1000|||f
pom|Pomaranče|ovo|47|0.9|12|0.1|1.8|1000|||f
mdr|Mandarínky|ovo|53|0.8|13|0.3|2|1000|||f
gre|Grapefruit|ovo|42|0.8|11|0.1|2.2|1000|||f
kiw|Kiwi|ovo|61|1.1|15|0.5|3.5|500|||f
hro|Hrozno|ovo|69|0.7|18|0.2|4|500|||f
jah|Jahody|ovo|32|0.7|7.7|0.3|6|500|||f
cuo|Čučoriedky|ovo|57|0.7|14|0.3|16|125|||f
mal|Maliny|ovo|52|1.2|12|0.7|20|125|||f
cer|Čerešne|ovo|63|1.1|16|0.2|6|500|||f
sli|Slivky|ovo|46|0.7|11|0.3|2.5|1000|||f
mar|Marhule|ovo|48|1.4|11|0.4|4|500|||f
bsk|Broskyne|ovo|39|0.9|9.5|0.3|3|1000|||f
mel|Melón cukrový|ovo|34|0.8|8|0.2|2|1500|||f
vod|Vodný melón|ovo|30|0.6|7.6|0.2|1|3000|||f
ana|Ananás|ovo|50|0.5|13|0.1|2.5|1200|||f
mng|Mango|ovo|60|0.8|15|0.4|5|400|||f
lim|Limetky|ovo|30|0.7|10.5|0.2|6|250|||f
gra|Granátové jablko|ovo|83|1.7|19|1.2|6|350|||f
dat|Datle sušené|ovo|282|2.5|75|0.4|8|200|||p
hrz|Hrozienka|ovo|299|3.1|79|0.5|6|200|||p
sma|Sušené marhule|ovo|241|3.4|63|0.5|12|200|||p
dzu|Pomarančový džús|ovo|45|0.7|10|0.2|2|1000|||p
kpk|Kuracie krídla|mas|203|18|0|14|4|1000||poultry|f
kcl|Celé kura|mas|215|18.6|0|15|3.5|1500||poultry|f
kpe|Kuracia pečeň|mas|119|17|0.7|4.8|4|500||poultry|f
mms|Morčacie mleté mäso|mas|150|19|0|8|9|500||poultry|f
kac|Kačacie prsia|mas|201|19|0|13|22|400||poultry|f
bpl|Bravčové pliecko|mas|200|17|0|15|6|1000||pork|f
bbo|Bravčový bôčik|mas|420|11|0|42|6.5|500||pork|f
bkt|Bravčová panenka|mas|120|21|0|3.5|11|500||pork|f
bmm|Mleté bravčové mäso|mas|263|17|0|21|6|500||pork|f
bre|Bravčové rebierka|mas|280|16|0|24|6|1000||pork|f
mzz|Mleté mäso zmiešané|mas|230|18|0|17|7|500||pork|f
hsv|Hovädzia sviečkovica|mas|140|21|0|6|38|400||beef|f
hpl|Hovädzie pliecko|mas|160|20|0|9|12|1000||beef|f
tel|Teľacie mäso|mas|110|20|0|3|18|500||beef|f
jhn|Jahňacie mäso|mas|230|17|0|18|18|500||meat|f
kra|Králik|mas|136|21|0|5.5|12|1000||meat|f
div|Diviak|mas|122|22|0|3.3|16|500||meat|f
slm|Saláma|mas|450|20|1.5|40|14|100||pork|f
sdu|Šunka bravčová dusená|mas|120|19|1|4.5|11|100||pork|f
prk|Párky|mas|270|12|2|24|7|300||pork|f
pst|Pstruh|mas|141|20|0|6.6|14|300|F|fish|f
kpr|Kapor|mas|127|18|0|5.6|6|1000|F|fish|f
mkr|Makrela údená|mas|300|19|0|25|10|200|F|fish|f
sle|Sleď|mas|158|18|0|9|10|300|F|fish|f
sar|Sardinky v oleji|tr|208|25|0|11.5|10|125|F|fish|p
pan|Pangasius filé mrazené|mr|90|15|0|3|7|800|F|fish|p
mpm|Morské plody mrazené|mr|80|15|2|1.5|14|400|K|sea|p
kal|Kalamáre mrazené|mr|92|15.6|3|1.4|12|400||sea|p
pmi|Plnotučné mlieko 3,5 %|mli|64|3.3|4.7|3.5|1.1|1000|M|dairy|f
kef|Kefír|mli|50|3.3|4|2.5|2|500|M|dairy|f
cms|Cmar|mli|38|3.3|4.5|0.6|1.5|500|M|dairy|f
sml|Smotana na šľahanie 33 %|mli|315|2|3|33|7|250|M|dairy|f
smv|Smotana na varenie 12 %|mli|130|3|4|12|4|200|M|dairy|f
msc|Mascarpone|mli|430|5|3|44|16|250|M|dairy|f
rik|Ricotta|mli|150|9|3.5|11|10|250|M|dairy|f
fet|Feta|mli|265|14|4|21|12|200|M|dairy|f
pmz|Parmezán|mli|392|36|0|26|25|100|M|dairy|p
gou|Gouda|mli|356|25|2|27|9|250|M|dairy|p
cdr|Čedar|mli|403|25|1.3|33|12|200|M|dairy|p
ost|Oštiepok údený|mli|320|25|1|24|16|200|M|dairy|p
tav|Tavený syr|mli|250|11|6|20|9|140|M|dairy|p
hal|Halloumi|mli|320|21|2|25|16|200|M|dairy|f
ppd|Proteínový puding|mli|75|10|6|1.2|8|200|M|dairy|f
ovn|Ovsený nápoj|mli|45|0.7|7|1.5|2|1000|G||f
mnp|Mandľový nápoj|mli|24|0.5|3|1.1|2.5|1000|O||f
sjn|Sójový nápoj|mli|39|3.3|2.5|1.8|2|1000|S||f
tmp|Tempeh|mli|190|19|9|11|16|200|S||f
tou|Tofu údené|mli|150|16|2|9|10|180|S||f
sei|Seitan|mli|120|25|4|2|20|200|G||f
hum|Hummus|mli|170|8|14|10|10|200|Se||f
rma|Rastlinné maslo (margarín)|mli|540|0.2|0.5|60|5|250|||p
roz|Rožky|pec|290|9|56|3|4|300|G||f
bag|Bageta|pec|270|9|54|1.5|4.5|250|G||f
ccl|Celozrnný chlieb|pec|240|9|41|3.5|4|500|G||f
tst|Toastový chlieb|pec|265|8|49|3.5|3|500|G||f
zch|Žitný chlieb|pec|220|6|45|1.5|3.5|500|G||f
pit|Pita chlieb|pec|275|9|55|1.2|6|300|G||f
cro|Croissant|pec|406|8|46|21|10|200|G M E|dairy|f
lst|Lístkové cesto|pec|400|6|36|25|6|275|G||f
ctr|Celozrnné tortilly|pec|300|9|48|7|8|370|G||p
bas|Ryža basmati|tr|355|8|78|0.6|3.5|1000|||p
hry|Hnedá ryža|tr|360|7.5|76|2.7|3.5|1000|||p
arb|Ryža arborio|tr|350|7|79|0.6|4|1000|||p
bul|Bulgur|tr|342|12|76|1.3|3|500|G||p
jkr|Jačmenné krúpy|tr|352|10|78|1.2|2|500|G||p
pro|Pšeno|tr|378|11|73|4.2|3|500|||p
otr|Ovsené otruby|tr|246|17|66|7|4|400|G||p
mus|Müsli|tr|370|9|65|7|5|500|G O||p
kul|Kukuričné lupienky|tr|378|7|84|0.9|5|375|||p
spg|Špagety|tr|356|12|72|1.5|2|500|G||p
rre|Ryžové rezance|tr|360|6|80|0.6|6|250|||p
vrz|Vaječné rezance|tr|370|14|70|3|4|250|G E|egg|p
gno|Gnocchi|tr|160|4|33|0.5|4|500|G||f
lzn|Lasagne plátky|tr|355|12|71|1.5|4|500|G||p
pol|Polenta|tr|360|8|78|1.5|2.5|500|||p
cmu|Celozrnná múka|tr|340|13|61|2.5|1.5|1000|G||p
hrm|Hrubá múka|tr|350|11|72|1.2|1|1000|G||p
skr|Zemiakový škrob|tr|350|0.1|86|0.1|4|500|||p
cuc|Cukor kryštálový|tr|400|0|100|0|1.1|1000|||p
ptc|Práškový cukor|tr|400|0|100|0|2|500|||p
kak|Kakao|tr|380|20|12|21|16|150|||p
cok|Horká čokoláda 70 %|tr|580|8|33|43|16|100|M||p
drd|Droždie sušené|tr|325|40|41|7.6|40|7|||p
pdp|Prášok do pečiva|tr|53|0|28|0|25|12|||p
jav|Javorový sirup|tr|260|0|67|0.1|25|250|||p
dzm|Džem jahodový|tr|250|0.4|60|0.1|5|340|||p
lkr|Lieskovoorieškový krém|tr|540|6|57|31|9|400|M O S|dairy|p
kcp|Kečup|tr|100|1.5|23|0.2|4|500|||p
maj|Majonéza|tr|680|1|1.5|75|6|250|E H|egg|p
pre|Paradajkový pretlak|tr|80|4|14|0.5|6|140|||p
pas|Pasírované paradajky|tr|30|1.4|5|0.2|2.5|500|||p
pes|Bazalkové pesto|tr|450|5|5|45|25|190|M O|dairy|p
ocj|Jablkový ocot|tr|21|0|0.9|0|3|500|||p
bal|Balzamikový ocot|tr|88|0.5|17|0|10|250|||p
oko|Kokosový olej|tr|862|0|0|100|14|500|||p
osl|Slnečnicový olej|tr|884|0|0|100|2|1000|||p
mst|Bravčová masť|tr|900|0|0|100|4|250||pork|p
chs|Chilli omáčka|tr|95|2|19|1|10|200|||p
zso|Zelená šošovica|tr|352|25|60|1|3|500|||p
bfa|Biela fazuľa v konzerve|tr|90|6|13|0.5|3.5|240|||p
sfa|Fazuľa suchá|tr|333|23|60|1|3.5|500|||p
scc|Cícer suchý|tr|364|19|61|6|3.5|500|||p
sjk|Sójové kúsky|tr|340|50|30|1|8|150|S||p
pop|Kukurica na popcorn|tr|375|11|74|4.5|3|500|||p
hrk|Hrášok v konzerve|tr|68|4.5|10|0.4|3|240|||p
skn|Šampiňóny v konzerve|tr|22|2|2|0.3|5|200|||p
les|Lieskové orechy|ore|628|15|17|61|16|100|O||p
kes|Kešu orechy|ore|553|18|30|44|16|100|O||p
pis|Pistácie|ore|560|20|28|45|25|100|O||p
ara|Arašidy pražené|ore|585|24|21|50|6|200|A||p
sln|Slnečnicové semienka|ore|584|21|20|51|5|200|||p
tks|Tekvicové semienka|ore|559|30|11|49|12|200|||p
lan|Ľanové semienka|ore|534|18|29|42|5|250|||p
kan|Konopné semienka lúpané|ore|553|32|9|49|20|200|||p
mak|Mak mletý|ore|525|18|28|42|8|200|||p
mnm|Mandľové maslo|ore|614|21|19|56|25|200|O||p
tah|Tahini|ore|595|17|21|54|14|250|Se||p
kst|Kokosová strúhanka|ore|660|6.9|24|64|8|100|||p
sol|Soľ|kor|0|0|0|0|0.8|1000|||p
cko|Čierne korenie mleté|kor|251|10|64|3.3|30|50|||p
psl|Paprika sladká mletá|kor|282|14|54|13|20|100|||p
pud|Paprika údená mletá|kor|282|14|54|13|35|50|||p
chm|Chilli mleté|kor|282|13|50|14|40|30|||p
ras|Rasca celá|kor|333|20|50|15|20|50|||p
kmi|Rímska rasca (kmín)|kor|375|18|44|22|35|30|||p
mjr|Majoránka|kor|271|13|60|7|60|10|||p
org|Oregano|kor|265|9|69|4.3|60|10|||p
bzs|Bazalka sušená|kor|233|23|48|4|60|10|||p
tym|Tymian|kor|276|9|64|7.4|60|10|||p
rzm|Rozmarín|kor|331|5|64|15|60|10|||p
tak|Talianske bylinky|kor|260|10|60|6|50|20|||p
kri|Kari korenie|kor|325|14|56|14|30|30|H||p
kur|Kurkuma|kor|312|10|67|3.3|30|30|||p
sko|Škorica mletá|kor|247|4|81|1.2|30|30|||p
muo|Muškátový oriešok|kor|525|6|49|36|80|20|||p
bob|Bobkový list|kor|313|7.6|75|8.4|60|5|||p
nko|Nové korenie|kor|263|6|72|8.7|50|20|||p
kli|Klinčeky|kor|274|6|66|13|80|10|||p
zzm|Zázvor mletý|kor|335|9|72|4.2|40|20|||p
cpr|Cesnak sušený mletý|kor|331|17|73|0.7|30|50|||p
krd|Koriander mletý|kor|298|12|55|18|30|30|||p
gyr|Gyros korenie|kor|300|10|55|8|30|30|||p
grl|Grilovacie korenie|kor|280|8|50|6|25|50|||p
vkr|Bujón zeleninový|kor|250|10|25|12|30|60|Z||p
vcu|Vanilkový cukor|kor|400|0|100|0|15|20|||p
ptv|Petržlenová vňať|kor|36|3|6|0.8|30|30|||f
paz|Pažítka|kor|30|3.3|4.4|0.7|30|30|||f
kop|Kôpor|kor|43|3.5|7|1.1|30|30|||f
bzc|Bazalka čerstvá|kor|23|3.2|2.7|0.6|40|30|||f
mta|Mäta čerstvá|kor|70|3.8|15|0.9|40|30|||f
kvn|Koriandrová vňať|kor|23|2.1|3.7|0.5|40|30|||f
hrn|Hranolky mrazené|mr|150|2.3|24|5|2.5|1000|||p
mbr|Brokolica mrazená|mr|28|2.8|4|0.4|3.5|450|||p
mku|Kukurica mrazená|mr|90|3|19|1.2|3.5|400|||p
eda|Edamame mrazené|mr|121|12|9|5|8|400|S||p
zmr|Zmrzlina vanilková|mr|200|3.5|24|10|5|500|M E|dairy|p
gch|Gochujang (kórejská chilli pasta)|tr|230|5|46|3|9|500|S G||p
gcg|Gochugaru (kórejské chilli vločky)|kor|282|12|56|9|18|100|||p
kmc|Kimchi (kvasená kapusta)|zel|23|1.5|4|0.5|7|500|||f
sze|Sezamový olej|tr|884|0|0|100|14|250|Se||p
ttk|Ryžové koláčiky (tteok)|tr|230|4|50|0.5|8|500|||f
sre|Sklenené rezance zo sladkých zemiakov|tr|350|0.2|86|0.1|8|200|||p
nor|Riasy nori|tr|35|5.8|5|0.3|100|25|||p`;

/* recipes: id, name, meal (b breakfast, m main, s snack), cuisine, minutes, spicy, "ingredient:grams per portion", "step|step" */
const RAW_REC=[
["b1","Ovsená kaša s banánom a orechmi","b","intl",10,0,"ovs:60 mli:200 ban:100 orv:10","Vločky povarte v mlieku 4–5 minút.|Navrch dajte nakrájaný banán a nasekané orechy."],
["b2","Ovsená kaša s lesným ovocím a arašidovým maslom","b","intl",10,0,"ovs:60 mli:200 ovm:80 arm:15","Vločky povarte v mlieku, na konci primiešajte ovocie.|Podávajte s lyžicou arašidového masla."],
["b3","Tvarohová nátierka so zeleninou","b","sk",10,0,"chl:100 tva:100 pap:60 uho:60","Tvaroh vymiešajte so soľou, korením a pažítkou.|Natrite na chlieb a podávajte s nakrájanou zeleninou."],
["b4","Praženica s chlebom a paradajkou","b","sk",10,0,"vaj:165 mas:5 chl:70 par:100","Vajcia rozšľahajte so soľou.|Na masle ich za stáleho miešania zrazte do mäkka.|Podávajte s chlebom a paradajkou."],
["b5","Grécky jogurt s ovocím, medom a orechmi","b","med",5,0,"grj:200 ovm:80 med:10 orv:15","Ovocie nechajte povoliť alebo krátko prehrejte.|Jogurt prelejte medom, pridajte ovocie a orechy."],
["b6","Bryndzová nátierka s chlebom","b","sk",10,0,"bry:50 tva:50 cib:10 chl:90 uho:60","Bryndzu vymiešajte s tvarohom, jemne nakrájanou cibuľou a sladkou paprikou.|Podávajte s chlebom a uhorkou."],
["b7","Špenátová omeleta so syrom","b","intl",15,0,"vaj:165 spe:80 eid:20 chl:50 olr:5","Špenát rozmrazte a odparte na oleji.|Zalejte rozšľahanými vajcami, posypte syrom a pečte pod pokrievkou 3 minúty."],
["b8","Tvarohové lievance s ovocím","b","sk",20,0,"tva:100 vaj:55 muk:40 mli:50 olr:5 ovm:50","Tvaroh, vajce, múku a mlieko vymiešajte na husté cesto.|Na panvici s kvapkou oleja pečte malé lievance.|Podávajte s ohriatym ovocím."],
["b9","Jablková ovsená kaša so škoricou","b","intl",10,0,"ovs:70 jab:150 arm:15","Vločky varte vo vode s nastrúhaným jablkom a škoricou 5 minút.|Navrch dajte arašidové maslo."],
["b10","Tofu praženica so zeleninou","b","intl",15,0,"tof:150 pap:60 cib:30 chl:70 olr:5","Na oleji speňte cibuľu a papriku.|Pridajte rozdrobené tofu, osoľte, okoreňte kurkumou a opekajte 5 minút.|Podávajte s chlebom."],
["b11","Chlieb so šunkou, syrom a zeleninou","b","sk",5,0,"chl:100 sun:50 eid:25 par:80","Chlieb obložte šunkou a syrom.|Podávajte s nakrájanou paradajkou."],
["s1","Jablko a vlašské orechy","s","intl",2,0,"jab:150 orv:20","Jablko nakrájajte a podávajte s orechmi."],
["s2","Grécky jogurt s medom a orechmi","s","med",2,0,"grj:150 med:10 orv:10","Jogurt prelejte medom a posypte orechmi."],
["s3","Banán s arašidovým maslom","s","intl",2,0,"ban:120 arm:15","Banán nakrájajte a natrite arašidovým maslom."],
["s4","Tvaroh s ovocím","s","sk",5,0,"tva:125 ovm:80","Tvaroh vymiešajte s ohriatym ovocím."],
["s5","Hummus so zeleninovými tyčinkami","s","med",10,0,"cic:80 olo:5 cit:10 sez:5 mrk:80 uho:80","Cícer rozmixujte s olejom, citrónom, sezamom a soľou.|Podávajte s mrkvou a uhorkou."],
["s6","Vajcia natvrdo so zeleninou","s","intl",12,0,"vaj:110 pap:80","Vajcia varte 9 minút, schlaďte a olúpte.|Podávajte s paprikou."],
["m1","Kuracie prsia s ryžou a brokolicou","m","intl",30,0,"kup:150 ryz:75 bro:150 olr:7","Ryžu uvarte.|Mäso nakrájajte, osoľte a opečte na oleji dozlatista.|Brokolicu varte v pare 5 minút a podávajte spolu."],
["m2","Kurací paprikáš s cestovinami","m","sk",40,0,"kus:150 cib:60 pap:50 sme:40 ces:70 olr:7","Na oleji speňte cibuľu, pridajte sladkú papriku a nakrájané mäso.|Podlejte vodou, pridajte papriku a duste 25 minút.|Zjemnite kyslou smotanou a podávajte s cestovinami."],
["m3","Bryndzové halušky so slaninou","m","sk",45,0,"zem:200 muk:80 bry:60 sla:25","Zemiaky nastrúhajte, osoľte a vymiešajte s múkou na cesto.|Halušky hádžte do vriacej vody a varte, kým nevyplávajú.|Zmiešajte s bryndzou a posypte opečenou slaninou."],
["m4","Šošovicový prívarok s vajcom","m","sk",35,0,"sos:70 cib:40 mrk:50 muk:10 olr:7 vaj:55 chl:50","Šošovicu s mrkvou uvarte do mäkka.|Z oleja, cibule a múky urobte zápražku a zahustite.|Dochuťte octom a podávajte s vajcom a chlebom."],
["m5","Hubové rizoto","m","it",35,0,"ryz:80 sam:150 cib:40 mas:10 eid:20","Na masle speňte cibuľu a šampiňóny.|Pridajte ryžu a postupne podlievajte vývarom 18 minút.|Na záver primiešajte strúhaný syr."],
["m6","Cestoviny bolognese","m","it",40,0,"ces:80 hmt:110 pdk:150 cib:40 mrk:40 olo:7 eid:15","Na oleji opečte cibuľu, mrkvu a mleté mäso.|Pridajte paradajky a omáčku duste 20 minút.|Podávajte s cestovinami a syrom."],
["m7","Losos so zemiakmi a šalátom","m","med",30,0,"los:130 zem:250 olo:7 cit:10 sal:80","Zemiaky uvarte v šupke.|Losos osoľte a pečte pri 200 °C 12–15 minút.|Podávajte so šalátom s olejom a citrónom."],
["m8","Treska so zemiakovou kašou","m","sk",30,0,"tre:170 zem:250 mli:50 mas:10 mrk:100","Zemiaky uvarte a s mliekom a maslom rozšľahajte na kašu.|Rybu osoľte a opečte alebo upečte.|Podávajte s dusenou mrkvou."],
["m9","Cícerové kari so špenátom","m","asia",30,0,"cic:150 kok:80 pdk:100 cib:40 spe:80 ryz:60","Cibuľu speňte s kari korením.|Pridajte cícer, paradajky, kokosové mlieko a špenát a duste 15 minút.|Podávajte s ryžou."],
["m10","Chilli con carne","m","mex",45,1,"hmt:100 faz:120 pdk:150 cib:40 pap:50 kuk:50 ryz:60","Mäso opečte s cibuľou, paprikou a chilli.|Pridajte paradajky, fazuľu a kukuricu a duste 25 minút.|Podávajte s ryžou."],
["m11","Fazuľové chilli bez mäsa","m","mex",35,1,"faz:150 kuk:60 pdk:150 pap:60 cib:40 olr:7 ryz:70","Na oleji speňte cibuľu, papriku a chilli.|Pridajte fazuľu, kukuricu a paradajky a duste 20 minút.|Podávajte s ryžou."],
["m12","Bravčové karé s horčicou a zemiakmi","m","sk",40,0,"brk:150 hor:15 olr:7 zem:250 kap:120","Plátky karé natrite horčicou a opečte z oboch strán.|Podlejte vodou a duste 15 minút.|Podávajte so zemiakmi a kapustovým šalátom."],
["m13","Kapustnica s klobásou","m","sk",60,0,"kys:200 klo:60 zem:100 cib:30 sme:20 chl:60","Speňte cibuľu, pridajte kapustu a zalejte vodou.|Pridajte zemiaky a klobásu a varte 40 minút.|Podávajte so smotanou a chlebom."],
["m14","Kuracie stehná s pohánkou a zeleninou","m","sk",35,0,"kus:150 poh:70 zmz:150 olr:5","Pohánku uvarte.|Stehná opečte a duste so zeleninou 20 minút.|Podávajte spolu."],
["m15","Tofu so zeleninou na woku","m","asia",25,0,"tof:150 zmz:150 olr:7 soj:15 sez:5 ryz:70","Ryžu uvarte.|Tofu nakrájajte a opečte dochrumkava.|Pridajte zeleninu a sójovú omáčku a posypte sezamom."],
["m16","Cestoviny s krevetami a cuketou","m","med",20,0,"ces:80 kre:120 cuk:120 csn:8 olo:10 cit:10","Cestoviny uvarte.|Na oleji opečte cesnak, cuketu a krevety 4 minúty.|Zmiešajte s cestovinami a pokvapkajte citrónom."],
["m17","Tuniakový šalát s kuskusom","m","med",15,0,"tun:100 kss:70 par:100 uho:80 kuk:40 olo:7","Kuskus zalejte vriacou osolenou vodou a nechajte 5 minút.|Primiešajte zeleninu, tuniaka a olej."],
["m18","Lečo s vajcom","m","sk",30,0,"pap:200 par:150 cib:50 olr:7 vaj:110 chl:60","Na oleji speňte cibuľu, pridajte papriku a duste 10 minút.|Pridajte paradajky a vajcia a miešajte, kým sa nezrazia.|Podávajte s chlebom."],
["m19","Šošovicový dal s ryžou","m","asia",30,0,"sos:80 kok:50 pdk:100 cib:40 csn:5 spe:50 ryz:50","Cibuľu a cesnak speňte s kari korením.|Pridajte šošovicu, paradajky a vodu a varte 15 minút.|Vmiešajte kokosové mlieko a špenát, podávajte s ryžou."],
["m20","Kuracie tortilly","m","mex",25,0,"kup:120 tor:120 pap:60 kuk:40 sme:30 sal:40 eid:20","Mäso nakrájajte na pásiky a opečte s paprikou a korením.|Tortilly zohrejte a naplňte mäsom, kukuricou, šalátom, smotanou a syrom."],
["m21","Fazuľové tortilly so syrom","m","mex",20,0,"faz:120 tor:120 pap:60 kuk:40 sme:30 eid:25 sal:40","Fazuľu prehrejte s paprikou a korením a roztlačte.|Naplňte tortilly, pridajte syr a zapečte na panvici."],
["m22","Špenátové cestoviny s mozzarellou","m","it",20,0,"ces:90 spe:150 csn:5 olo:7 moz:60","Cestoviny uvarte.|Na oleji podusťte cesnak a špenát.|Zmiešajte s cestovinami a natrhanou mozzarellou."],
["m23","Cuketové placky s jogurtovým dipom","m","sk",30,0,"cuk:200 vaj:55 muk:40 eid:20 olr:10 jog:100","Cuketu nastrúhajte, osoľte a vytlačte šťavu.|Zmiešajte s vajcom, múkou a syrom a opečte malé placky.|Podávajte s jogurtom s cesnakom."],
["m24","Pečené kuracie prsia s kuskusom","m","med",35,0,"kup:150 cuk:100 pap:80 olo:10 kss:70","Mäso a zeleninu pokvapkajte olejom, okoreňte a pečte 25 minút pri 200 °C.|Kuskus zalejte vriacou vodou.|Podávajte spolu."],
["m25","Losos teriyaki s ryžou a brokolicou","m","asia",25,0,"los:120 soj:15 med:5 sez:3 ryz:70 bro:150","Sójovú omáčku zmiešajte s medom.|Losos opečte a na konci potrite omáčkou.|Podávajte s ryžou a brokolicou, posypte sezamom."],
["m26","Pečené zemiaky s tvarohom","m","sk",45,0,"zem:350 olr:7 tva:150 cib:20 uho:80","Zemiaky prekrojte, pokvapkajte olejom a pečte 35 minút.|Tvaroh vymiešajte s cibuľkou a soľou.|Podávajte s uhorkou."],
["m27","Kuracia polievka s rezancami","m","sk",60,0,"kus:100 mrk:80 zlr:50 cib:20 ces:50","Mäso, mrkvu, zeler a cibuľu varte 45 minút.|Mäso nakrájajte a vráťte do polievky.|Podávajte s uvarenými rezancami."],
["m28","Pohánkové rizoto so šampiňónmi","m","sk",30,0,"poh:80 sam:150 cib:40 mrk:50 olr:7","Na oleji speňte cibuľu, mrkvu a šampiňóny.|Pridajte pohánku, zalejte vodou a duste 15 minút."],
["m29","Fašírky so zemiakovou kašou","m","sk",45,0,"hmt:130 vaj:15 chl:20 cib:20 zem:250 mli:50 mas:7 uho:80","Mäso zmiešajte s vajcom, namočeným chlebom a cibuľou.|Vytvarujte fašírky a pečte 20 minút pri 200 °C.|Podávajte so zemiakovou kašou a uhorkou."],
["m30","Treska v paradajkovej omáčke s kuskusom","m","med",30,0,"tre:170 pdk:150 cib:30 olo:7 kss:70","Na oleji speňte cibuľu, pridajte paradajky a varte 10 minút.|Vložte rybu a duste 8 minút.|Podávajte s kuskusom."],
["m31","Kuracie kari s kokosovým mliekom","m","asia",30,1,"kup:140 kok:80 zmz:120 ryz:70","Mäso opečte s kari korením.|Pridajte zeleninu a kokosové mlieko a duste 15 minút.|Podávajte s ryžou."],
["m32","Bravčové na zelenine s ryžou","m","asia",25,0,"brk:130 zmz:150 soj:15 olr:7 ryz:70","Mäso nakrájajte na pásiky a prudko opečte.|Pridajte zeleninu a sójovú omáčku a opekajte 5 minút.|Podávajte s ryžou."],
["m33","Cestoviny s tuniakom a paradajkami","m","it",20,0,"ces:90 tun:80 pdk:150 csn:5 olo:7","Cestoviny uvarte.|Na oleji speňte cesnak, pridajte paradajky a tuniaka a varte 8 minút.|Zmiešajte s cestovinami."],
["m34","Cícerový šalát s mozzarellou","m","med",15,0,"cic:120 par:120 uho:100 pap:60 moz:50 olo:10 chl:50","Zeleninu nakrájajte.|Zmiešajte s cícerom, mozzarellou, olejom a soľou.|Podávajte s chlebom."],
["m35","Cestoviny s cícerom a špenátom","m","it",20,0,"ces:90 cic:100 pdk:150 spe:80 csn:5 olo:10","Cestoviny uvarte.|Na oleji speňte cesnak, pridajte paradajky, cícer a špenát a varte 8 minút.|Zmiešajte s cestovinami."],
["m36","Zemiakový guláš bez mäsa","m","sk",40,0,"zem:300 cib:60 pap:60 pdk:80 olr:10 chl:50","Na oleji speňte cibuľu so sladkou paprikou a rascou.|Pridajte zemiaky, papriku, paradajky a vodu a varte 25 minút.|Podávajte s chlebom."]
];

RAW_REC.push(
["b12","Palacinky s tvarohom","b","sk",25,0,"muk:50 mli:100 vaj:55 tva:80 olr:5","Múku, mlieko a vajce vyšľahajte na riedke cesto.|Na rozpálenej panvici s kvapkou oleja pečte tenké palacinky.|Naplňte vymiešaným tvarohom a zrolujte."],
["b13","Ovsené lievance s banánom","b","intl",20,0,"ovs:50 ban:100 vaj:55 mli:50 olr:5","Banán roztlačte a zmiešajte s vločkami, vajcom a mliekom.|Nechajte 5 minút napučať.|Na panvici pečte malé lievance."],
["b14","Chlieb s arašidovým maslom a banánom","b","intl",5,0,"chl:80 arm:20 ban:100","Chlieb natrite arašidovým maslom.|Obložte plátkami banánu."],
["b15","Jogurt s vločkami a jablkom","b","intl",5,0,"jog:200 ovs:40 jab:100 med:10","Jablko nastrúhajte.|Zmiešajte s jogurtom a vločkami, pokvapkajte medom."],
["s7","Jogurt s banánom","s","intl",2,0,"jog:150 ban:100","Banán nakrájajte do jogurtu."],
["s8","Ovocné smoothie","s","intl",5,0,"ovm:100 ban:80 mli:150","Všetko rozmixujte dohladka."],
["m37","Segedínsky guláš so zemiakmi","m","sk",60,0,"brk:130 kys:150 cib:40 sme:40 muk:10 olr:7 zem:200","Na oleji speňte cibuľu, pridajte papriku a nakrájané mäso.|Podlejte vodou a duste 30 minút.|Pridajte kapustu a duste ďalších 15 minút.|Zahustite smotanou s múkou a podávajte so zemiakmi."],
["m38","Plnená paprika v paradajkovej omáčke","m","sk",60,0,"hmt:110 ryz:30 pap:150 pdk:200 cib:20 zem:200","Mäso zmiešajte s ryžou, cibuľou a korením.|Naplňte papriky a vložte do paradajkovej omáčky.|Duste pod pokrievkou 40 minút a podávajte so zemiakmi."],
["m39","Francúzske zemiaky","m","sk",50,0,"zem:300 vaj:110 klo:50 sme:60 cib:30","Zemiaky a vajcia uvarte a nakrájajte na kolieska.|Vrstvite do zapekacej misy s klobásou a cibuľou.|Zalejte smotanou a pečte 25 minút pri 190 °C."],
["m40","Fazuľová polievka s klobásou","m","sk",40,0,"faz:120 klo:50 zem:100 mrk:50 cib:30 chl:60","Speňte cibuľu, pridajte mrkvu, zemiaky a vodu.|Varte 15 minút, pridajte fazuľu a klobásu.|Varte ďalších 10 minút a podávajte s chlebom."],
["m41","Šošovicová polievka","m","sk",35,0,"sos:60 mrk:60 zem:100 cib:30 olr:7 chl:60","Na oleji speňte cibuľu a mrkvu.|Pridajte šošovicu, zemiaky a vodu a varte 20 minút.|Dochuťte octom a podávajte s chlebom."],
["m42","Krémová brokolicová polievka","m","sk",30,0,"bro:250 zem:100 cib:30 sme:30 chl:60","Cibuľu speňte, pridajte brokolicu, zemiaky a vodu.|Varte 15 minút a rozmixujte.|Zjemnite smotanou a podávajte s chlebom."],
["m43","Kuracie rizoto so zeleninou","m","sk",35,0,"kup:120 ryz:80 zmz:120 cib:30 olr:7 eid:15","Na oleji opečte cibuľu a nakrájané mäso.|Pridajte ryžu a zeleninu, zalejte vodou a duste 18 minút.|Posypte strúhaným syrom."],
["m44","Zapekané cestoviny s brokolicou","m","sk",40,0,"ces:80 bro:150 eid:40 mli:80 vaj:30","Cestoviny a brokolicu krátko uvarte.|Vložte do misy, zalejte mliekom s vajcom a posypte syrom.|Zapečte 20 minút pri 190 °C."],
["m45","Pečený karfiol so zemiakmi a jogurtom","m","sk",40,0,"kar:250 zem:200 olr:10 jog:80","Karfiol a zemiaky nakrájajte, pokvapkajte olejom a okoreňte.|Pečte 30 minút pri 200 °C.|Podávajte s jogurtom s cesnakom."],
["m46","Pečené kuracie stehná so zeleninou","m","sk",55,0,"kus:160 zem:250 mrk:100 olr:5","Stehná osoľte a okoreňte paprikou.|Zemiaky a mrkvu nakrájajte a dajte pod mäso.|Pečte 45 minút pri 200 °C."],
["m47","Kuracie na smotane s ryžou","m","sk",35,0,"kup:140 sme:50 cib:30 muk:5 ryz:70","Mäso nakrájajte a opečte s cibuľou.|Podlejte vodou a duste 15 minút.|Zahustite smotanou s múkou a podávajte s ryžou."],
["m48","Granadír","m","sk",35,0,"ces:70 zem:150 cib:50 olr:10 uho:80","Zemiaky uvarte a nakrájajte na kocky, cestoviny uvarte.|Na oleji speňte cibuľu so sladkou paprikou.|Všetko zmiešajte a podávajte s kyslou uhorkou."],
["m49","Zeleninová polievka s cestovinou","m","sk",35,0,"zmz:150 zem:80 mrk:60 zlr:30 ces:30 chl:50","Zeleninu a zemiaky varte vo vode 15 minút.|Pridajte cestovinu a varte ďalších 8 minút.|Podávajte s chlebom."],
["m50","Losos so špenátom a cestovinami","m","it",25,0,"los:110 spe:100 sme:30 ces:70 csn:5","Cestoviny uvarte.|Losos nakrájajte a opečte s cesnakom.|Pridajte špenát a smotanu, zmiešajte s cestovinami."],
["m51","Treska so zeleninou a ryžou","m","intl",25,0,"tre:170 zmz:150 ryz:70 cit:10 olo:7","Ryžu uvarte.|Rybu a zeleninu duste v pare alebo pod pokrievkou 10 minút.|Pokvapkajte olejom a citrónom."],
["m52","Mäsové guľky v paradajkovej omáčke","m","it",40,0,"hmt:110 vaj:15 pdk:150 ces:70 cib:20","Mäso zmiešajte s vajcom a cibuľou a vytvarujte guľky.|Opečte ich a vložte do paradajkovej omáčky na 15 minút.|Podávajte s cestovinami."],
["m53","Kuracia čína s ryžou","m","asia",25,0,"kup:130 zmz:150 soj:15 olr:7 ryz:70","Mäso nakrájajte na pásiky a prudko opečte.|Pridajte zeleninu a sójovú omáčku a opekajte 5 minút.|Podávajte s ryžou."],
["m54","Cícerové placky s jogurtom a šalátom","m","med",30,0,"cic:150 vaj:30 muk:20 olr:10 jog:80 sal:60","Cícer roztlačte s vajcom, múkou a korením.|Vytvarujte placky a opečte z oboch strán.|Podávajte s jogurtom a šalátom."],
["m55","Tofu kari so zeleninou","m","asia",30,0,"tof:150 kok:70 zmz:120 ryz:70","Tofu nakrájajte a opečte s kari korením.|Pridajte zeleninu a kokosové mlieko a duste 10 minút.|Podávajte s ryžou."],
["m56","Cestovinový šalát s tuniakom","m","intl",20,0,"ces:80 tun:80 kuk:50 uho:80 jog:50","Cestoviny uvarte a vychlaďte.|Zmiešajte s tuniakom, kukuricou, uhorkou a jogurtom."],
["m57","Ryža s fazuľou a zeleninou","m","mex",25,0,"ryz:70 faz:120 pap:80 kuk:40 cib:30 olr:7","Ryžu uvarte.|Na oleji speňte cibuľu a papriku, pridajte fazuľu a kukuricu.|Zmiešajte s ryžou a okoreňte rascou a čili."],
["m58","Kuracie prsia s hráškovým pyré","m","sk",35,0,"kup:140 hra:120 zem:200 mas:7","Zemiaky a hrášok uvarte a roztlačte s maslom.|Mäso osoľte a opečte dozlatista.|Podávajte spolu."],
["m59","Rizoto s hráškom a syrom","m","it",30,0,"ryz:80 hra:100 cib:30 mas:10 eid:25","Na masle speňte cibuľu a pridajte ryžu.|Postupne podlievajte vodou 18 minút, na konci pridajte hrášok.|Primiešajte strúhaný syr."],
["m60","Dusená kapusta s bravčovým a zemiakmi","m","sk",50,0,"brk:120 kap:200 cib:40 olr:7 zem:200","Mäso nakrájajte a opečte s cibuľou.|Pridajte nakrájanú kapustu a rascu a duste 30 minút.|Podávajte so zemiakmi."]
);
const EMO={ovs:"🥣",mli:"🥛",jog:"🥛",grj:"🥛",tva:"🧀",vaj:"🥚",eid:"🧀",moz:"🧀",bry:"🧀",sme:"🥛",mas:"🧈",tof:"🥢",kup:"🍗",kus:"🍗",brk:"🥩",hmt:"🥩",sla:"🥓",klo:"🌭",sun:"🥪",los:"🐟",tre:"🐟",kre:"🍤",tun:"🥫",sos:"🍲",cic:"🧆",faz:"🥫",ryz:"🍚",ces:"🍝",kss:"🥣",poh:"🌾",muk:"🌾",chl:"🍞",tor:"🌮",zem:"🥔",cib:"🧅",csn:"🧄",mrk:"🥕",pap:"🫑",par:"🍅",uho:"🥒",bro:"🥦",kap:"🥬",kys:"🥬",cuk:"🥒",sam:"🍄",zlr:"🌿",sal:"🥬",jab:"🍎",ban:"🍌",cit:"🍋",spe:"🥬",zmz:"🥗",ovm:"🫐",pdk:"🥫",kuk:"🌽",kok:"🥥",orv:"🌰",arm:"🥜",med:"🍯",soj:"🍶",hor:"🌭",sez:"🌱",olo:"🫒",olr:"🌻",kar:"🥦",hra:"🟢"};
const MINOR=new Set(["olo","olr","soj","hor","sez","csn","med","cit","muk","mas"]);

Object.assign(EMO,{whe:"🥤",rpr:"🥤",cot:"🧀",sky:"🥛",tvn:"🧀",bie:"🥚",mor:"🦃",hov:"🥩",bat:"🍠",qui:"🌾",rch:"🍘",man:"🌰",avo:"🥑",zfa:"🌿",chi:"🌱",cce:"🍝",str:"🍞",kne:"🥟",hrl:"🍲",kru:"🌾"});
MINOR.add("str");MINOR.add("chi");
/* fitness and bodybuilding: breakfasts and snacks */
RAW_REC.push(
["f1","Proteínová ovsená kaša","b","intl",10,0,"ovs:60 whe:30 mli:200 ban:80","Vločky povarte v mlieku 4 minúty.|Odstavte, nechajte chvíľu vychladnúť a vmiešajte proteín.|Navrch dajte nakrájaný banán."],
["f2","Omeleta z bielkov so špenátom","b","intl",15,0,"bie:200 vaj:55 spe:80 chl:50 olr:3","Špenát rozmrazte a odparte na panvici s kvapkou oleja.|Zalejte bielkami rozšľahanými s vajcom a pečte pod pokrievkou 4 minúty.|Podávajte s chlebom."],
["f3","Skyr s ovocím a mandľami","b","intl",5,0,"sky:250 ovm:100 man:15","Ovocie nechajte povoliť.|Skyr dajte do misky a pridajte ovocie a nasekané mandle."],
["f4","Proteínové lievance","b","intl",20,0,"ovs:50 whe:30 bie:100 ban:80 olr:3","Vločky rozmixujte s banánom, bielkami a proteínom.|Na panvici s kvapkou oleja pečte malé lievance."],
["f5","Cottage s ryžovými chlebíkmi a zeleninou","b","intl",5,0,"cot:200 rch:30 par:100 uho:80","Chlebíky natrite cottage.|Podávajte s nakrájanou paradajkou a uhorkou."],
["f6","Tvarohová miska s proteínom a ovocím","b","sk",5,0,"tvn:250 whe:15 ovm:100 ovs:30","Tvaroh vymiešajte s proteínom a lyžicou vody.|Pridajte vločky a ohriate ovocie."],
["f7","Vajcia s avokádom na chlebe","b","intl",10,0,"vaj:110 avo:70 chl:70 par:80","Vajcia uvarte alebo urobte na panvici.|Chlieb natrite roztlačeným avokádom so soľou.|Navrch dajte vajcia a paradajku."],
["f8","Proteínový shake s banánom (po tréningu)","s","intl",3,0,"whe:30 mli:300 ban:100","Všetko rozmixujte alebo pretrepte v šejkri."],
["f9","Ryžové chlebíky s arašidovým maslom (pred tréningom)","s","intl",3,0,"rch:30 arm:15 ban:100","Chlebíky natrite arašidovým maslom a obložte banánom."],
["f10","Chia puding so skyrom","s","intl",35,0,"sky:200 chi:20 ovm:80 med:5","Chia semienka vmiešajte do skyru a nechajte aspoň 30 minút v chladničke.|Podávajte s ovocím a medom."],
["f11","Cottage s vajcom a uhorkou","s","intl",12,0,"cot:150 vaj:55 uho:80","Vajce varte 9 minút a olúpte.|Podávajte s cottage a uhorkou."],
["f12","Rastlinný proteínový shake","s","intl",3,0,"rpr:30 ban:100 ovs:30","Proteín, banán a vločky rozmixujte s 300 ml vody."],
["f13","Tvaroh s proteínom a mandľami","s","sk",3,0,"tvn:200 whe:15 man:15","Tvaroh vymiešajte s proteínom a lyžicou vody.|Posypte nasekanými mandľami."],
["f14","Grécky jogurt s proteínom a ovocím","s","med",3,0,"grj:200 whe:15 ovm:80","Jogurt vymiešajte s proteínom.|Pridajte ovocie."]
);
/* fitness and bodybuilding: main dishes */
RAW_REC.push(
["f15","Morčacie prsia s quinoou a zeleninou","m","intl",30,0,"mor:170 qui:70 zmz:150 olo:7","Quinou prepláchnite a varte 15 minút.|Mäso nakrájajte, okoreňte a opečte.|Pridajte zeleninu, podusťte 5 minút a podávajte s quinoou."],
["f16","Hovädzí steak s batátmi a fazuľkou","m","intl",35,0,"hov:170 bat:250 zfa:150 olo:7","Batáty nakrájajte, pokvapkajte olejom a pečte 25 minút pri 200 °C.|Steak osoľte a opečte z oboch strán 3–4 minúty, nechajte odpočinúť.|Fazuľku uvarte v pare."],
["f17","Losos s batátmi a brokolicou","m","intl",35,0,"los:150 bat:250 bro:150 cit:10","Batáty pečte 25 minút pri 200 °C.|Posledných 12 minút pridajte na plech losos.|Brokolicu uvarte v pare a pokvapkajte citrónom."],
["f18","Kuracie prsia s batátmi a fazuľkou","m","intl",35,0,"kup:180 bat:250 zfa:150 olo:5","Batáty pečte 25 minút pri 200 °C.|Mäso okoreňte a opečte dozlatista.|Podávajte s fazuľkou uvarenou v pare."],
["f19","Fit chilli s morčacím mäsom","m","mex",35,1,"mor:150 faz:100 pdk:150 cib:40 pap:60 ryz:60","Mäso nakrájajte na drobno a opečte s cibuľou, paprikou a chilli.|Pridajte paradajky a fazuľu a duste 20 minút.|Podávajte s ryžou."],
["f20","Tuniakový šalát s vajcom a avokádom","m","med",15,0,"tun:120 vaj:55 avo:70 sal:80 par:100 uho:80 cit:10","Vajce uvarte natvrdo.|Šalát, zeleninu a avokádo nakrájajte.|Zmiešajte s tuniakom a vajcom, dochuťte citrónom."],
["f21","Fit kuracie tortilly so skyrom","m","mex",20,0,"kup:150 tor:60 sky:60 sal:60 par:80 pap:60","Mäso nakrájajte na pásiky a opečte s korením.|Skyr vymiešajte so soľou a cesnakom.|Naplňte tortilly mäsom, zeleninou a skyrom."],
["f22","Treska s quinoou a špenátom","m","med",25,0,"tre:220 qui:70 spe:120 csn:5 olo:7","Quinou uvarte.|Rybu osoľte a upečte alebo udus pod pokrievkou 8 minút.|Špenát podusťte s cesnakom a podávajte spolu."],
["f23","Hovädzie na zelenine s ryžou","m","asia",25,0,"hov:160 zmz:150 soj:15 ryz:70 olr:5","Ryžu uvarte.|Mäso nakrájajte na tenké pásiky a prudko opečte.|Pridajte zeleninu a sójovú omáčku a opekajte 4 minúty."],
["f24","Celozrnné cestoviny s kuracím a brokolicou","m","it",25,0,"kup:150 cce:80 bro:150 eid:15 csn:5 olo:5","Cestoviny a brokolicu uvarte.|Mäso opečte s cesnakom.|Všetko zmiešajte a posypte strúhaným syrom."],
["f25","Fit miska s tofu a quinoou","m","asia",25,0,"tof:200 qui:70 bro:120 avo:50 soj:10 sez:5","Quinou uvarte.|Tofu opečte dochrumkava a pokvapkajte sójovou omáčkou.|Podávajte s brokolicou a avokádom, posypte sezamom."],
["f26","Šošovicový šalát s vajcom a cottage","m","med",25,0,"sos:70 vaj:110 cot:100 par:100 uho:80 olo:5","Šošovicu uvarte do mäkka a vychlaďte.|Vajcia uvarte natvrdo.|Zmiešajte so zeleninou, cottage a olejom."],
["f27","Kuracie prsia plnené mozzarellou a špenátom","m","it",40,0,"kup:180 moz:40 spe:60 zem:200 olo:5","Do mäsa urobte kapsu a naplňte ju špenátom a mozzarellou.|Pečte 25 minút pri 200 °C.|Podávajte s varenými zemiakmi."],
["f28","Morčacie fašírky s cuketou a ryžou","m","intl",35,0,"mor:160 bie:30 ovs:15 cuk:120 ryz:60 olr:5","Mäso nasekajte nadrobno a zmiešajte s bielkom, vločkami a korením.|Vytvarujte fašírky a pečte 20 minút pri 200 °C.|Podávajte s ryžou a opečenou cuketou."],
["f29","Tuniak s ryžou a zeleninou","m","asia",20,0,"tun:150 ryz:80 zmz:150 soj:10","Ryžu uvarte.|Zeleninu podusťte a primiešajte tuniaka.|Dochuťte sójovou omáčkou."],
["f30","Kuracie s celozrnnými cestovinami v paradajkovej omáčke","m","it",25,0,"kup:170 cce:100 pdk:150 cib:30 olo:7","Cestoviny uvarte.|Mäso opečte s cibuľou, pridajte paradajky a varte 10 minút.|Zmiešajte s cestovinami."],
["f31","Hovädzie s pohánkou a zeleninou","m","sk",35,0,"hov:160 poh:70 zmz:150 olr:5","Pohánku uvarte.|Mäso nakrájajte a opečte, pridajte zeleninu a podusťte 10 minút.|Podávajte s pohánkou."],
["f32","Šošovicové kari s tofu","m","asia",30,0,"sos:60 tof:120 pdk:150 spe:80 cib:30 ryz:50","Cibuľu speňte s kari korením.|Pridajte šošovicu, paradajky a vodu a varte 15 minút.|Primiešajte opečené tofu a špenát a podávajte s ryžou."],
["f33","Morčacie s batátovým pyré a hráškom","m","sk",35,0,"mor:170 bat:250 hra:100 olo:5","Batáty uvarte a roztlačte na pyré.|Mäso opečte dozlatista.|Podávajte s hráškom."]
);
const FIT=new Set(["m1","m24","m25","m51","m53","m58","s2","s4","s6","b5",...RAW_REC.filter(r=>/^f\d/.test(r[0])).map(r=>r[0])]);
/* more everyday dishes */
RAW_REC.push(
["m61","Vyprážaný rezeň so zemiakovým šalátom","m","sk",50,0,"brk:130 vaj:20 muk:15 str:25 olr:20 zem:200 mrk:30 uho:30 jog:40","Zemiaky a mrkvu uvarte, nakrájajte a zmiešajte s uhorkou a jogurtom.|Mäso naklepte, osoľte a obaľte v múke, vajci a strúhanke.|Vyprážajte na oleji dozlatista."],
["m62","Vyprážaný syr so zemiakmi","m","sk",30,0,"eid:120 vaj:30 muk:15 str:30 olr:20 zem:250 jog:40","Zemiaky uvarte.|Syr obaľte v múke, vajci a strúhanke, najlepšie dvakrát.|Vyprážajte krátko z oboch strán a podávajte s jogurtovou tatárskou omáčkou."],
["m63","Vyprážaná treska so zemiakovým šalátom","m","sk",45,0,"tre:170 vaj:20 muk:15 str:25 olr:20 zem:200 mrk:30 uho:30 jog:40","Zemiaky a mrkvu uvarte, nakrájajte a zmiešajte s uhorkou a jogurtom.|Rybu osoľte a obaľte v múke, vajci a strúhanke.|Vyprážajte dozlatista."],
["m64","Pirohy s bryndzou","m","sk",60,0,"muk:100 vaj:15 zem:80 bry:50 sme:30 sla:20","Z múky, vajca a vody vypracujte cesto.|Uvarené zemiaky roztlačte s bryndzou.|Cesto vyvaľkajte, vykrajujte krúžky, naplňte a zlepte.|Varte 5 minút a podávajte so smotanou a slaninou."],
["m65","Strapačky s kyslou kapustou","m","sk",45,0,"zem:200 muk:80 kys:120 sla:25 cib:20","Zemiaky nastrúhajte a s múkou vymiešajte cesto na halušky.|Halušky uvarte.|Kapustu podusťte so slaninou a cibuľou a zmiešajte s haluškami."],
["m66","Zemiakové placky s kyslou smotanou","m","sk",35,0,"zem:250 vaj:30 muk:30 csn:5 olr:15 sme:40","Zemiaky nastrúhajte a vytlačte z nich vodu.|Zmiešajte s vajcom, múkou, cesnakom a majoránkou.|Opečte tenké placky a podávajte so smotanou."],
["m67","Kulajda s vajcom","m","sk",35,0,"zem:120 sam:80 sme:60 muk:10 vaj:55 chl:40","Zemiaky a huby varte vo vode s rascou 15 minút.|Zahustite smotanou s múkou, dochuťte octom a kôprom.|Vložte do nej stratené vajce a podávajte s chlebom."],
["m68","Gulášová polievka","m","sk",75,0,"hov:100 zem:150 cib:50 pap:40 pdk:50 olr:7 chl:50","Na oleji speňte cibuľu, pridajte sladkú papriku a nakrájané mäso.|Podlejte vodou a varte 40 minút.|Pridajte zemiaky, papriku a paradajky a varte ďalších 20 minút."],
["m69","Hovädzí guláš s chlebom","m","sk",120,0,"hov:150 cib:80 pdk:50 olr:7 chl:80","Na oleji speňte veľa cibule, pridajte sladkú papriku a mäso.|Podlievajte vodou a duste pomaly asi 90 minút.|Pridajte paradajky, dochuťte rascou a majoránkou a podávajte s chlebom."],
["m70","Sviečková na smotane s knedľou","m","sk",120,0,"hov:130 mrk:60 zlr:40 cib:30 sme:60 olr:7 kne:150","Mäso opečte, pridajte nakrájanú zeleninu a duste pod pokrievkou 90 minút.|Zeleninu rozmixujte so šťavou a zjemnite smotanou.|Podávajte s nakrájaným mäsom a knedľou."],
["m71","Pečené bravčové s kapustou a knedľou","m","sk",90,0,"brk:150 kys:150 kne:150 cib:30 olr:7","Mäso potrite soľou, rascou a cesnakom a pečte 70 minút pri 180 °C, podlievajte.|Kapustu podusťte s cibuľou.|Podávajte s knedľou."],
["m72","Hrachová kaša s klobásou","m","sk",50,0,"hrl:80 cib:40 olr:10 klo:50 chl:50 uho:60","Hrach namočte aspoň na 2 hodiny a uvarte do mäkka.|Rozmixujte a dochuťte soľou a cesnakom.|Podávajte s opečenou klobásou, cibuľkou, chlebom a uhorkou."],
["m73","Paradajková polievka s cestovinou","m","sk",25,0,"pdk:250 cib:20 mas:5 ces:30 chl:40","Na masle speňte cibuľu, pridajte paradajky a vodu.|Varte 10 minút, rozmixujte a dochuťte.|Pridajte uvarenú cestovinu a podávajte s chlebom."]
);
RAW_REC.push(
["m74","Cesnačka so syrom a chlebom","m","sk",25,0,"zem:120 csn:10 eid:25 chl:60 olr:7","Zemiaky uvarte vo vode s rascou a majoránkou.|Pridajte roztlačený cesnak.|Podávajte so strúhaným syrom a opečeným chlebom."],
["m75","Špagety carbonara","m","it",20,0,"ces:90 sla:40 vaj:55 eid:20","Cestoviny uvarte.|Slaninu opečte dochrumkava.|Odstavte, zmiešajte s cestovinami, vajcom a syrom, aby vznikla krémová omáčka."],
["m76","Šunkofleky","m","sk",40,0,"ces:80 sun:60 vaj:55 sme:30 mas:5","Cestoviny uvarte.|Zmiešajte so šunkou, vajcom a smotanou.|Dajte do vymastenej misy a zapečte 20 minút pri 190 °C."],
["m77","Tvarohové knedle s ovocím","m","sk",35,0,"tva:125 muk:50 vaj:30 mas:10 ovm:80","Tvaroh vymiešajte s vajcom a múkou na cesto.|Vytvarujte knedle a varte 8 minút.|Podávajte s maslom a ohriatym ovocím."],
["m78","Špenát so zemiakmi a volským okom","m","sk",30,0,"spe:200 zem:250 vaj:110 mli:50 mas:7 csn:3","Zemiaky uvarte.|Špenát podusťte s cesnakom a zjemnite mliekom.|Podávajte s volským okom."],
["m79","Kôprová omáčka s vajcom a zemiakmi","m","sk",30,0,"mli:150 sme:40 muk:20 mas:10 vaj:110 zem:250","Zemiaky a vajcia uvarte.|Z masla a múky urobte zápražku, zalejte mliekom a varte 5 minút.|Pridajte smotanu a kôpor, dochuťte octom."],
["m80","Fazuľový prívarok s vajcom","m","sk",30,0,"faz:200 cib:30 muk:10 olr:7 sme:20 vaj:55 chl:50","Z oleja, cibule a múky urobte zápražku a zalejte vodou.|Pridajte fazuľu a varte 10 minút.|Zjemnite smotanou a podávajte s vajcom a chlebom."],
["m81","Zapekané zemiaky s brokolicou a syrom","m","sk",45,0,"zem:250 bro:150 eid:40 sme:40","Zemiaky a brokolicu krátko uvarte.|Vrstvite do misy, zalejte smotanou a posypte syrom.|Zapečte 20 minút pri 200 °C."],
["m82","Kuracie soté so zeleninou a ryžou","m","asia",25,0,"kup:140 pap:80 cuk:80 olr:7 soj:10 ryz:70","Ryžu uvarte.|Mäso a zeleninu nakrájajte na pásiky a prudko opečte.|Dochuťte sójovou omáčkou."],
["m83","Kuracie stehná na rasci s ryžou","m","sk",50,0,"kus:160 cib:40 olr:5 ryz:70","Stehná osoľte, posypte rascou a opečte.|Pridajte cibuľu, podlejte vodou a duste 35 minút.|Podávajte s ryžou."],
["m84","Plnené cukety s mletým mäsom","m","sk",50,0,"cuk:250 hmt:100 ryz:30 pdk:100 eid:20","Cukety rozpoľte a vydlabte.|Mäso zmiešajte s ryžou a dužinou, naplňte cukety.|Zalejte paradajkami, posypte syrom a pečte 35 minút pri 190 °C."],
["m85","Treska s pečenými hranolkami","m","intl",40,0,"tre:170 zem:250 olr:10 jog:40","Zemiaky nakrájajte na hranolky, pokvapkajte olejom a pečte 30 minút pri 210 °C.|Rybu osoľte a pečte posledných 12 minút.|Podávajte s jogurtovou omáčkou."],
["b16","Ryžový nákyp s jablkami","b","sk",45,0,"ryz:60 mli:150 vaj:30 jab:100 med:10 mas:5","Ryžu uvarte v mlieku do mäkka.|Primiešajte vajce a med, vrstvite s jablkami.|Zapečte 20 minút pri 180 °C."],
["b17","Krupicová kaša","b","sk",10,0,"kru:50 mli:250 mas:5 med:10","Mlieko priveďte k varu a za stáleho miešania vsypte krupicu.|Varte 3 minúty.|Podávajte s maslom a medom."],
["b18","Zapekané toasty so šunkou a syrom","b","sk",10,0,"chl:100 sun:40 eid:30 par:80","Chlieb obložte šunkou a syrom.|Zapečte v rúre alebo na panvici, kým sa syr neroztopí.|Podávajte s paradajkou."],
["b19","Vajíčková nátierka s chlebom","b","sk",15,0,"vaj:110 jog:30 hor:5 chl:90 uho:60","Vajcia uvarte natvrdo a nasekajte.|Zmiešajte s jogurtom, horčicou a pažítkou.|Podávajte s chlebom a uhorkou."],
["s9","Mrkvový šalát s jablkom","s","sk",10,0,"mrk:120 jab:100 cit:10","Mrkvu a jablko nastrúhajte.|Pokvapkajte citrónom."]
);

/* extended ingredient database */
Object.assign(EMO,{"cvk": "🟣", "pet": "🥕", "por": "🧅", "ccp": "🍅", "bak": "🍆", "tek": "🎃", "tep": "🎃", "kch": "🥬", "cka": "🥬", "kel": "🥬", "ruz": "🥬", "ccb": "🧅", "jcb": "🧅", "red": "🔴", "ruk": "🥬", "rim": "🥬", "cpa": "🥬", "cze": "🥬", "sgl": "🌱", "chp": "🌶️", "zaz": "🌿", "rpa": "🫑", "fen": "🌿", "hli": "🍄", "mzo": "🥔", "kcs": "🌽", "olv": "🫒", "kpa": "🫑", "nuh": "🥒", "hru": "🍐", "pom": "🍊", "mdr": "🍊", "gre": "🍊", "kiw": "🥝", "hro": "🍇", "jah": "🍓", "cuo": "🫐", "mal": "🍓", "cer": "🍒", "sli": "🟣", "mar": "🍑", "bsk": "🍑", "mel": "🍈", "vod": "🍉", "ana": "🍍", "mng": "🥭", "lim": "🍋", "gra": "🍎", "dat": "🌴", "hrz": "🍇", "sma": "🍑", "dzu": "🧃", "kpk": "🍗", "kcl": "🍗", "kpe": "🍖", "mms": "🥩", "kac": "🍗", "bpl": "🥩", "bbo": "🥓", "bkt": "🥩", "bmm": "🥩", "bre": "🍖", "mzz": "🥩", "hsv": "🥩", "hpl": "🥩", "tel": "🥩", "jhn": "🍖", "kra": "🐇", "div": "🐗", "slm": "🥓", "sdu": "🥪", "prk": "🌭", "pst": "🐟", "kpr": "🐟", "mkr": "🐟", "sle": "🐟", "sar": "🐟", "pan": "🐟", "mpm": "🦑", "kal": "🦑", "pmi": "🥛", "kef": "🥛", "cms": "🥛", "sml": "🥛", "smv": "🥛", "msc": "🧀", "rik": "🧀", "fet": "🧀", "pmz": "🧀", "gou": "🧀", "cdr": "🧀", "ost": "🧀", "tav": "🧀", "hal": "🧀", "ppd": "🍮", "ovn": "🥛", "mnp": "🥛", "sjn": "🥛", "tmp": "🥢", "tou": "🥢", "sei": "🥢", "hum": "🧆", "rma": "🧈", "roz": "🥖", "bag": "🥖", "ccl": "🍞", "tst": "🍞", "zch": "🍞", "pit": "🫓", "cro": "🥐", "lst": "🥐", "ctr": "🌮", "bas": "🍚", "hry": "🍚", "arb": "🍚", "bul": "🌾", "jkr": "🌾", "pro": "🌾", "otr": "🥣", "mus": "🥣", "kul": "🥣", "spg": "🍝", "rre": "🍜", "vrz": "🍜", "gno": "🥔", "lzn": "🍝", "pol": "🌽", "cmu": "🌾", "hrm": "🌾", "skr": "🥔", "cuc": "🍬", "ptc": "🍬", "kak": "🍫", "cok": "🍫", "drd": "🍞", "pdp": "🧂", "jav": "🍯", "dzm": "🍓", "lkr": "🍫", "kcp": "🍅", "maj": "🥚", "pre": "🍅", "pas": "🍅", "pes": "🌿", "ocj": "🍶", "bal": "🍶", "oko": "🥥", "osl": "🌻", "mst": "🥓", "chs": "🌶️", "zso": "🍲", "bfa": "🥫", "sfa": "🥫", "scc": "🧆", "sjk": "🥢", "pop": "🍿", "hrk": "🟢", "skn": "🍄", "les": "🌰", "kes": "🥜", "pis": "🥜", "ara": "🥜", "sln": "🌻", "tks": "🎃", "lan": "🌱", "kan": "🌱", "mak": "⚫", "mnm": "🥜", "tah": "🌱", "kst": "🥥", "sol": "🧂", "cko": "🧂", "psl": "🌶️", "pud": "🌶️", "chm": "🌶️", "ras": "🌿", "kmi": "🌿", "mjr": "🌿", "org": "🌿", "bzs": "🌿", "tym": "🌿", "rzm": "🌿", "tak": "🌿", "kri": "🍛", "kur": "🧂", "sko": "🪵", "muo": "🌰", "bob": "🍂", "nko": "🧂", "kli": "🌰", "zzm": "🧂", "cpr": "🧄", "krd": "🌿", "gyr": "🧂", "grl": "🧂", "vkr": "🧂", "vcu": "🍬", "ptv": "🌿", "paz": "🌿", "kop": "🌿", "bzc": "🌿", "mta": "🌿", "kvn": "🌿", "hrn": "🍟", "mbr": "🥦", "mku": "🌽", "eda": "🟢", "zmr": "🍦"});
["sol","cko","psl","pud","chm","ras","kmi","mjr","org","bzs","tym","rzm","tak","kri","kur","sko","muo","bob","nko","kli","zzm","cpr","krd","gyr","grl","vkr","vcu","ptv","paz","kop","bzc","mta","kvn","drd","pdp","ocj","bal","oko","osl","mst","chs","kcp","maj","pre","vkr"].forEach(i=>MINOR.add(i));

/* Korean dishes (section kor) */
Object.assign(EMO,{gch:"🌶️",gcg:"🌶️",kmc:"🥬",sze:"🫙",ttk:"🍡",sre:"🍜",nor:"🟩"});
RAW_REC.push(
["k1","Bibimbap (miska s ryžou a zeleninou)","m","asia",35,0,"ryz:80 hov:80 cpa:70 mrk:50 cuk:50 sam:40 vaj:55 gch:15 sze:5 soj:8 csn:3","Ryžu uvarte.|Hovädzie nakrájajte na tenké pásiky, marinujte so sójovou omáčkou a cesnakom a rýchlo opečte.|Mrkvu, cuketu, šampiňóny a špenát každé zvlášť krátko opečte alebo podusťte.|Na ryžu poukladajte zeleninu a mäso, navrch dajte volské oko, gochujang a sezamový olej a všetko pred jedlom premiešajte."],
["k2","Bulgogi (marinované hovädzie) s ryžou","m","asia",30,0,"hov:150 hru:40 cib:40 csn:5 soj:20 med:8 sze:5 sez:3 jcb:15 ryz:70","Hrušku nastrúhajte a zmiešajte so sójovou omáčkou, medom, cesnakom a sezamovým olejom.|Tenko nakrájané hovädzie v marináde nechajte aspoň 30 minút.|Ryžu uvarte.|Mäso s cibuľou prudko opečte, posypte sezamom a jarnou cibuľkou a podávajte s ryžou."],
["k3","Dakgalbi (pikantné kuracie s kapustou)","m","asia",40,1,"kus:150 kap:100 bat:80 cib:30 gch:25 csn:5 zaz:3 soj:8 olr:5 ryz:60","Mäso nakrájajte na kúsky a zmiešajte s gochujangom, sójovou omáčkou, cesnakom a zázvorom.|Batáty, kapustu a cibuľu nakrájajte.|Na panvici na oleji opekajte mäso, pridajte batáty a po 10 minútach kapustu a cibuľu.|Duste pod pokrievkou do mäkka a podávajte s ryžou."],
["k4","Kimchi jjigae (kimchi guláš)","m","asia",35,1,"kmc:150 bbo:70 tof:80 cib:30 gcg:3 jcb:15 ryz:70 olr:3","Bôčik nakrájajte na kúsky a opečte na oleji s cibuľou.|Pridajte kimchi a gochugaru a krátko opekajte.|Zalejte 300 ml vody a varte 15 minút.|Vložte nakrájané tofu, ešte 5 minút povarte a podávajte s ryžou a jarnou cibuľkou."],
["k5","Japchae (sklenené rezance so zeleninou)","m","asia",35,0,"sre:80 hov:60 cpa:50 mrk:40 cib:30 sam:40 soj:20 cuc:5 sze:5 olr:5 sez:3 csn:3","Rezance uvarte podľa návodu, scedťte a zmiešajte so sezamovým olejom.|Mäso nakrájajte na pásiky a marinujte so sójovou omáčkou a cesnakom.|Zeleninu nakrájajte na pásiky a každú krátko opečte na oleji.|Všetko zmiešajte so sójovou omáčkou a cukrom a posypte sezamom."],
["k6","Tteokbokki (pikantné ryžové koláčiky)","m","asia",25,1,"ttk:200 gch:30 cuc:8 soj:8 jcb:20 vaj:55 cib:30","Koláčiky na 10 minút namočte do vody.|V 250 ml vody rozmiešajte gochujang, cukor a sójovú omáčku a priveďte do varu.|Pridajte koláčiky a cibuľu a varte 10 minút do zhustnutia omáčky.|Podávajte s vajcom uvareným natvrdo a jarnou cibuľkou."],
["k7","Kimbap (kórejské rolky s ryžou)","m","asia",40,0,"ryz:90 nor:5 vaj:55 mrk:40 uho:50 sdu:30 sze:5 sez:2","Ryžu uvarte a zmiešajte so sezamovým olejom a soľou.|Vajce rozšľahajte a upečte ako tenkú omeletu, nakrájajte na pásiky.|Mrkvu, uhorku a šunku nakrájajte na pásiky.|Na nori rozotrite ryžu, poukladajte plnku, pevne zrolujte a nakrájajte na kolieska."],
["k8","Sundubu jjigae (jemné tofu s morskými plodmi)","m","asia",25,1,"tof:200 mpm:60 cib:25 sam:30 vaj:55 gcg:4 soj:8 csn:5 jcb:15 sze:3 ryz:60","Na sezamovom oleji opečte cesnak, cibuľu a gochugaru.|Pridajte morské plody a šampiňóny a zalejte 250 ml vody.|Pridajte rozlomené tofu, sójovú omáčku a varte 10 minút.|Do vriaceho vsuňte vajce, posypte jarnou cibuľkou a podávajte s ryžou."],
["k9","Yangnyeom chicken (kórejské chrumkavé krídla)","m","asia",50,1,"kpk:180 muk:25 skr:25 gch:20 kcp:20 med:15 csn:5 soj:8 osl:25","Krídla osoľte a obaľte v zmesi múky a škrobu.|Smažte v rozohriatom oleji dozlatista, alebo pečte 35 minút pri 220 °C.|Gochujang, kečup, med, cesnak a sójovú omáčku krátko prevarte.|Krídla v omáčke obaľte a podávajte horúce."],
["k10","Samgyeopsal (grilovaný bôčik so šalátom)","m","asia",25,0,"bbo:110 sal:60 csn:10 gch:15 sez:3 ryz:70 uho:40 sze:3","Bôčik nakrájajte na plátky a opečte na suchej panvici dochrumkava.|Cesnak opečte v tuku z bôčika.|Ryžu uvarte, uhorku nakrájajte.|Do listov šalátu zabaľte mäso, ryžu, cesnak a gochujang so sezamovým olejom."],
["k11","Gyeran jjim (parené vajcia so zeleninou)","b","asia",20,0,"vaj:165 jcb:15 soj:5 sze:3 mrk:20 ryz:40","Vajcia rozšľahajte s 100 ml vody, soľou a sójovou omáčkou.|Pridajte najemno nakrájanú mrkvu a jarnú cibuľku.|Varte v miske v pare alebo vo vodnom kúpeli pod pokrievkou 12 minút.|Pokvapkajte sezamovým olejom a podávajte s ryžou."],
["k12","Kimchi bokkeumbap (vyprážaná ryža s kimchi)","m","asia",20,1,"ryz:90 kmc:80 vaj:55 sla:25 jcb:15 sze:4 gch:5 olr:5","Slaninu nakrájajte a opečte na oleji.|Pridajte nakrájané kimchi a gochujang a opekajte 3 minúty.|Pridajte uvarenú vychladnutú ryžu a prudko opečte.|Podávajte s volským okom, jarnou cibuľkou a sezamovým olejom."],
["k13","Jeyuk bokkeum (pikantné bravčové)","m","asia",30,1,"bpl:150 cib:40 gch:25 gcg:2 csn:5 zaz:3 soj:8 cuc:5 sze:3 ryz:70","Pliecko nakrájajte na tenké plátky a marinujte v gochujangu, gochugaru, cesnaku, zázvore, sójovej omáčke a cukre aspoň 20 minút.|Ryžu uvarte.|Mäso s cibuľou prudko opekajte 10 minút.|Pokvapkajte sezamovým olejom a podávajte s ryžou."],
["k14","Dakbokkeumtang (dusené kuracie so zemiakmi)","m","asia",50,1,"kus:160 zem:150 mrk:60 cib:40 gch:20 soj:15 csn:5 zaz:3 med:5 ryz:50","Mäso nakrájajte na kúsky a zemiaky s mrkvou na väčšie kocky.|Zmiešajte gochujang, sójovú omáčku, med, cesnak a zázvor so 150 ml vody.|Všetko spolu duste pod pokrievkou 30 minút, kým omáčka nezhustne.|Podávajte s ryžou."],
["k15","Hobakjeon (cuketové placky)","m","asia",25,0,"cuk:150 vaj:55 muk:30 jcb:10 soj:8 osl:10 ocj:5 ryz:60","Cuketu nakrájajte na kolieska, osoľte a nechajte 5 minút odstáť.|Obaľte v múke a rozšľahanom vajci.|Opečte na oleji z oboch strán dozlatista.|Podávajte s dipom zo sójovej omáčky, octu a jarnej cibuľky a s ryžou."],
["k16","Dubu jorim (dusené tofu v sójovej omáčke)","m","asia",25,1,"tof:200 soj:20 gcg:2 csn:5 jcb:15 sze:4 cuc:6 sez:2 ryz:70","Tofu nakrájajte na hrubé plátky a opečte na oleji z oboch strán.|Zmiešajte sójovú omáčku, gochugaru, cesnak, cukor a 100 ml vody.|Omáčku nalejte na tofu a duste 10 minút.|Posypte sezamom a jarnou cibuľkou a podávajte s ryžou."],
["k17","Gamjajeon (zemiakové placky)","m","asia",30,0,"zem:250 cib:30 jcb:15 skr:15 osl:15 soj:8 ocj:5 gcg:1","Zemiaky a cibuľu najemno nastrúhajte, vytlačte prebytočnú tekutinu.|Zmiešajte so škrobom, soľou a jarnou cibuľkou.|Na oleji opečte tenké placky z oboch strán dochrumkava.|Podávajte s dipom zo sójovej omáčky, octu a gochugaru."],
["k18","Bibim guksu (studené pikantné rezance)","m","asia",20,1,"ces:90 uho:60 kmc:50 vaj:55 gch:25 sze:5 cuc:5 ocj:10 sez:2","Cestoviny uvarte, prepláchnite studenou vodou a scedťte.|Gochujang, cukor, ocot a sezamový olej zmiešajte na omáčku.|Uhorku nakrájajte na pásiky, vajce uvarte natvrdo.|Cestoviny premiešajte s omáčkou, pridajte uhorku, kimchi a vajce a posypte sezamom."],
["k19","Galbi (marinované bravčové rebierka)","m","asia",70,0,"bre:200 soj:25 cuc:10 med:10 csn:8 zaz:3 sze:5 hru:40 ryz:60 jcb:10","Hrušku nastrúhajte a zmiešajte so sójovou omáčkou, cukrom, medom, cesnakom, zázvorom a sezamovým olejom.|Rebierka marinujte aspoň 2 hodiny.|Pečte 45 minút pri 190 °C, v polovici obráťte.|Podávajte s ryžou a jarnou cibuľkou."],
["k20","Kimchi jeon (kimchi placky)","m","asia",25,1,"kmc:120 muk:50 vaj:55 jcb:15 osl:12 soj:8 ocj:5","Kimchi nakrájajte nadrobno a zmiešajte s múkou, vajcom, jarnou cibuľkou a trochou vody na hustejšie cesto.|Na oleji opečte placky z oboch strán dochrumkava.|Zmiešajte sójovú omáčku s octom na dip.|Podávajte horúce."]
);

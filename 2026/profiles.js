const awards = [
  [
    "Неразлучные",
    "Больше всего общих раундов у двух игроков — 123."
  ],
  [
    "Без выходных",
    "Играли во всех 12 месяцах года."
  ],
  [
    "Сотня за плечами",
    "Отыграли не меньше 100 раундов."
  ],
  [
    "Вся Сеть как на ладони",
    "Побывали на всех десяти картах."
  ],
  [
    "Старожилы Сети",
    "Впервые зашли в 2021 году и играли в 2026-м."
  ],
  [
    "Возвращение из темноты",
    "Между двумя игровыми днями прошло 182 дня. Самый долгий перерыв в этом году."
  ],
  [
    "Верность месту",
    "23 из 38 раундов в Злачнике. Это самая высокая доля одной карты среди игроков с 10 раундами и более."
  ],
  [
    "Местные жители",
    "Все раунды года провели на одной карте."
  ],
  [
    "Заглянули на огонёк",
    "Сыграли один раунд за год."
  ],
  [
    "Мне некогда, я на раунд",
    "В апреле mnenekogda успел сыграть 13 раундов из 14, а за год — 41. Представьте, если бы у него ещё и время было!"
  ],
  [
    "Расписание дня HD",
    "Серёга, каждый день ты собираешь нас в Discord. Сегодня вместе проходим игру на Xbox 360, завтра идём с тобой выгуливать собаку. И всё это через камеру телефона. Спасибо, что у нас всегда есть повод заглянуть в голосовой!"
  ],
  [
    "Проводник в Сеть",
    "Сам сыграл немного, а в Сеть привёл целую толпу."
  ],
  [
    "Почётное второе место",
    "135 раундов. До победителя — всего три раунда."
  ],
  [
    "Медное золото",
    "130 раундов и третье место. Бронза? У нас это медное золото."
  ],
  [
    "Перспективный",
    "Если бы не умирал, то был бы игроком года."
  ],
  [
    "Настоящая цаца",
    "Заглянула в Сеть в августе и до конца года успела сыграть 57 раундов."
  ],
  [
    "Последний вагон",
    "Bor вернулся из армии как раз к последнему запуску года. Злачник, Грязноямск и Застолье — три раунда, и каждый в кайф!"
  ],
  [
    "Крутой чел",
    "Кто знает - тот знает"
  ],
  [
    "Чернобыльская зона отчуждения",
    "НКВД НИ ОШИБАЛОСЬ НИКОГДА!"
  ],
  [
    "Моя мечта: управлять поездом!",
    "работник года РЖД"
  ],
  [
    "Потеряли пацана...",
    "Шутка, красава мужик, рады за тебя"
  ],
  [
    "Влага Итала",
    "Или всё-таки Влага Бибизяки?"
  ]
];
// Ник, раунды, раунды по картам в порядке modes, игровые дни, месяцы, частые соседи по раунду, число встреч, номинации.
const profiles = [
  ["bibizyaka",138,[46,29,23,12,6,7,6,3,3,3],54,[9,10,13,14,14,13,12,16,9,9,9,10],["melteshonok"],123,[0,1,2,3,17]],
  ["melteshonok",135,[46,31,22,10,8,7,4,2,3,2],51,[9,9,11,14,14,14,9,16,12,10,10,7],["bibizyaka"],123,[12,0,1,2,3,17]],
  ["Grizla",130,[41,29,19,11,10,6,5,3,3,3],50,[7,8,13,13,14,14,12,13,12,4,7,13],["bibizyaka"],117,[13,1,2,3,17]],
  ["BublkJpeg",127,[46,30,17,9,5,8,5,3,3,1],51,[8,9,12,13,12,13,10,11,9,11,9,10],["bibizyaka"],116,[14,1,2,3,17]],
  ["rabotnik",123,[38,28,20,11,8,5,5,3,3,2],49,[9,6,11,14,14,14,12,12,11,0,8,12],["bibizyaka"],113,[2,3,17]],
  ["bugumol",97,[32,27,10,9,5,6,3,2,2,1],35,[0,0,0,0,14,14,11,14,10,11,11,12],["melteshonok"],85,[3,17]],
  ["Ital",91,[32,26,7,9,2,5,4,3,2,1],40,[4,0,4,9,14,10,9,14,6,2,9,10],["bibizyaka"],85,[3,17,21]],
  ["Stepanchik",82,[27,22,11,5,5,5,4,1,1,1],31,[0,0,0,0,3,10,12,19,4,11,10,13],["bugumol"],74,[3,17]],
  ["TarasBandura",63,[20,16,8,4,5,4,3,1,1,1],24,[0,0,0,0,0,0,7,19,3,9,12,13],["Stepanchik"],59,[3]],
  ["Geomem",57,[17,15,11,4,4,2,2,1,1,0],29,[0,6,8,7,3,6,5,14,4,4,0,0],["bibizyaka"],54,[17]],
  ["Pivnoi",57,[21,16,6,4,4,4,1,0,0,1],25,[0,0,0,0,0,0,0,17,11,11,9,9],["bugumol"],50,[15,17]],
  ["magiclopata",54,[16,15,8,6,3,3,3,0,0,0],20,[0,0,0,0,0,0,6,13,12,8,10,5],["bugumol"],49,[]],
  ["dev1l",51,[20,17,3,7,1,2,1,0,0,0],26,[0,2,7,5,1,1,1,5,8,7,9,5],["melteshonok"],46,[17]],
  ["NaOH",47,[16,16,5,3,1,4,1,0,1,0],20,[0,0,0,0,0,5,6,12,2,7,7,8],["bugumol"],45,[]],
  ["phantasmagoria",42,[17,10,5,2,0,4,2,2,0,0],26,[0,4,6,9,4,2,4,9,4,0,0,0],["melteshonok","bibizyaka"],41,[17]],
  ["mnenekogda",41,[15,9,8,3,2,2,0,2,0,0],19,[2,1,1,13,8,0,1,9,0,5,0,1],["melteshonok","bibizyaka"],40,[9,17]],
  ["Partner671Z",40,[12,11,6,3,3,1,3,1,0,0],15,[0,0,0,0,0,0,11,13,11,5,0,0],["Grizla"],35,[]],
  ["SADLE",38,[23,10,0,2,0,2,1,0,0,0],24,[0,0,0,0,0,0,5,11,7,6,4,5],["bugumol"],37,[6]],
  ["Apelcin165",34,[11,7,6,2,1,2,1,2,1,1],15,[0,0,0,9,7,6,3,3,4,0,0,2],["melteshonok","bibizyaka"],32,[3,17,19]],
  ["Fox",34,[11,5,7,2,3,2,2,1,0,1],14,[2,11,10,10,0,0,0,0,0,1,0,0],["bibizyaka"],33,[5]],
  ["gorshochek",33,[8,7,6,4,3,1,1,1,2,0],16,[0,0,7,4,5,3,3,7,0,4,0,0],["Grizla"],32,[17,18]],
  ["KeshaValahomov",33,[8,12,4,4,1,2,0,0,1,1],19,[3,8,3,5,7,3,2,1,0,0,1,0],["bibizyaka"],33,[17,20]],
  ["Vasilievich",33,[11,8,3,3,2,3,1,0,1,1],15,[0,0,0,0,0,0,0,0,6,6,8,13],["bugumol"],31,[]],
  ["sol_evoy",29,[9,7,4,2,0,1,4,1,1,0],11,[0,0,0,0,11,4,7,6,0,0,0,1],["bibizyaka"],29,[]],
  ["SleNdd",28,[9,7,3,2,1,3,1,0,1,1],12,[0,0,0,0,0,0,0,0,0,11,5,12],["Stepanchik"],28,[]],
  ["david",26,[8,5,4,2,2,2,1,0,1,1],10,[0,0,0,0,0,0,0,0,0,6,7,13],["TarasBandura"],26,[]],
  ["PakPak",23,[7,9,3,3,0,1,0,0,0,0],12,[0,0,0,0,0,0,0,7,10,6,0,0],["BublkJpeg"],22,[]],
  ["baunti",19,[10,3,1,2,1,2,0,0,0,0],12,[0,3,5,1,1,5,0,2,2,0,0,0],["bibizyaka"],19,[17]],
  ["haruspex00",19,[6,5,3,0,1,2,1,1,0,0],8,[0,0,0,0,0,12,7,0,0,0,0,0],["rabotnik","bugumol","Grizla"],19,[]],
  ["sergei_vynaev",19,[8,2,4,0,1,0,2,0,0,2],9,[9,8,2,0,0,0,0,0,0,0,0,0],["bibizyaka"],19,[10]],
  ["Pokel",17,[8,4,2,1,1,1,0,0,0,0],8,[0,0,0,0,0,0,0,5,5,1,4,2],["Pivnoi"],17,[]],
  ["CrystalTesseract",16,[7,4,1,2,0,1,0,0,1,0],8,[0,0,0,6,9,1,0,0,0,0,0,0],["rabotnik","melteshonok","bibizyaka","Grizla"],16,[]],
  ["Fenya",15,[6,3,2,2,2,0,0,0,0,0],8,[0,0,0,0,0,0,0,1,12,1,1,0],["Grizla"],15,[]],
  ["HeaveN",15,[4,4,2,1,0,0,3,1,0,0],6,[0,0,0,0,0,0,12,3,0,0,0,0],["rabotnik","bibizyaka","Stepanchik","Grizla"],15,[]],
  ["Anarchy",14,[7,2,3,0,0,0,1,0,0,1],8,[9,4,0,1,0,0,0,0,0,0,0,0],["melteshonok","bibizyaka"],14,[]],
  ["dimonius",13,[5,2,2,0,0,1,2,1,0,0],6,[0,0,0,0,0,0,6,7,0,0,0,0],["bibizyaka","TarasBandura","Stepanchik"],13,[]],
  ["xh2o",13,[5,4,2,1,1,0,0,0,0,0],6,[0,0,0,0,0,0,0,6,7,0,0,0],["Grizla"],13,[]],
  ["Xima",12,[4,3,2,1,1,1,0,0,0,0],4,[0,0,0,0,0,0,0,12,0,0,0,0],["magiclopata","bugumol","TarasBandura","Stepanchik"],12,[]],
  ["nazar",11,[4,4,1,1,1,0,0,0,0,0],5,[0,0,0,0,0,0,1,10,0,0,0,0],["magiclopata","bugumol","TarasBandura","Stepanchik"],11,[]],
  ["Dentcon",10,[3,2,1,1,0,0,1,1,1,0],4,[0,0,2,0,7,0,1,0,0,0,0,0],["bibizyaka","Grizla"],10,[]],
  ["Kentafarik",10,[3,3,1,1,0,1,0,0,1,0],5,[0,0,0,5,3,2,0,0,0,0,0,0],["rabotnik","melteshonok","bibizyaka","Grizla"],10,[11]],
  ["ROSTIK",10,[4,4,1,1,0,0,0,0,0,0],4,[0,0,0,0,0,0,0,0,0,5,5,0],["TarasBandura"],10,[]],
  ["Agoichi",9,[2,3,1,1,1,1,0,0,0,0],4,[0,0,0,0,0,0,0,0,0,0,9,0],["TarasBandura"],9,[]],
  ["Luhar",9,[3,2,2,1,0,1,0,0,0,0],3,[0,0,0,0,0,0,0,9,0,0,0,0],["magiclopata","bibizyaka","TarasBandura","Stepanchik","Pivnoi"],9,[]],
  ["cvasinski",8,[1,3,1,1,0,2,0,0,0,0],5,[0,0,0,0,0,6,1,1,0,0,0,0],["melteshonok","bugumol","bibizyaka","Stepanchik","BublkJpeg"],8,[]],
  ["Sam",8,[3,2,1,1,0,0,0,0,1,0],3,[0,0,0,0,8,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","bibizyaka","Ital","Grizla"],8,[]],
  ["anchousx",7,[3,2,1,0,0,1,0,0,0,0],4,[0,0,0,0,0,0,0,7,0,0,0,0],["melteshonok","bibizyaka","TarasBandura","Stepanchik","Pivnoi"],7,[]],
  ["Bu1ik",7,[2,2,1,1,1,0,0,0,0,0],2,[0,0,0,0,0,0,0,7,0,0,0,0],["nazar","magiclopata","bugumol","Xima","TarasBandura","Stepanchik","Partner671Z","Grizla"],7,[]],
  ["breduk",6,[1,2,2,0,0,0,0,0,1,0],3,[0,0,0,0,4,0,0,0,0,2,0,0],["melteshonok","bibizyaka"],6,[]],
  ["Gybin",6,[2,2,0,1,1,0,0,0,0,0],2,[0,0,0,0,6,0,0,0,0,0,0,0],["rabotnik","melteshonok","bugumol","bibizyaka","Ital","Grizla"],6,[]],
  ["Ocherednoy_Unikum",6,[4,2,0,0,0,0,0,0,0,0],4,[0,0,0,0,0,0,0,0,0,4,2,0],["bugumol","bibizyaka","TarasBandura","Stepanchik","Pivnoi","BublkJpeg"],6,[]],
  ["Red",6,[2,1,1,1,0,0,0,1,0,0],3,[0,0,0,0,4,0,1,0,0,0,0,1],["rabotnik","bugumol","bibizyaka","Grizla","BublkJpeg"],6,[]],
  ["DAMIAN",5,[1,2,0,1,1,0,0,0,0,0],2,[0,0,0,0,5,0,0,0,0,0,0,0],["rabotnik","melteshonok","bugumol","bibizyaka","Ital","Gybin","Grizla","BublkJpeg"],5,[]],
  ["LoganVardan",5,[2,0,1,1,1,0,0,0,0,0],2,[0,0,0,0,0,0,0,0,5,0,0,0],["melteshonok","magiclopata","Pivnoi","Partner671Z","Grizla","Fenya"],5,[]],
  ["Rokzo",5,[2,1,0,1,0,0,1,0,0,0],2,[0,0,0,0,0,0,0,0,0,0,2,3],["magiclopata","dev1l","bugumol","Vasilievich","TarasBandura","Stepanchik","SleNdd","Pivnoi","Ital","BublkJpeg"],5,[]],
  ["Talon_Operative",5,[1,1,2,0,0,0,0,0,1,0],3,[0,0,0,0,3,0,0,0,0,2,0,0],["melteshonok","breduk","bibizyaka"],5,[]],
  ["Tankist",5,[1,1,1,1,0,1,0,0,0,0],3,[0,0,0,0,0,0,0,5,0,0,0,0],["magiclopata","bibizyaka","TarasBandura","Stepanchik","Pivnoi","NaOH","Luhar"],5,[]],
  ["aprok",4,[2,1,0,1,0,0,0,0,0,0],2,[0,0,0,4,0,0,0,0,0,0,0,0],["rabotnik","phantasmagoria","melteshonok","bibizyaka","Muse","Kentafarik","Ital","Grizla","CrystalTesseract","BublkJpeg"],4,[]],
  ["Astra",4,[4,0,0,0,0,0,0,0,0,0],4,[0,2,2,0,0,0,0,0,0,0,0,0],["bibizyaka","Grizla","Fox","BublkJpeg"],4,[4,7]],
  ["benis_ok",4,[1,2,1,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,4,0,0,0,0],["rabotnik","nazar","melteshonok","magiclopata","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","Pivnoi","Partner671Z","Luhar","Ital","Grizla","Bu1ik"],4,[]],
  ["Boginya_Kali",4,[1,1,0,1,0,0,0,1,0,0],2,[0,0,0,0,4,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","bibizyaka","Ital","Grizla","BublkJpeg","Apelcin165"],4,[]],
  ["DeadMeepo",4,[2,1,0,0,0,1,0,0,0,0],2,[0,0,0,0,0,0,0,0,0,0,4,0],["magiclopata","dev1l","bugumol","Vasilievich","TarasBandura","Stepanchik","SleNdd","Pivnoi","NaOH","Ital","BublkJpeg"],4,[]],
  ["ebalymbala",4,[2,2,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,4,0,0,0,0],["xh2o","phantasmagoria","melteshonok","bibizyaka","TarasBandura","Stepanchik","Pokel","Pivnoi","Partner671Z","Mityai_Odintsov","Ital","Grizla","BublkJpeg"],4,[]],
  ["Filechka",4,[2,2,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,4,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","bibizyaka","Ital","Grizla","Geomem","BublkJpeg","Apelcin165"],4,[]],
  ["Mark",4,[2,0,1,0,0,0,0,1,0,0],4,[0,0,0,0,0,0,3,1,0,0,0,0],["bugumol","bibizyaka","Stepanchik","BublkJpeg"],4,[]],
  ["Mityai_Odintsov",4,[2,2,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,4,0,0,0,0],["xh2o","phantasmagoria","melteshonok","ebalymbala","bibizyaka","TarasBandura","Stepanchik","Pokel","Pivnoi","Partner671Z","Ital","Grizla","BublkJpeg"],4,[]],
  ["MOTAY",4,[1,0,2,0,0,0,0,0,1,0],3,[0,0,0,1,3,0,0,0,0,0,0,0],["rabotnik","melteshonok","bibizyaka","Grizla"],4,[]],
  ["Muse",4,[2,1,0,1,0,0,0,0,0,0],2,[0,0,0,4,0,0,0,0,0,0,0,0],["rabotnik","phantasmagoria","melteshonok","bibizyaka","aprok","Kentafarik","Ital","Grizla","CrystalTesseract","BublkJpeg"],4,[]],
  ["OfficerKidala",4,[1,0,1,0,0,0,0,1,1,0],2,[0,0,0,0,4,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","gorshochek","bugumol","bibizyaka","Ital","Grizla","Dentcon","Apelcin165"],4,[]],
  ["YuYurik",4,[2,1,0,0,0,0,0,0,0,1],2,[4,0,0,0,0,0,0,0,0,0,0,0],["sergei_vynaev","rabotnik","melteshonok","bibizyaka","Grizla","BublkJpeg","Anarchy"],4,[]],
  ["zazak11",4,[1,2,0,1,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,4,0,0,0,0],["rabotnik","nazar","magiclopata","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","Partner671Z","NaOH","Luhar","Ital","Grizla","Bu1ik"],4,[]],
  ["Alesus_Menshyk",3,[1,1,0,0,0,1,0,0,0,0],2,[0,0,0,0,0,0,0,3,0,0,0,0],["mnenekogda","melteshonok","magiclopata","dimonius","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","NaOH","Geomem","BublkJpeg"],3,[]],
  ["AZAZIN1337",3,[1,1,0,0,0,0,0,0,1,0],1,[0,0,0,0,3,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","breduk","bibizyaka","Sentenza","Sam","LeBoneAde","KeshaValahomov","Kentafarik","Ital","Grizla","CrystalTesseract","BublkJpeg","Apelcin165"],3,[]],
  ["Bor",3,[1,1,0,0,0,0,0,0,0,1],2,[0,0,0,0,0,0,0,0,0,0,0,3],["rabotnik","david","bugumol","Vasilievich","TarasBandura","Stepanchik","SleNdd","Ital","Grizla"],3,[16,17]],
  ["Irymon",3,[1,2,0,0,0,0,0,0,0,0],3,[0,0,0,0,0,0,2,0,0,1,0,0],["magiclopata","bugumol","bibizyaka","TarasBandura","Stepanchik","SADLE"],3,[]],
  ["LeBoneAde",3,[1,1,0,0,0,0,0,0,1,0],1,[0,0,0,0,3,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","breduk","bibizyaka","Sentenza","Sam","KeshaValahomov","Kentafarik","Ital","Grizla","CrystalTesseract","BublkJpeg","Apelcin165","AZAZIN1337"],3,[]],
  ["nikita2009",3,[1,1,0,0,0,0,1,0,0,0],1,[0,0,0,0,0,0,3,0,0,0,0,0],["sol_evoy","rabotnik","magiclopata","haruspex00","dimonius","bugumol","bibizyaka","TarasBandura","Stepanchik","SADLE","Ital","HeaveN","Grizla","Geomem","BublkJpeg"],3,[]],
  ["O2LA",3,[1,1,0,0,0,1,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,3,0,0],["magiclopata","david","bugumol","Vasilievich","TarasBandura","Stepanchik","SleNdd","Pivnoi","Partner671Z","BublkJpeg"],3,[]],
  ["Sentenza",3,[1,1,0,0,0,0,0,0,1,0],1,[0,0,0,0,3,0,0,0,0,0,0,0],["sol_evoy","rabotnik","melteshonok","bugumol","breduk","bibizyaka","Sam","LeBoneAde","KeshaValahomov","Kentafarik","Ital","Grizla","CrystalTesseract","BublkJpeg","Apelcin165","AZAZIN1337"],3,[]],
  ["Utkanov",3,[2,1,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,3,0,0,0,0],["sol_evoy","nazar","melteshonok","magiclopata","bugumol","bibizyaka","anchousx","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","NaOH","Luhar"],3,[]],
  ["Virus",3,[1,1,0,0,0,0,1,0,0,0],1,[0,0,0,0,0,0,3,0,0,0,0,0],["rabotnik","melteshonok","magiclopata","bugumol","bibizyaka","TarasBandura","Stepanchik","Partner671Z","NaOH","Ital","HeaveN","Grizla"],3,[4]],
  ["Alisa",2,[2,0,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,2,0,0,0,0],["phantasmagoria","nazar","mnenekogda","melteshonok","magiclopata","dimonius","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","NaOH","Geomem","BublkJpeg"],2,[7]],
  ["Artorias",2,[2,0,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,0,0,0,0,2],["dev1l","david","bugumol","bibizyaka","Vasilievich","TarasBandura","Stepanchik","SADLE","Pivnoi","NaOH","Ital","Grizla","BublkJpeg"],2,[7]],
  ["Bag",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,2,0,0,0,0,0,0,0,0,0],["rabotnik","phantasmagoria","melteshonok","gorshochek","dev1l","bibizyaka","baunti","Ital","Grizla","Geomem","BublkJpeg"],2,[]],
  ["bublik_voronin",2,[1,1,0,0,0,0,0,0,0,0],1,[0,2,0,0,0,0,0,0,0,0,0,0],["rabotnik","melteshonok","dev1l","bibizyaka","KeshaValahomov","Geomem","Fox","BublkJpeg","Anarchy"],2,[]],
  ["CHUNJI",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,2,0,0,0,0,0,0,0],["sol_evoy","rabotnik","phantasmagoria","mnenekogda","melteshonok","bugumol","breduk","bibizyaka","Sentenza","Sam","RICARD","LeBoneAde","KeshaValahomov","Kentafarik","Ital","Grizla","Geomem","CrystalTesseract","BublkJpeg","Boginya_Kali","Apelcin165","AZAZIN1337"],2,[]],
  ["Foma",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,2,0,0,0],["xh2o","rabotnik","phantasmagoria","melteshonok","magiclopata","dev1l","bugumol","bibizyaka","Vasilievich","TarasBandura","Stepanchik","SADLE","Pivnoi","Partner671Z","PakPak","Ital","Grizla","Geomem","Fenya","BublkJpeg"],2,[]],
  ["Kudasai",2,[1,0,0,0,0,0,0,1,0,0],1,[0,0,0,2,0,0,0,0,0,0,0,0],["rabotnik","phantasmagoria","mnenekogda","melteshonok","bibizyaka","Ital","Grizla","Fox","BublkJpeg","Apelcin165"],2,[]],
  ["Miero",2,[1,0,0,1,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,2,0,0],["mnenekogda","melteshonok","dev1l","bugumol","bibizyaka","Verum","Stepanchik","SleNdd","Pivnoi","NaOH","BublkJpeg"],2,[]],
  ["NancyBash",2,[0,1,0,1,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,2,0,0,0,0],["zazak11","rabotnik","nazar","magiclopata","gorshochek","dev1l","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","Partner671Z","NaOH","Luhar","Ital","HeaveN","Grizla","Bu1ik"],2,[]],
  ["q43rusAKA",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,2,0,0,0,0],["rabotnik","nazar","mnenekogda","melteshonok","magiclopata","dimonius","bugumol","bibizyaka","Xima","TarasBandura","Stepanchik","SADLE","Pivnoi","PakPak","NaOH","Ital","Geomem","BublkJpeg"],2,[]],
  ["RICARD",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,2,0,0,0,0,0,0,0],["sol_evoy","rabotnik","phantasmagoria","mnenekogda","melteshonok","bugumol","breduk","bibizyaka","Sentenza","Sam","LeBoneAde","KeshaValahomov","Kentafarik","Ital","Grizla","Geomem","CrystalTesseract","CHUNJI","BublkJpeg","Boginya_Kali","Apelcin165","AZAZIN1337"],2,[]],
  ["saltuha_s_garaja",2,[1,1,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,2,0,0,0,0],["xh2o","phantasmagoria","melteshonok","ebalymbala","bibizyaka","anchousx","TarasBandura","Stepanchik","SADLE","Pokel","Pivnoi","Partner671Z","Mityai_Odintsov","Ital","Grizla","Geomem","BublkJpeg"],2,[]],
  ["senfaska",2,[1,1,0,0,0,0,0,0,0,0],1,[2,0,0,0,0,0,0,0,0,0,0,0],["sergei_vynaev","rabotnik","melteshonok","bibizyaka","YuYurik","KeshaValahomov","Grizla","BublkJpeg","Anarchy"],2,[]],
  ["Sn1t4",2,[2,0,0,0,0,0,0,0,0,0],2,[0,0,0,0,0,0,0,0,0,0,0,2],["magiclopata","dev1l","david","bugumol","bibizyaka","Vasilievich","TarasBandura","Stepanchik","SleNdd","SADLE","Pivnoi","Ital","Grizla","BublkJpeg"],2,[7]],
  ["talibslvt",2,[0,1,1,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,0,2,0],["rabotnik","melteshonok","magiclopata","david","bugumol","bibizyaka","TarasBandura","Stepanchik","Pokel","Pivnoi","BublkJpeg","Agoichi"],2,[]],
  ["vegameta",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,2,0,0,0],["xh2o","rabotnik","melteshonok","magiclopata","bugumol","bibizyaka","Vasilievich","SADLE","Pivnoi","Partner671Z","PakPak","Ital","Grizla","Fenya","BublkJpeg"],2,[]],
  ["Verum",2,[1,0,0,1,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,2,0,0],["mnenekogda","melteshonok","dev1l","bugumol","bibizyaka","Stepanchik","SleNdd","Pivnoi","NaOH","Miero","BublkJpeg"],2,[]],
  ["VOEVODA",2,[1,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,2,0,0,0,0,0],["sol_evoy","rabotnik","nikita2009","magiclopata","haruspex00","dimonius","bugumol","bibizyaka","TarasBandura","Stepanchik","SADLE","NaOH","KeshaValahomov","Ital","HeaveN","Grizla","Geomem","BublkJpeg"],2,[]],
  ["AssaultMachine",1,[0,0,0,1,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["babypunk",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,1,0,0,0,0,0,0],[],0,[7,8]],
  ["Danya_Shurupov",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["Eugene",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["Fond_Mancho",1,[0,0,1,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["gylshat_mamonov",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,0,1,0],[],0,[7,8]],
  ["HotelHyazbin",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,1,0,0,0,0,0,0,0,0,0],[],0,[4,7,8]],
  ["Ivan",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,1,0,0,0,0,0],[],0,[7,8]],
  ["Kostyum_Zhenshini_Koshki",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,0,1,0],[],0,[7,8]],
  ["mortis",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,1,0,0,0,0,0,0,0,0],[],0,[7,8]],
  ["mrphnclps",1,[0,0,0,1,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["mxshka",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,1,0,0,0,0,0,0,0,0,0],[],0,[7,8]],
  ["Pablo671",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,1,0,0,0,0,0,0,0],[],0,[7,8]],
  ["Petr_Druzhkov",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,1,0,0,0,0,0,0,0,0],[],0,[7,8]],
  ["PTRVCH",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,0,0,0,1],[],0,[7,8]],
  ["Rekunami",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,1,0,0,0,0,0,0,0],[],0,[7,8]],
  ["Shilov",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,1,0,0,0,0,0,0,0,0],[],0,[4,7,8]],
  ["Shmatko",1,[0,1,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["tikirogiro",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,1,0,0,0],[],0,[7,8]],
  ["Verblyde",1,[0,0,1,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["VindiFindi",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,1,0,0,0,0],[],0,[7,8]],
  ["Zeleniy_Ejik",1,[1,0,0,0,0,0,0,0,0,0],1,[0,0,0,0,0,0,0,0,1,0,0,0],[],0,[7,8]]
];

const personalOnly = [["Irmos",24,[11,7,0,2,0,3,1,0,0,0],11,[0,0,0,0,0,0,0,0,5,6,7,6],["bugumol","Sranych"],24,[]],["Lampyridae",133,[47,29,19,12,6,8,5,2,3,2],53,[9,10,13,14,13,13,12,16,11,10,5,7],["bibizyaka"],126,[]],["Rumyn",62,[20,15,7,5,1,5,5,3,1,0],28,[1,0,6,8,4,8,12,8,0,7,4,4],["bibizyaka","Sranych"],61,[]],["Septima",10,[3,2,2,1,0,0,0,1,1,0],5,[0,1,0,4,5,0,0,0,0,0,0,0],["rabotnik","melteshonok","bibizyaka","Sranych"],10,[]],["Sranych",139,[45,29,23,10,9,8,6,3,3,3],52,[9,11,13,14,8,12,12,12,12,12,12,12],["bibizyaka"],124,[]]];

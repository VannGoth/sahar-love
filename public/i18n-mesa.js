// Sahar — textos del mahjong, los juegos persas, «Hoy juntos» y el botón grande.
// Una línea por texto, en el orden de KEYS, en los 11 idiomas. «¶» = salto de línea.
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('./i18n.js') : root.SaharI18n;
  const KEYS = `mahjongTitle mahjongIntro mahjongHow mjsTitle takhtTitle takhtIntro takhtHow pasurTitle pasurIntro pasurHow
    doozTitle doozIntro doozHow secMahjong secPersian secClassic howTo mjWall mjDraw mjPass mjPick mjWaits
    mjHu mjTheirs mjFan.self mjFan.closed mjFan.last mjFan.seven mjFan.pongs mjFan.chows mjFan.dragon mjFan.wind
    mjFan.kong mjFan.half mjFan.full mjFan.honors rsn.mjSelf rsn.mjRon rsn.mjWall rsn.mars rsn.off rsn.dzQuiet
    tkRoll tkUndo tkPassMe tkPassP tkPip tkBar tkOff psTake psSur psWon psDeck psL.clubs psL.aces psL.jacks
    psL.two psL.ten psL.sur psL.total dzPlace dzMove dzRem dzHand mjsLeft hubTitle hubWaiting hubNext hubAll
    hubAllSub hubBell hubDaily hubWeekly hubGames hubMore actTouch stMe stP stDone ringTitle ringBtnWait
    ringBtnDone ringAny ringWait ringWaitAny ringDone ringDoneAny ringSent ringSentNoPush ringGo ringLater
    ringGoPush ringLaterPush ringNoReply nudgePush mjsIntro mjsHow pairsGot mjsTurn memoIntro memoHow mjsHint
    mjsMixed mjsPts`.split(/\s+/);
  const RAW = {
    es: `Mahjong
Mahjong de verdad para dos, con las 136 fichas. Junta cuatro tríos o escaleras y una pareja. Ganar: +5 puntos.
Tienes 13 fichas. En tu turno robas una del muro y descartas otra.¶Escalera: tres números seguidos del mismo palo. Trío (pong): tres iguales. Kong: cuatro iguales.¶Si te sirve la ficha que descartó tu pareja, puedes tomarla en vez de robar.¶Gana quien complete cuatro grupos y una pareja (o siete parejas). Entonces toca «¡Mahjong!».
Torre de mahjong
Takhte Nard
El backgammon persa, el juego de mesa de las casas de Irán. Ganar: +3 puntos; mars: +6.
Tira los dados y avanza tus fichas hacia tu casa (abajo a la derecha).¶No puedes caer donde haya dos o más fichas del otro. Si hay una sola, la comes y vuelve a empezar desde la barra.¶Con dobles juegas cuatro veces.¶Con todas en casa, empieza a sacarlas. Si sacas todas antes de que el otro saque una, es mars: vale doble.
Pasur
El juego de cartas de las tardes en familia en Irán: suma once. Ganar: +4 puntos.
Juega una carta y llévate las de la mesa que sumen 11 con ella (As = 1).¶La reina se lleva una reina; el rey, un rey; la jota se lleva todo menos reyes y reinas.¶Sur: si dejas la mesa vacía sin usar jota, +5.¶Al final: 7 o más tréboles 7, cada As 1, cada jota 1, 2 de tréboles 2, 10 de diamantes 3.
Dooz
El tres en línea persa, con nueve fichas. Haz una línea de tres y quita una ficha. Ganar: +3 puntos.
Primero ponen las nueve fichas por turnos. Después se mueven a un punto vecino.¶Cada vez que haces una línea de tres (dooz), quitas una ficha del otro que no esté en línea.¶Con tres fichas puedes saltar a cualquier punto. Pierde quien se queda con dos o sin movimientos.
🀄 Mahjong
🌹 Juegos persas
🔴 Clásicos
Cómo se juega
Quedan {n} en el muro
Robar del muro
Pasar
Elige una ficha y tócala otra vez para descartarla
Te falta:
¡Mahjong!
{p} descartó:
Robada por ti
Mano cerrada
Última ficha
Siete parejas
Todo tríos
Todo escaleras
Dragones
Tu viento
Kong
Un palo y honores
Un solo palo
Solo honores
Mahjong con ficha robada
Mahjong con el descarte
Se acabó el muro
¡Mars! Vale doble
Todas las fichas fuera
60 jugadas sin líneas
Tirar los dados
Deshacer
No podías mover: pasó el turno
{p} no podía mover
Por recorrer: tú {a} · {p} {b}
Primero mete la ficha de la barra
Sacar
Elige qué cartas te llevas
¡Sur! +5
Cartas: tú {a} · {p} {b}
Mazo: {n}
7 o más tréboles
Ases
Jotas
2 de tréboles
10 de diamantes
Sur
Total
Pon una ficha
Mueve una ficha
¡Dooz! Quita una ficha de {p}
Por poner: tú {a} · {p} {b}
Quedan {n}
Hoy juntos
¡{p} te espera!
Te falta
¡Todo completado!
No queda nada pendiente. Lo hicieron juntos 💞
Avisarle a {p}
Cada día
Esta semana
Partidas abiertas
Ver todo
Mandar un toque
Te toca
Falta {p}
Hecho
¿Qué le digo a {p}?
Te estoy esperando
Ya terminé
En general
{p} te está esperando: {g}
{p} te está esperando en la app
{p} terminó: {g}
{p} ya terminó su parte
Aviso enviado a {p}
Guardado: {p} lo verá al abrir la app
¡Voy ahora!
En un rato
¡{p} ya viene!
{p} viene en un rato
Aviso enviado, aún sin respuesta
{p} te espera: {g}
Una torre para los dos: por turnos, quita 3 parejas de fichas libres. Gana quien sume más puntos: +3 puntos.
Una ficha está libre si no tiene otra encima y tiene un lado despejado.¶En tu turno quitas tres parejas iguales; después le toca a tu pareja.¶Piensa qué destapas: se lo dejas al otro. Si no quedan parejas, se mezclan solas.¶Flores y estaciones 3 puntos, vientos y dragones 2, las demás 1.
Parejas: tú {a} · {p} {b}
Parejas que te quedan este turno: {n}
Sus fotos, boca abajo. Por turnos, destapa dos: si son iguales te las quedas y sigues. Ganar: +2 puntos.
Toca dos cartas. Si coinciden, son tuyas y juegas otra vez.¶Si no, le toca a tu pareja, que también las ve. ¡A recordar!¶Gana quien junte más parejas.
Pista
Se mezclaron las fichas: no quedaban parejas
Puntos: tú {a} · {p} {b}`,
    en: `Mahjong
Real mahjong for two, with all 136 tiles. Collect four triplets or runs and a pair. Win: +5 points.
You hold 13 tiles. On your turn you draw one from the wall and discard one.¶Run (chow): three numbers in a row in one suit. Triplet (pong): three alike. Kong: four alike.¶If your partner's discard helps you, take it instead of drawing.¶Complete four groups and a pair (or seven pairs), then tap “Mahjong!”.
Mahjong tower
Takhte Nard
Persian backgammon, the board game of Iranian homes. Win: +3 points; mars: +6.
Roll the dice and move your checkers towards your home (bottom right).¶You can't land where the other has two or more checkers. A single one is hit and starts again from the bar.¶Doubles are played four times.¶Once all are home, bear them off. If you finish before the other bears off any, it is mars: double.
Pasur
The card game of Iranian family evenings: make eleven. Win: +4 points.
Play a card and take table cards that add up to 11 with it (Ace = 1).¶A queen takes a queen, a king takes a king, a jack takes everything except kings and queens.¶Sur: clear the table without a jack, +5.¶At the end: 7+ clubs 7, each ace 1, each jack 1, 2 of clubs 2, 10 of diamonds 3.
Dooz
The Persian nine-piece mill game. Make a line of three and remove a piece. Win: +3 points.
First you take turns placing nine pieces. Then move to a neighbouring point.¶Every line of three (dooz) removes one of the other's pieces that isn't in a line.¶With three pieces left you may jump anywhere. Whoever has two left or can't move loses.
🀄 Mahjong
🌹 Persian games
🔴 Classics
How to play
{n} left in the wall
Draw from the wall
Pass
Choose a tile and tap it again to discard it
You need:
Mahjong!
{p} discarded:
Self-drawn
Closed hand
Last tile
Seven pairs
All triplets
All runs
Dragons
Your wind
Kong
One suit and honours
One suit only
All honours
Mahjong by self-draw
Mahjong on a discard
The wall ran out
Mars! Counts double
All checkers off
60 moves without lines
Roll the dice
Undo
You couldn't move: turn passed
{p} couldn't move
Left to go: you {a} · {p} {b}
Bring in the checker on the bar first
Bear off
Choose which cards to take
Sur! +5
Cards: you {a} · {p} {b}
Deck: {n}
7 or more clubs
Aces
Jacks
2 of clubs
10 of diamonds
Sur
Total
Place a piece
Move a piece
Dooz! Remove one of {p}'s pieces
To place: you {a} · {p} {b}
{n} left
Today together
{p} is waiting for you!
Still to do
All done!
Nothing left to do. You did it together 💞
Notify {p}
Every day
This week
Open games
See all
Send a touch
Your turn
Waiting for {p}
Done
What should I tell {p}?
I'm waiting for you
I finished
In general
{p} is waiting for you: {g}
{p} is waiting for you in the app
{p} finished: {g}
{p} has finished
Notification sent to {p}
Saved: {p} will see it on opening the app
Coming now!
In a while
{p} is on the way!
{p} will come in a while
Notification sent, no reply yet
{p} is waiting for you: {g}
One tower for both: take turns removing 3 pairs of free tiles. Most points wins: +3 points.
A tile is free if nothing is on top and one side is open.¶On your turn remove three matching pairs, then it is your partner’s turn.¶Mind what you uncover: it is there for the other. With no pairs left, the tiles shuffle themselves.¶Flowers and seasons 3 points, winds and dragons 2, the rest 1.
Pairs: you {a} · {p} {b}
Pairs left this turn: {n}
Your photos, face down. Take turns turning two: if they match you keep them and go on. Win: +2 points.
Tap two cards. If they match, they are yours and you play again.¶If not, it is your partner’s turn, and they saw them too. Remember!¶Most pairs wins.
Hint
Tiles were shuffled: no pairs were left
Points: you {a} · {p} {b}`,
    de: `Mahjong
Echtes Mahjong für zwei mit allen 136 Steinen. Sammle vier Drillinge oder Folgen und ein Paar. Sieg: +5 Punkte.
Du hast 13 Steine. In deinem Zug ziehst du einen von der Mauer und legst einen ab.¶Folge (Chow): drei aufeinanderfolgende Zahlen einer Farbe. Drilling (Pong): drei gleiche. Kong: vier gleiche.¶Passt dir der abgelegte Stein, nimm ihn, statt zu ziehen.¶Mit vier Gruppen und einem Paar (oder sieben Paaren) tippst du auf „Mahjong!“.
Mahjong-Turm
Takhte Nard
Persisches Backgammon, das Brettspiel iranischer Familien. Sieg: +3 Punkte, Mars: +6.
Würfle und ziehe deine Steine in dein Haus (unten rechts).¶Wo zwei oder mehr gegnerische Steine liegen, darfst du nicht landen. Ein einzelner wird geschlagen und beginnt neu auf der Bar.¶Ein Pasch wird viermal gespielt.¶Sind alle im Haus, würfelst du sie hinaus. Bist du fertig, bevor der andere einen draußen hat, ist es Mars und zählt doppelt.
Pasur
Das Kartenspiel iranischer Familienabende: Bilde elf. Sieg: +4 Punkte.
Spiel eine Karte und nimm Tischkarten, die mit ihr 11 ergeben (Ass = 1).¶Dame nimmt Dame, König nimmt König, der Bube nimmt alles außer Königen und Damen.¶Sur: den Tisch ohne Buben leeren, +5.¶Am Ende: ab 7 Kreuz 7, jedes Ass 1, jeder Bube 1, Kreuz 2 zählt 2, Karo 10 zählt 3.
Dooz
Das persische Mühlespiel mit neun Steinen. Bilde eine Dreierreihe und nimm einen Stein weg. Sieg: +3 Punkte.
Zuerst setzt ihr abwechselnd neun Steine. Danach zieht ihr auf einen Nachbarpunkt.¶Für jede Dreierreihe (Dooz) nimmst du einen Stein weg, der in keiner Reihe liegt.¶Mit drei Steinen darfst du springen. Wer nur noch zwei hat oder nicht ziehen kann, verliert.
🀄 Mahjong
🌹 Persische Spiele
🔴 Klassiker
So wird gespielt
Noch {n} in der Mauer
Von der Mauer ziehen
Passen
Wähle einen Stein und tippe ihn noch einmal an, um ihn abzulegen
Dir fehlt:
Mahjong!
{p} hat abgelegt:
Selbst gezogen
Verdeckte Hand
Letzter Stein
Sieben Paare
Nur Drillinge
Nur Folgen
Drachen
Dein Wind
Kong
Eine Farbe und Bilder
Nur eine Farbe
Nur Bilder
Mahjong, selbst gezogen
Mahjong mit abgelegtem Stein
Die Mauer ist leer
Mars! Zählt doppelt
Alle Steine draußen
60 Züge ohne Reihe
Würfeln
Zurücknehmen
Kein Zug möglich: Du musstest aussetzen
{p} konnte nicht ziehen
Noch zu gehen: du {a} · {p} {b}
Bring zuerst den Stein von der Bar ins Spiel
Hinaus
Wähle, welche Karten du nimmst
Sur! +5
Karten: du {a} · {p} {b}
Stapel: {n}
7 oder mehr Kreuz
Asse
Buben
Kreuz 2
Karo 10
Sur
Gesamt
Setze einen Stein
Ziehe einen Stein
Dooz! Nimm einen Stein von {p} weg
Noch zu setzen: du {a} · {p} {b}
Noch {n}
Heute zusammen
{p} wartet auf dich!
Das fehlt noch
Alles geschafft!
Nichts mehr offen. Ihr habt es zusammen geschafft 💞
{p} Bescheid geben
Jeden Tag
Diese Woche
Offene Partien
Alles ansehen
Einen Touch senden
Du bist dran
{p} fehlt noch
Erledigt
Was soll ich {p} sagen?
Ich warte auf dich
Ich bin fertig
Allgemein
{p} wartet auf dich: {g}
{p} wartet in der App auf dich
{p} ist fertig mit: {g}
{p} ist fertig
Nachricht an {p} gesendet
Gespeichert: {p} sieht es beim Öffnen der App
Ich komme!
Etwas später
{p} kommt gleich!
{p} kommt etwas später
Nachricht gesendet, noch keine Antwort
{p} wartet auf dich: {g}
Ein Turm für beide: Nehmt abwechselnd 3 Paare freier Steine weg. Die meisten Punkte gewinnen: +3 Punkte.
Ein Stein ist frei, wenn nichts darauf liegt und eine Seite offen ist.¶In deinem Zug nimmst du drei gleiche Paare, dann ist der andere dran.¶Achte darauf, was du freilegst. Gibt es keine Paare mehr, wird automatisch gemischt.¶Blumen und Jahreszeiten 3 Punkte, Winde und Drachen 2, der Rest 1.
Paare: du {a} · {p} {b}
Noch Paare in diesem Zug: {n}
Eure Fotos, verdeckt. Deckt abwechselnd zwei auf: Passen sie, behältst du sie und machst weiter. Sieg: +2 Punkte.
Tippe zwei Karten an. Passen sie, gehören sie dir und du spielst weiter.¶Wenn nicht, ist der andere dran und hat sie auch gesehen. Merken!¶Die meisten Paare gewinnen.
Tipp
Neu gemischt: Es gab keine Paare mehr
Punkte: du {a} · {p} {b}`,
    fa: `ماهجونگ
ماهجونگ واقعی دو نفره با هر ۱۳۶ مهره. چهار سه‌تایی یا ردیف و یک جفت جمع کن. برد: ۵+ امتیاز.
۱۳ مهره داری. در نوبتت یکی از دیوار برمی‌داری و یکی می‌اندازی.¶ردیف (چاو): سه عدد پشت سر هم از یک خال. سه‌تایی (پونگ): سه مهره‌ی یکسان. کونگ: چهار مهره‌ی یکسان.¶اگر مهره‌ای که عشقت انداخت به کارت می‌آید، به جای کشیدن آن را بردار.¶با چهار گروه و یک جفت (یا هفت جفت) روی «ماهجونگ!» بزن.
برج ماهجونگ
تخته نرد
تخته نرد خودمان، بازی خانه‌های ایران. برد: ۳+ امتیاز، مارس: ۶+.
تاس بریز و مهره‌هایت را به سمت خانه‌ات (پایین راست) ببر.¶جایی که حریف دو مهره یا بیشتر دارد نمی‌توانی بنشینی. مهره‌ی تک را می‌زنی و باید از نو وارد شود.¶جفت را چهار بار بازی می‌کنی.¶وقتی همه در خانه بودند، بیرونشان ببر. اگر حریف هنوز هیچ مهره‌ای بیرون نبرده باشد، مارس است و دو برابر حساب می‌شود.
پاسور (چهار برگ)
بازی ورق شب‌های خانوادگی: یازده بساز. برد: ۴+ امتیاز.
یک ورق بازی کن و ورق‌هایی را که با آن یازده می‌شوند بردار (آس = ۱).¶بی‌بی با بی‌بی، شاه با شاه؛ سرباز همه را جز شاه و بی‌بی برمی‌دارد.¶سور: زمین را بدون سرباز خالی کن، ۵+.¶در پایان: ۷ خاج یا بیشتر ۷، هر آس ۱، هر سرباز ۱، دوی خاج ۲، ده خشت ۳.
دوز
دوز نه‌مهره‌ای ایرانی. سه تا را در یک خط کن و یک مهره بردار. برد: ۳+ امتیاز.
اول نوبتی نه مهره می‌چینید. بعد به نقطه‌ی کناری حرکت می‌کنید.¶با هر دوز، یک مهره‌ی حریف را که در خط نیست برمی‌داری.¶با سه مهره می‌توانی هر جا بپری. هر کس دو مهره داشته باشد یا نتواند حرکت کند می‌بازد.
🀄 ماهجونگ
🌹 بازی‌های ایرانی
🔴 کلاسیک
روش بازی
{n} مهره در دیوار مانده
کشیدن از دیوار
رد
یک مهره را انتخاب کن و دوباره بزن تا بیندازی
این را لازم داری:
ماهجونگ!
{p} این را انداخت:
خودت کشیدی
دست بسته
آخرین مهره
هفت جفت
همه سه‌تایی
همه ردیف
اژدها
باد تو
کونگ
یک خال و افتخارات
فقط یک خال
فقط افتخارات
ماهجونگ با مهره‌ی کشیده
ماهجونگ با مهره‌ی انداخته
دیوار تمام شد
مارس! دو برابر
همه‌ی مهره‌ها بیرون رفتند
۶۰ حرکت بدون دوز
تاس بریز
برگرداندن
نمی‌توانستی حرکت کنی: نوبت رد شد
{p} نمی‌توانست حرکت کند
مانده: تو {a} · {p} {b}
اول مهره‌ی زده‌شده را وارد کن
بیرون
انتخاب کن کدام ورق‌ها را برمی‌داری
سور! ۵+
ورق‌ها: تو {a} · {p} {b}
دسته: {n}
۷ خاج یا بیشتر
آس‌ها
سربازها
دوی خاج
ده خشت
سور
جمع
یک مهره بگذار
یک مهره را حرکت بده
دوز! یک مهره‌ی {p} را بردار
مانده برای چیدن: تو {a} · {p} {b}
{n} مانده
امروز با هم
{p} منتظر توست!
هنوز مانده
همه انجام شد!
هیچ کاری نمانده. با هم انجامش دادید 💞
خبر دادن به {p}
هر روز
این هفته
بازی‌های باز
دیدن همه
فرستادن یک لمس
نوبت توست
منتظر {p}
انجام شد
به {p} چه بگویم؟
منتظرت هستم
تمام کردم
کلی
{p} منتظر توست: {g}
{p} در برنامه منتظر توست
{p} تمام کرد: {g}
{p} کارش را تمام کرد
به {p} خبر داده شد
ذخیره شد: {p} با باز کردن برنامه می‌بیند
الان می‌آیم!
کمی بعد
{p} دارد می‌آید!
{p} کمی بعد می‌آید
خبر فرستاده شد، هنوز جوابی نیامده
{p} منتظر توست: {g}
یک برج برای هر دو: نوبتی ۳ جفت مهره‌ی آزاد بردارید. هر کس امتیاز بیشتری بگیرد می‌برد: ۳+ امتیاز.
مهره‌ای آزاد است که چیزی رویش نباشد و یک طرفش باز باشد.¶در نوبتت سه جفت یکسان برمی‌داری، بعد نوبت عشقت است.¶حواست باشد چه چیزی را باز می‌کنی. اگر جفتی نماند، مهره‌ها خودشان بر می‌خورند.¶گل‌ها و فصل‌ها ۳ امتیاز، بادها و اژدهاها ۲، بقیه ۱.
جفت‌ها: تو {a} · {p} {b}
جفت‌های مانده در این نوبت: {n}
عکس‌هایتان، پشت و رو. نوبتی دو تا را برگردانید: اگر یکسان بودند مال توست و ادامه می‌دهی. برد: ۲+ امتیاز.
دو کارت را لمس کن. اگر یکسان بودند مال توست و دوباره بازی می‌کنی.¶اگر نه، نوبت عشقت است که آن‌ها را هم دیده. به خاطر بسپار!¶هر کس جفت بیشتری داشته باشد می‌برد.
راهنمایی
جفتی نمانده بود: مهره‌ها بر خوردند
امتیاز: تو {a} · {p} {b}`,
    tr: `Mahjong
136 taşın tamamıyla iki kişilik gerçek mahjong. Dört üçlü ya da sıra ve bir çift topla. Kazanmak: +5 puan.
13 taşın var. Sıranda duvardan bir taş çeker, bir taş atarsın.¶Sıra (chow): aynı türden ardışık üç sayı. Üçlü (pong): üç aynı taş. Kong: dört aynı taş.¶Sevgilinin attığı taş işine yararsa çekmek yerine onu al.¶Dört grup ve bir çift (ya da yedi çift) tamamlanınca “Mahjong!”a dokun.
Mahjong kulesi
Takhte Nard
İran tavlası, İran evlerinin oyunu. Kazanmak: +3 puan; mars: +6.
Zarları at ve pullarını evine (sağ alt) götür.¶Rakibin iki ya da daha çok pulu olan yere giremezsin. Tek pulu kırarsın, o da bardan yeniden başlar.¶Çift gelirse dört kez oynarsın.¶Hepsi evdeyken topla. Rakip hiç toplayamadan bitirirsen mars olur: iki kat.
Pasur
İran’da aile akşamlarının kâğıt oyunu: on bir yap. Kazanmak: +4 puan.
Bir kart oyna ve onunla 11 eden kartları al (As = 1).¶Kız kızı, papaz papazı alır; vale, kız ve papaz dışında her şeyi alır.¶Sur: masayı valesiz boşaltmak, +5.¶Sonda: 7+ sinek 7, her as 1, her vale 1, sinek ikilisi 2, karo onlusu 3.
Dooz
Dokuz taşlı İran oyunu. Üçlü çizgi yap, bir taş al. Kazanmak: +3 puan.
Önce sırayla dokuz taş koyulur. Sonra komşu noktaya hareket edilir.¶Her üçlü çizgide (dooz) rakibin çizgide olmayan bir taşını alırsın.¶Üç taşla istediğin yere atlarsın. İki taşı kalan ya da oynayamayan kaybeder.
🀄 Mahjong
🌹 İran oyunları
🔴 Klasikler
Nasıl oynanır
Duvarda {n} taş var
Duvardan çek
Pas
Bir taş seç ve atmak için tekrar dokun
Gereken:
Mahjong!
{p} şunu attı:
Kendin çektin
Kapalı el
Son taş
Yedi çift
Hep üçlü
Hep sıra
Ejderhalar
Senin rüzgârın
Kong
Tek tür ve onurlar
Tek tür
Hep onur
Çekilen taşla mahjong
Atılan taşla mahjong
Duvar bitti
Mars! İki kat
Tüm pullar toplandı
60 hamle çizgisiz
Zarları at
Geri al
Oynayamadın: sıra geçti
{p} oynayamadı
Kalan yol: sen {a} · {p} {b}
Önce bardaki pulu sok
Topla
Hangi kartları alacağını seç
Sur! +5
Kartlar: sen {a} · {p} {b}
Deste: {n}
7 ya da daha çok sinek
Aslar
Valeler
Sinek ikilisi
Karo onlusu
Sur
Toplam
Bir taş koy
Bir taş oynat
Dooz! {p} taşlarından birini al
Koyulacak: sen {a} · {p} {b}
{n} kaldı
Bugün birlikte
{p} seni bekliyor!
Kalanlar
Hepsi tamam!
Yapılacak bir şey kalmadı. Birlikte başardınız 💞
{p} için bildirim
Her gün
Bu hafta
Açık oyunlar
Hepsini gör
Dokunuş gönder
Sıra sende
{p} bekleniyor
Tamam
{p} ne duysun?
Seni bekliyorum
Bitirdim
Genel
{p} seni bekliyor: {g}
{p} seni uygulamada bekliyor
{p} bitirdi: {g}
{p} kendi kısmını bitirdi
{p} için bildirim gönderildi
Kaydedildi: {p} uygulamayı açınca görecek
Hemen geliyorum!
Birazdan
{p} geliyor!
{p} birazdan gelecek
Bildirim gönderildi, henüz yanıt yok
{p} seni bekliyor: {g}
İkiniz için tek kule: sırayla 3 çift boş taş alın. En çok puan kazanır: +3 puan.
Üstünde taş olmayan ve bir yanı açık olan taş boştur.¶Sıranda üç aynı çift alırsın, sonra sıra sevgilinde.¶Neyi açtığına dikkat et. Çift kalmazsa taşlar kendiliğinden karışır.¶Çiçekler ve mevsimler 3 puan, rüzgârlar ve ejderhalar 2, diğerleri 1.
Çiftler: sen {a} · {p} {b}
Bu turda kalan çift: {n}
Fotoğraflarınız kapalı. Sırayla iki tane açın: aynıysa senindir ve devam edersin. Kazanmak: +2 puan.
İki karta dokun. Aynıysa senin olur ve yine oynarsın.¶Değilse sıra sevgilinde, o da gördü. Aklında tut!¶En çok çift kazanır.
İpucu
Çift kalmamıştı: taşlar karıştırıldı
Puan: sen {a} · {p} {b}`,
    ru: `Маджонг
Настоящий маджонг для двоих, все 136 костей. Собери четыре тройки или ряда и пару. Победа: +5 очков.
У тебя 13 костей. В свой ход берёшь одну из стены и сбрасываешь одну.¶Ряд (чоу): три числа подряд одной масти. Тройка (понг): три одинаковые. Конг: четыре одинаковые.¶Если сброшенная кость подходит, возьми её вместо кости из стены.¶Собрав четыре группы и пару (или семь пар), нажми «Маджонг!».
Башня маджонг
Тахте нард
Персидские нарды, игра иранских домов. Победа: +3 очка, марс: +6.
Брось кости и веди шашки в свой дом (справа внизу).¶Нельзя встать туда, где две и больше чужих шашек. Одиночную бьёшь, и она начинает с бара.¶Дубль играется четыре раза.¶Когда все дома, выводи их. Если другой не вывел ни одной, это марс: вдвойне.
Пасур
Карточная игра иранских семейных вечеров: собери одиннадцать. Победа: +4 очка.
Сыграй карту и забери со стола те, что дают с ней 11 (туз = 1).¶Дама берёт даму, король короля, валет берёт всё, кроме королей и дам.¶Сур: очистить стол без валета, +5.¶В конце: от 7 треф 7, туз 1, валет 1, двойка треф 2, десятка бубен 3.
Дуз
Персидская игра на девять фишек. Собери линию из трёх и сними фишку. Победа: +3 очка.
Сначала по очереди ставите девять фишек. Потом ходите на соседнюю точку.¶За каждую линию (дуз) снимаешь чужую фишку не из линии.¶С тремя фишками можно прыгать куда угодно. Проигрывает тот, у кого две или нет ходов.
🀄 Маджонг
🌹 Персидские игры
🔴 Классика
Как играть
В стене осталось {n}
Взять из стены
Пас
Выбери кость и нажми ещё раз, чтобы сбросить
Нужно:
Маджонг!
{p} — сброс:
Своя кость
Закрытая рука
Последняя кость
Семь пар
Все тройки
Все ряды
Драконы
Твой ветер
Конг
Одна масть и козыри
Одна масть
Только козыри
Маджонг на своей кости
Маджонг на сбросе
Стена закончилась
Марс! Вдвойне
Все шашки выведены
60 ходов без линий
Бросить кости
Отменить
Ходов нет: ход перешёл
{p}: ходов не было
Осталось пройти: ты {a} · {p} {b}
Сначала введи шашку с бара
Вывести
Выбери, какие карты взять
Сур! +5
Карты: ты {a} · {p} {b}
Колода: {n}
7 и больше треф
Тузы
Валеты
Двойка треф
Десятка бубен
Сур
Итого
Поставь фишку
Сделай ход
Дуз! Сними фишку {p}
Поставить: ты {a} · {p} {b}
Осталось {n}
Сегодня вместе
{p} ждёт тебя!
Осталось
Всё сделано!
Ничего не осталось. Вы справились вместе 💞
Сообщить {p}
Каждый день
На этой неделе
Открытые партии
Показать всё
Отправить касание
Твоя очередь
Ждём {p}
Готово
Что передать {p}?
Я тебя жду
Я всё
В целом
{p} ждёт тебя: {g}
{p} ждёт тебя в приложении
{p} — готово: {g}
{p}: своя часть готова
Уведомление для {p} отправлено
Сохранено: {p} увидит в приложении
Иду!
Чуть позже
{p} уже идёт!
{p} придёт чуть позже
Отправлено, ответа пока нет
{p} ждёт тебя: {g}
Одна башня на двоих: по очереди снимайте 3 пары свободных костей. Больше очков — победа: +3 очка.
Кость свободна, если сверху ничего нет и открыта одна сторона.¶В свой ход снимаешь три одинаковые пары, потом ход другого.¶Смотри, что открываешь. Если пар нет, кости перемешаются сами.¶Цветы и сезоны 3 очка, ветры и драконы 2, остальные 1.
Пары: ты {a} · {p} {b}
Осталось пар в этом ходу: {n}
Ваши фото рубашкой вверх. По очереди открывайте по две: совпали — забираешь и продолжаешь. Победа: +2 очка.
Нажми две карты. Совпали — они твои, ходи ещё.¶Нет — ход другого, и карты видны обоим. Запоминай!¶Побеждает тот, у кого больше пар.
Подсказка
Пар не осталось: кости перемешаны
Очки: ты {a} · {p} {b}`,
    uk: `Маджонг
Справжній маджонг для двох, усі 136 кісток. Збери чотири трійки або ряди й пару. Перемога: +5 балів.
У тебе 13 кісток. У свій хід береш одну зі стіни й скидаєш одну.¶Ряд (чоу): три числа поспіль однієї масті. Трійка (понг): три однакові. Конг: чотири однакові.¶Якщо скинута кістка підходить, візьми її замість кістки зі стіни.¶Зібравши чотири групи й пару (або сім пар), натисни «Маджонг!».
Вежа маджонг
Тахте нард
Перські нарди, гра іранських домівок. Перемога: +3 бали, марс: +6.
Кинь кубики й веди шашки у свій дім (справа внизу).¶Не можна стати там, де дві чи більше чужих шашок. Одиночну б’єш, і вона починає з бару.¶Дубль грається чотири рази.¶Коли всі вдома, виводь їх. Якщо інший не вивів жодної, це марс: подвійно.
Пасур
Карткова гра іранських родинних вечорів: збери одинадцять. Перемога: +4 бали.
Зіграй карту й забери зі столу ті, що дають із нею 11 (туз = 1).¶Дама бере даму, король короля, валет бере все, крім королів і дам.¶Сур: очистити стіл без валета, +5.¶Наприкінці: від 7 треф 7, туз 1, валет 1, двійка треф 2, десятка бубон 3.
Дуз
Перська гра на дев’ять фішок. Збери лінію з трьох і зніми фішку. Перемога: +3 бали.
Спершу по черзі ставите дев’ять фішок. Потім ходите на сусідню точку.¶За кожну лінію (дуз) знімаєш чужу фішку не з лінії.¶Із трьома фішками можна стрибати будь-куди. Програє той, у кого дві або немає ходів.
🀄 Маджонг
🌹 Перські ігри
🔴 Класика
Як грати
У стіні лишилося {n}
Взяти зі стіни
Пас
Обери кістку й натисни ще раз, щоб скинути
Потрібно:
Маджонг!
{p} — скид:
Своя кістка
Закрита рука
Остання кістка
Сім пар
Усі трійки
Усі ряди
Дракони
Твій вітер
Конг
Одна масть і козирі
Одна масть
Лише козирі
Маджонг на своїй кістці
Маджонг на скиді
Стіна скінчилася
Марс! Подвійно
Усі шашки виведено
60 ходів без ліній
Кинути кубики
Скасувати
Ходів немає: хід перейшов
{p}: ходів не було
Лишилося пройти: ти {a} · {p} {b}
Спершу введи шашку з бару
Вивести
Обери, які карти взяти
Сур! +5
Карти: ти {a} · {p} {b}
Колода: {n}
7 і більше треф
Тузи
Валети
Двійка треф
Десятка бубон
Сур
Разом
Постав фішку
Зроби хід
Дуз! Зніми фішку {p}
Поставити: ти {a} · {p} {b}
Лишилося {n}
Сьогодні разом
{p} чекає на тебе!
Лишилося
Усе зроблено!
Нічого не лишилося. Ви впоралися разом 💞
Сповістити {p}
Щодня
Цього тижня
Відкриті партії
Показати все
Надіслати дотик
Твоя черга
Чекаємо {p}
Готово
Що передати {p}?
Я на тебе чекаю
Я все
Загалом
{p} чекає на тебе: {g}
{p} чекає на тебе в застосунку
{p} — готово: {g}
{p}: своя частина готова
Сповіщення для {p} надіслано
Збережено: {p} побачить у застосунку
Йду!
Трохи згодом
{p} уже йде!
{p} прийде трохи згодом
Надіслано, відповіді ще немає
{p} чекає на тебе: {g}
Одна вежа на двох: по черзі знімайте 3 пари вільних кісток. Більше балів — перемога: +3 бали.
Кістка вільна, якщо зверху нічого немає й відкритий один бік.¶У свій хід знімаєш три однакові пари, потім хід іншого.¶Дивись, що відкриваєш. Якщо пар немає, кістки перемішаються самі.¶Квіти й пори року 3 бали, вітри й дракони 2, решта 1.
Пари: ти {a} · {p} {b}
Лишилося пар у цьому ході: {n}
Ваші фото сорочкою догори. По черзі відкривайте по дві: збіглися — забираєш і продовжуєш. Перемога: +2 бали.
Натисни дві карти. Збіглися — вони твої, ходи ще.¶Ні — хід іншого, і карти видно обом. Запам’ятовуй!¶Перемагає той, у кого більше пар.
Підказка
Пар не лишилося: кістки перемішано
Бали: ти {a} · {p} {b}`,
    pl: `Mahjong
Prawdziwy mahjong dla dwojga, wszystkie 136 kamieni. Zbierz cztery trójki lub sekwensy i parę. Wygrana: +5 punktów.
Masz 13 kamieni. W swojej turze dobierasz jeden z muru i odrzucasz jeden.¶Sekwens (chow): trzy kolejne liczby w kolorze. Trójka (pong): trzy takie same. Kong: cztery takie same.¶Jeśli odrzucony kamień ci pasuje, weź go zamiast dobierać.¶Mając cztery grupy i parę (lub siedem par), dotknij „Mahjong!”.
Wieża mahjong
Takhte Nard
Perski tryktrak, gra irańskich domów. Wygrana: +3 punkty, mars: +6.
Rzuć kośćmi i prowadź pionki do domu (prawy dół).¶Nie wejdziesz tam, gdzie są dwa lub więcej cudzych pionków. Pojedynczy zbijasz i zaczyna od bandy.¶Dublet gra się cztery razy.¶Gdy wszystkie są w domu, zdejmuj je. Jeśli druga osoba nie zdjęła żadnego, to mars: podwójnie.
Pasur
Karciana gra irańskich wieczorów rodzinnych: zbierz jedenaście. Wygrana: +4 punkty.
Zagraj kartę i weź ze stołu te, które dają z nią 11 (as = 1).¶Dama bierze damę, król króla, walet bierze wszystko oprócz króli i dam.¶Sur: opróżnij stół bez waleta, +5.¶Na koniec: od 7 trefli 7, as 1, walet 1, dwójka trefl 2, dziesiątka karo 3.
Dooz
Perski młynek z dziewięcioma pionkami. Zrób linię z trzech i zdejmij pionek. Wygrana: +3 punkty.
Najpierw na zmianę stawiacie dziewięć pionków. Potem ruch na sąsiedni punkt.¶Za każdą linię (dooz) zdejmujesz cudzy pionek spoza linii.¶Z trzema pionkami możesz skakać wszędzie. Przegrywa ten, kto ma dwa lub nie ma ruchu.
🀄 Mahjong
🌹 Gry perskie
🔴 Klasyki
Jak grać
W murze zostało {n}
Dobierz z muru
Pas
Wybierz kamień i dotknij ponownie, by odrzucić
Brakuje ci:
Mahjong!
{p} – odrzut:
Dobrany samodzielnie
Zakryta ręka
Ostatni kamień
Siedem par
Same trójki
Same sekwensy
Smoki
Twój wiatr
Kong
Jeden kolor i honory
Jeden kolor
Same honory
Mahjong z dobranego kamienia
Mahjong z odrzutu
Mur się skończył
Mars! Podwójnie
Wszystkie pionki zdjęte
60 ruchów bez linii
Rzuć kośćmi
Cofnij
Brak ruchu: kolejka przeszła
{p}: brak ruchu
Do przejścia: ty {a} · {p} {b}
Najpierw wprowadź pionek z bandy
Zdejmij
Wybierz, które karty bierzesz
Sur! +5
Karty: ty {a} · {p} {b}
Talia: {n}
7 lub więcej trefli
Asy
Walety
Dwójka trefl
Dziesiątka karo
Sur
Razem
Postaw pionek
Rusz pionek
Dooz! Zdejmij pionek: {p}
Do postawienia: ty {a} · {p} {b}
Zostało {n}
Dziś razem
{p} czeka na ciebie!
Zostało
Wszystko zrobione!
Nic nie zostało. Udało się wam razem 💞
Powiadom: {p}
Codziennie
W tym tygodniu
Otwarte partie
Zobacz wszystko
Wyślij dotyk
Twoja kolej
Czeka: {p}
Gotowe
Co przekazać: {p}?
Czekam na ciebie
Gotowe, skończone
Ogólnie
{p} czeka na ciebie: {g}
{p} czeka na ciebie w aplikacji
{p} – ukończono: {g}
{p}: swoja część gotowa
Powiadomienie wysłane: {p}
Zapisano: {p} zobaczy po otwarciu aplikacji
Już idę!
Za chwilę
{p} już idzie!
{p} przyjdzie za chwilę
Wysłano, jeszcze bez odpowiedzi
{p} czeka na ciebie: {g}
Jedna wieża dla dwojga: na zmianę zdejmujcie 3 pary wolnych kamieni. Więcej punktów wygrywa: +3 punkty.
Kamień jest wolny, gdy nic na nim nie leży i ma otwarty bok.¶W swojej turze zdejmujesz trzy pary, potem kolej drugiej osoby.¶Uważaj, co odsłaniasz. Gdy brak par, kamienie tasują się same.¶Kwiaty i pory roku 3 punkty, wiatry i smoki 2, reszta 1.
Pary: ty {a} · {p} {b}
Par do zdjęcia w tej turze: {n}
Wasze zdjęcia zakryte. Na zmianę odkrywajcie po dwa: pasują, to bierzesz i grasz dalej. Wygrana: +2 punkty.
Dotknij dwóch kart. Pasują, to są twoje i grasz dalej.¶Jeśli nie, kolej drugiej osoby, która też je widziała. Pamiętaj!¶Więcej par wygrywa.
Podpowiedź
Nie było już par: kamienie przetasowano
Punkty: ty {a} · {p} {b}`,
    ar: `ماهجونغ
ماهجونغ حقيقي لشخصين بكل الأحجار الـ136. اجمع أربع ثلاثيات أو تسلسلات وزوجًا. الفوز: +5 نقاط.
لديك 13 حجرًا. في دورك تسحب حجرًا من الجدار وترمي حجرًا.¶التسلسل (تشاو): ثلاثة أرقام متتالية من النوع نفسه. الثلاثية (بونغ): ثلاثة متشابهة. كونغ: أربعة متشابهة.¶إن نفعك الحجر الذي رماه حبيبك فخذه بدل السحب.¶عند اكتمال أربع مجموعات وزوج (أو سبعة أزواج) اضغط «ماهجونغ!».
برج الماهجونغ
تخته نرد
الطاولة الفارسية، لعبة البيوت الإيرانية. الفوز: +3 نقاط، ومارس: +6.
ارمِ النرد وحرّك أحجارك نحو بيتك (أسفل اليمين).¶لا يمكنك النزول حيث للآخر حجران أو أكثر. الحجر الوحيد تضربه فيبدأ من جديد.¶الزوج يُلعب أربع مرات.¶حين تصل كلها إلى البيت أخرجها. إن لم يُخرج الآخر أي حجر فهو مارس ويُحسب مضاعفًا.
باسور
لعبة ورق الأمسيات العائلية في إيران: اجمع أحد عشر. الفوز: +4 نقاط.
العب ورقة وخذ من الطاولة ما يكمل معها 11 (الآس = 1).¶البنت تأخذ بنتًا، والشايب شايبًا، والولد يأخذ كل شيء عدا الشايب والبنت.¶سور: إفراغ الطاولة بلا ولد، +5.¶في النهاية: 7 سباتي فأكثر 7، كل آس 1، كل ولد 1، اثنان السباتي 2، عشرة الديناري 3.
دوز
لعبة فارسية بتسع قطع. اصنع خطًا من ثلاث وأزل قطعة. الفوز: +3 نقاط.
أولًا تضعان تسع قطع بالتناوب. ثم تتحركان إلى نقطة مجاورة.¶مع كل خط (دوز) تزيل قطعة للآخر ليست في خط.¶بثلاث قطع يمكنك القفز إلى أي مكان. يخسر من تبقى له قطعتان أو لا يستطيع الحركة.
🀄 ماهجونغ
🌹 ألعاب فارسية
🔴 كلاسيكيات
طريقة اللعب
بقي {n} في الجدار
اسحب من الجدار
تمرير
اختر حجرًا والمسه مرة أخرى لرميه
ينقصك:
ماهجونغ!
رمى {p}:
سحبته بنفسك
يد مغلقة
آخر حجر
سبعة أزواج
كلها ثلاثيات
كلها تسلسلات
تنانين
ريحك
كونغ
نوع واحد وشرفيات
نوع واحد فقط
شرفيات فقط
ماهجونغ بحجر مسحوب
ماهجونغ بحجر مرمي
انتهى الجدار
مارس! مضاعف
خرجت كل الأحجار
60 حركة بلا خطوط
ارمِ النرد
تراجع
لا حركة لديك: انتقل الدور
لم يكن لدى {p} حركة
المتبقي: أنت {a} · {p} {b}
أدخل الحجر المضروب أولًا
إخراج
اختر الأوراق التي تأخذها
سور! +5
الأوراق: أنت {a} · {p} {b}
الرزمة: {n}
7 سباتي فأكثر
الآسات
الأولاد
اثنان السباتي
عشرة الديناري
سور
المجموع
ضع قطعة
حرّك قطعة
دوز! أزل قطعة من {p}
للوضع: أنت {a} · {p} {b}
بقي {n}
اليوم معًا
{p} بانتظارك!
المتبقي
اكتمل كل شيء!
لم يبقَ شيء. أنجزتماه معًا 💞
إبلاغ {p}
كل يوم
هذا الأسبوع
ألعاب مفتوحة
عرض الكل
إرسال لمسة
دورك
بانتظار {p}
تم
ماذا أقول لـ{p}؟
أنا بانتظارك
انتهيت
بشكل عام
{p} بانتظارك: {g}
{p} بانتظارك في التطبيق
أنهى {p}: {g}
أنهى {p} ما عليه
أُرسل الإشعار إلى {p}
حُفظ: سيراه {p} عند فتح التطبيق
قادم الآن!
بعد قليل
{p} في الطريق!
{p} سيأتي بعد قليل
أُرسل الإشعار، لا رد بعد
{p} بانتظارك: {g}
برج واحد لكما: بالتناوب أزيلا 3 أزواج من الأحجار الحرة. الأكثر نقاطًا يفوز: +3 نقاط.
الحجر حر إذا لم يكن فوقه شيء وكان أحد جانبيه مفتوحًا.¶في دورك تزيل ثلاثة أزواج متشابهة، ثم يأتي دور حبيبك.¶انتبه لما تكشفه. إن لم تبقَ أزواج تُخلط الأحجار تلقائيًا.¶الزهور والفصول 3 نقاط، الرياح والتنانين 2، والباقي 1.
الأزواج: أنت {a} · {p} {b}
الأزواج المتبقية في هذا الدور: {n}
صوركما مقلوبة. بالتناوب اكشفا اثنتين: إن تطابقتا فهما لك وتتابع. الفوز: +2 نقطة.
المس بطاقتين. إن تطابقتا فهما لك وتلعب مجددًا.¶وإلا فالدور لحبيبك وقد رآهما أيضًا. تذكّر!¶الأكثر أزواجًا يفوز.
تلميح
لم تبقَ أزواج: خُلطت الأحجار
النقاط: أنت {a} · {p} {b}`,
    it: `Mahjong
Mahjong vero per due, con tutte le 136 tessere. Raccogli quattro tris o scale e una coppia. Vittoria: +5 punti.
Hai 13 tessere. Al tuo turno ne peschi una dal muro e ne scarti una.¶Scala (chow): tre numeri di fila dello stesso seme. Tris (pong): tre uguali. Kong: quattro uguali.¶Se lo scarto dell’altra persona ti serve, prendilo invece di pescare.¶Con quattro gruppi e una coppia (o sette coppie) tocca «Mahjong!».
Torre di mahjong
Takhte Nard
Il backgammon persiano, il gioco delle case iraniane. Vittoria: +3 punti; mars: +6.
Tira i dadi e porta le pedine verso casa (in basso a destra).¶Non puoi andare dove l’altro ha due o più pedine. Se è una sola la mangi e riparte dalla barra.¶I doppi si giocano quattro volte.¶Con tutte in casa, portale fuori. Se l’altro non ne ha portata fuori nessuna è mars: vale doppio.
Pasur
Il gioco di carte delle serate in famiglia in Iran: fai undici. Vittoria: +4 punti.
Gioca una carta e prendi quelle che con lei fanno 11 (asso = 1).¶La donna prende una donna, il re un re, il fante prende tutto tranne re e donne.¶Sur: svuota il tavolo senza fante, +5.¶Alla fine: 7 o più fiori 7, ogni asso 1, ogni fante 1, 2 di fiori 2, 10 di quadri 3.
Dooz
Il filetto persiano con nove pedine. Fai una linea di tre e togli una pedina. Vittoria: +3 punti.
Prima si mettono nove pedine a turno. Poi ci si muove su un punto vicino.¶A ogni linea (dooz) togli una pedina dell’altro che non sia in linea.¶Con tre pedine puoi saltare ovunque. Perde chi resta con due o senza mosse.
🀄 Mahjong
🌹 Giochi persiani
🔴 Classici
Come si gioca
Ne restano {n} nel muro
Pesca dal muro
Passa
Scegli una tessera e toccala di nuovo per scartarla
Ti manca:
Mahjong!
{p} ha scartato:
Pescata da te
Mano chiusa
Ultima tessera
Sette coppie
Tutti tris
Tutte scale
Draghi
Il tuo vento
Kong
Un seme e onori
Un solo seme
Solo onori
Mahjong con tessera pescata
Mahjong con lo scarto
Il muro è finito
Mars! Vale doppio
Tutte le pedine fuori
60 mosse senza linee
Tira i dadi
Annulla
Non potevi muovere: turno passato
{p} non poteva muovere
Da percorrere: tu {a} · {p} {b}
Prima fai entrare la pedina dalla barra
Fuori
Scegli quali carte prendere
Sur! +5
Carte: tu {a} · {p} {b}
Mazzo: {n}
7 o più fiori
Assi
Fanti
2 di fiori
10 di quadri
Sur
Totale
Metti una pedina
Muovi una pedina
Dooz! Togli una pedina di {p}
Da mettere: tu {a} · {p} {b}
Ne restano {n}
Oggi insieme
{p} ti aspetta!
Ti manca
Tutto fatto!
Non resta nulla. Ce l’avete fatta insieme 💞
Avvisa {p}
Ogni giorno
Questa settimana
Partite aperte
Vedi tutto
Manda un tocco
Tocca a te
Manca {p}
Fatto
Cosa dico a {p}?
Ti sto aspettando
Ho finito
In generale
{p} ti aspetta: {g}
{p} ti aspetta nell’app
{p} ha finito: {g}
{p} ha finito la sua parte
Avviso inviato a {p}
Salvato: {p} lo vedrà aprendo l’app
Arrivo!
Tra poco
{p} sta arrivando!
{p} arriva tra poco
Avviso inviato, ancora nessuna risposta
{p} ti aspetta: {g}
Una torre per entrambi: a turno togliete 3 coppie di tessere libere. Vince chi fa più punti: +3 punti.
Una tessera è libera se non ha nulla sopra e ha un lato aperto.¶Al tuo turno togli tre coppie uguali, poi tocca all’altra persona.¶Attenzione a cosa scopri. Senza coppie, le tessere si mescolano da sole.¶Fiori e stagioni 3 punti, venti e draghi 2, le altre 1.
Coppie: tu {a} · {p} {b}
Coppie rimaste in questo turno: {n}
Le vostre foto, coperte. A turno scopritene due: se sono uguali le tieni e continui. Vittoria: +2 punti.
Tocca due carte. Se sono uguali sono tue e giochi ancora.¶Se no, tocca all’altra persona, che le ha viste. Ricorda!¶Vince chi ha più coppie.
Aiuto
Non c’erano più coppie: tessere mescolate
Punti: tu {a} · {p} {b}`,
    ro: `Mahjong
Mahjong adevărat pentru doi, cu toate cele 136 de piese. Adună patru triplete sau șiruri și o pereche. Victorie: +5 puncte.
Ai 13 piese. La rândul tău tragi una din zid și arunci una.¶Șir (chow): trei numere la rând din aceeași culoare. Triplet (pong): trei la fel. Kong: patru la fel.¶Dacă piesa aruncată de celălalt te ajută, ia-o în loc să tragi.¶Cu patru grupuri și o pereche (sau șapte perechi), atinge „Mahjong!”.
Turnul mahjong
Takhte Nard
Tablele persane, jocul caselor din Iran. Victorie: +3 puncte; mars: +6.
Dă cu zarul și du piesele spre casa ta (dreapta jos).¶Nu poți intra unde celălalt are două sau mai multe piese. Una singură o scoți și reia de pe bară.¶Dubla se joacă de patru ori.¶Cu toate în casă, scoate-le. Dacă celălalt nu a scos niciuna, e mars: dublu.
Pasur
Jocul de cărți al serilor în familie din Iran: fă unsprezece. Victorie: +4 puncte.
Joacă o carte și ia de pe masă cele care fac 11 cu ea (as = 1).¶Dama ia o damă, popa un popă, valetul ia tot în afară de popi și dame.¶Sur: golește masa fără valet, +5.¶La final: 7 sau mai multe trefle 7, fiecare as 1, fiecare valet 1, 2 de treflă 2, 10 de romb 3.
Dooz
Țintarul persan cu nouă piese. Fă o linie de trei și scoate o piesă. Victorie: +3 puncte.
Întâi puneți pe rând nouă piese. Apoi mutați pe un punct vecin.¶La fiecare linie (dooz) scoți o piesă a celuilalt care nu e în linie.¶Cu trei piese poți sări oriunde. Pierde cine rămâne cu două sau fără mutări.
🀄 Mahjong
🌹 Jocuri persane
🔴 Clasice
Cum se joacă
Mai sunt {n} în zid
Trage din zid
Pas
Alege o piesă și atinge-o din nou ca s-o arunci
Îți lipsește:
Mahjong!
{p} a aruncat:
Trasă de tine
Mână închisă
Ultima piesă
Șapte perechi
Numai triplete
Numai șiruri
Dragoni
Vântul tău
Kong
O culoare și onoruri
O singură culoare
Numai onoruri
Mahjong cu piesă trasă
Mahjong cu piesa aruncată
Zidul s-a terminat
Mars! Dublu
Toate piesele scoase
60 de mutări fără linii
Dă cu zarul
Anulează
Nu puteai muta: rândul a trecut
{p} nu putea muta
De parcurs: tu {a} · {p} {b}
Întâi introdu piesa de pe bară
Scoate
Alege ce cărți iei
Sur! +5
Cărți: tu {a} · {p} {b}
Pachet: {n}
7 sau mai multe trefle
Ași
Valeți
2 de treflă
10 de romb
Sur
Total
Pune o piesă
Mută o piesă
Dooz! Scoate o piesă a lui {p}
De pus: tu {a} · {p} {b}
Mai sunt {n}
Azi împreună
{p} te așteaptă!
Mai ai
Totul e gata!
Nu a mai rămas nimic. Ați reușit împreună 💞
Anunță: {p}
Zilnic
Săptămâna asta
Partide deschise
Vezi tot
Trimite o atingere
E rândul tău
Lipsește {p}
Gata
Ce îi spun lui {p}?
Te aștept
Am terminat
În general
{p} te așteaptă: {g}
{p} te așteaptă în aplicație
{p} a terminat: {g}
{p} și-a terminat partea
Anunț trimis: {p}
Salvat: {p} va vedea la deschiderea aplicației
Vin acum!
Peste puțin
{p} vine acum!
{p} vine peste puțin
Anunț trimis, încă fără răspuns
{p} te așteaptă: {g}
Un turn pentru amândoi: pe rând, scoateți 3 perechi de piese libere. Cine are mai multe puncte câștigă: +3 puncte.
O piesă e liberă dacă nu are nimic deasupra și o latură e deschisă.¶La rândul tău scoți trei perechi la fel, apoi e rândul celuilalt.¶Atenție ce descoperi. Dacă nu mai sunt perechi, piesele se amestecă singure.¶Flori și anotimpuri 3 puncte, vânturi și dragoni 2, restul 1.
Perechi: tu {a} · {p} {b}
Perechi rămase în acest rând: {n}
Pozele voastre, cu fața în jos. Pe rând, întoarceți două: dacă se potrivesc sunt ale tale și continui. Victorie: +2 puncte.
Atinge două cărți. Dacă se potrivesc, sunt ale tale și mai joci.¶Dacă nu, e rândul celuilalt, care le-a văzut și el. Ține minte!¶Cine are mai multe perechi câștigă.
Indiciu
Nu mai erau perechi: piesele au fost amestecate
Puncte: tu {a} · {p} {b}`,
  };
  for (const [l, raw] of Object.entries(RAW)) {
    const lines = raw.split(/\r?\n/);
    if (lines.length !== KEYS.length) throw new Error(`i18n-mesa ${l}: ${lines.length} textos, hacen falta ${KEYS.length}`);
    KEYS.forEach((k, i) => {
      const path = k.split('.'), last = path.pop();
      let o = I.STRINGS[l];
      for (const p of path) o = o[p] = o[p] || {};
      o[last] = lines[i].replace(/¶/g, '\n');
    });
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { KEYS };
})(typeof self !== 'undefined' ? self : this);

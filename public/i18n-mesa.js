// Sahar — textos de los juegos de Colombia y persas, la carrera, el Fin de Año, «Hoy juntos» y el botón grande.
// Una línea por texto, en el orden de KEYS, en los 11 idiomas. «¶» = salto de línea.
(function (root) {
  const I = typeof module !== 'undefined' && module.exports ? require('./i18n.js') : root.SaharI18n;
  const KEYS = `pasurTitle pasurIntro pasurHow secClassic howTo psTake psSur psWon psDeck psL.clubs psL.aces
    psL.jacks psL.two psL.ten psL.sur psL.total hubTitle hubWaiting hubNext hubAll hubAllSub hubBell hubDaily
    hubWeekly hubGames hubMore actTouch stMe stP stDone ringTitle ringBtnWait ringBtnDone ringAny ringWait
    ringWaitAny ringDone ringDoneAny ringSent ringSentNoPush ringGo ringLater ringGoPush ringLaterPush
    ringNoReply nudgePush pairsGot memoIntro memoHow themeNye nyeSoon nyeNow qbGames qbWrite diceHow
    diceSq.police diceSq.key diceSq.keyUsed diceSq.red diceSq.fuel diceSq.pit diceSq.bridge diceSq.prank
    diceSq.jailStay diceSq.jailOut diceInJail secCol vueltaTitle vueltaIntro vueltaHow cgRoll vtBuy vtBuild
    vtSkip vtPay vtTry vtWorth vtFree vtRent vtE.start vtE.rent vtE.tax vtE.jail vtE.out vtE.stay
    vtE.sold vtE.buy vtE.build vtE.fest vtC.0 vtC.1 vtC.2 vtC.3 vtC.4 vtC.5 vtC.6 vtC.7 rsn.rich rsn.broke
    rsn.home parquesTitle parquesIntro parquesHow pqTries pqPick pqE.cap pqE.home pqE.out pqE.crown pqE.none
    mjsTitle mjsLeft mjsIntro mjsHow mjsTurn mjsHint mjsMixed mjsPts secRace secCards
    vtC.8 vtC.9 vtC.10 vtC.11 vtC.12 vtC.13 vtC.14 vtC.15 vtCan
    vtAuction vtBid vtPass vtAucInfo vtTrade vtTradeQ vtGive vtGet vtMoney vtSend vtYes vtNo vtSellH vtMort
    vtUnm vtMorted vtUseFree vtE.bid vtE.won vtE.nobid vtE.offer vtE.yes vtE.no vtE.mort vtE.unm vtE.sellh vtC.16 vtRound
    pqWho pqBots pqSolo pqBotWon pqBotPush rsn.bot
    vtLoan vtRepay vtDebt vtE.loan vtE.repay vtE.interest vtE.seize`.split(/\s+/);
  const RAW = {
    es: `Pasur
El juego de cartas de las tardes en familia en Irán: suma once. Ganar: +4 puntos.
Juega una carta y llévate las de la mesa que sumen 11 con ella (As = 1).¶La reina se lleva una reina; el rey, un rey; la jota se lleva todo menos reyes y reinas.¶Sur: si dejas la mesa vacía sin usar jota, +5.¶Al final: 7 o más tréboles 7, cada As 1, cada jota 1, 2 de tréboles 2, 10 de diamantes 3.
🔴 Clásicos
Cómo se juega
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
Parejas: tú {a} · {p} {b}
Sus fotos, boca abajo. Por turnos, destapa dos: si son iguales te las quedas y sigues. Ganar: +2 puntos.
Toca dos cartas. Si coinciden, son tuyas y juegas otra vez.¶Si no, le toca a tu pareja, que también las ve. ¡A recordar!¶Gana quien junte más parejas.
Fin de Año
🎆 Ya casi es {y}: lo empezamos juntos
🎆 ¡Feliz {y}, mi amor! Otro año juntos
Juegos
Escribir
80 casillas. Tira el dado en tu turno: quien llegue primero a la meta 🏁 gana.¶🚓 Policía: te lleva a la última cárcel 🔒 que pasaste. Sales con un 5 o un 6, o solo después de fallar dos veces.¶🔑 Llave: te libra de la policía una vez. ⛽ Gasolina: tu próxima tirada vale el doble. 🌉 Puente: +7.¶🚦 Semáforo: pierdes un turno. 🕳️ Hueco: −5. 😜 Broma: el otro retrocede 4.¶⚡ +3, 🍌 −2, ⭐ tiras otra vez, 🌀 cambian de lugar, 💗 vuelas al siguiente corazón. Si vas muy atrás, el viento te da +1.
🚓 ¡A la cárcel!
🔑 Una llave: te libra una vez de la cárcel
🔑 La llave te salvó de la cárcel
🚦 Semáforo en rojo: pierde un turno
⛽ Gasolina: la próxima tirada vale doble
🕳️ Un hueco: −5
🌉 Puente: +7
😜 Broma: el otro retrocede 4
🔒 Sigue en la cárcel
🔓 ¡Libre!
🔒 En la cárcel: se sale con 5 o 6
🇨🇴 Juegos de Colombia
Vuelta a Colombia
Compren ciudades, pongan casas y cobren alquiler, de Leticia a Bogotá. Ganar: +5 puntos.
No hay límite de turnos: se juega hasta que uno se queda sin dinero. Una partida suele durar unas 2 horas; pueden parar y seguir otro día.¶Cada uno empieza con 1500 🪙. Tira los dos dados y avanza; con dobles tiras otra vez.¶Si caes en una ciudad libre, puedes comprarla. Si es del otro, pagas alquiler. Si es tuya, puedes construir: hasta cuatro casas 🏠 y después un hotel 🏨.¶Con todas las ciudades de un color, el alquiler vale el doble y puedes construir en ellas antes de tirar. Con más transportes, cobras más por cada uno.¶Al pasar por la salida cobras 200.¶Tres dobles seguidos o la policía 🚓 te mandan a la cárcel: sales con dobles, pagando 50 o tras dos intentos.¶🏦 Préstamos: el banco presta de 200 en 200, hasta 600. Cada vez que pasas por la salida pagas un 10 % de intereses, y puedes devolverlo cuando quieras.¶Si no te alcanza para pagar, el banco hace esto en orden: compra tus casas a mitad de precio, hipoteca tus ciudades, te presta y, por último, te embarga ciudades. Lo embargado vuelve a quedar libre. Pierdes solo cuando ya no tienes dinero ni propiedades.¶Cada 10 rondas los alquileres suben un 10 %.¶Si no compras una ciudad, se subasta entre los dos.¶Antes de tirar puedes tocar tus ciudades para construir, vender casas o hipotecar. Una ciudad hipotecada no cobra alquiler.¶🤝 Negociar: cambien ciudades sin casas y dinero. Hay dos propuestas por turno.
Tirar los dados
Comprar {g} por {n}
Construir en {g} por {n}
Pasar
Pagar {n} y salir
Intentar dobles
Todo lo que tiene
Libre
Alquiler: {n}
Pasa por la salida: +{n}
Alquiler de {g}: −{n}
Impuestos: −{n}
¡A la cárcel! 🚓
Sale de la cárcel 🔓
Sigue en la cárcel 🔒
Vende al banco: +{n}
Compra {g}
Construye en {g}
¡Carnaval! +{n}
Vende arepas en la plaza: +100
Trancón en Bogotá, toca pagar taxi: −60
Feria de las Flores: el otro le regala 40
Invita al otro a un ajiaco: le da 50
Vuelo directo a la salida
¡Se coló en el bus! A la cárcel
Buena cosecha de café: +30 por cada propiedad
Un aventón en chiva: avanza 3
Quien tiene más
Quiebra
Todas en el cielo
Parqués
El parqués de las familias colombianas, para dos. Lleva tus cuatro fichas al cielo. Ganar: +5 puntos.
Tus fichas empiezan en la cárcel. Se sale con pares (dos dados iguales): salen dos; con 1-1 o 6-6 salen las cuatro. Con todas adentro tienes tres intentos.¶Usa cada dado con la ficha que quieras. Con pares tiras otra vez.¶Si caes justo donde está el otro, su ficha vuelve a la cárcel, menos en los seguros ⭐.¶Tres pares seguidos: tu ficha más avanzada sube al cielo.¶Al cielo se llega con el número exacto. Gana quien suba las cuatro.¶🤖 Con bots juegan cuatro: Flor 🌺 y Loro 🦜 mueven solos entre un turno y el otro, y también pueden comer fichas. Si gana un bot, nadie suma puntos.
Intentos para salir: {n}
Toca una ficha para moverla
¡A la cárcel la otra ficha! 😈
¡Una ficha en el cielo! ✨
¡Pares! Salen de la cárcel 🔓
¡Tres pares seguidos! Una ficha corona 👑
Sin jugadas posibles
Torre de mahjong
Quedan {n}
Una torre para los dos: por turnos, quita 3 parejas de fichas libres. Gana quien sume más puntos: +3 puntos.
Una ficha está libre si no tiene otra encima y tiene un lado despejado.¶En tu turno quitas tres parejas iguales; después le toca a tu pareja.¶Piensa qué destapas: se lo dejas al otro. Si no quedan parejas, se mezclan solas.¶Flores y estaciones 3 puntos, vientos y dragones 2, las demás 1.
Parejas que te quedan este turno: {n}
Pista
Se mezclaron las fichas: no quedaban parejas
Puntos: tú {a} · {p} {b}
🏁 Carreras
🃏 Cartas y memoria
Gana el concurso de salsa en Cali: +120
Arreglos: −25 por cada casa
Sigue hasta el próximo transporte
Encuentra una esmeralda en Muzo: +150
Multa por pico y placa: −80
Se le olvidó algo: retrocede 3
Serenata vallenata para el otro: le da 30
Los vecinos ayudan: una casa gratis en su ciudad más barata
Toca una ciudad con borde verde para construir
Subastar
Ofrecer {n}
Retirarse
Subasta de {g}
Negociar
Trato con {p}
Das
Recibes
Dinero
Enviar propuesta
Aceptar
Rechazar
Vender una casa: +{n}
Hipotecar: +{n}
Quitar hipoteca: −{n}
Hipotecada
Usar la carta de salida
Ofrece {n}
Gana la subasta de {g} por {n}
Nadie quiso {g}
Propone un trato
Acepta el trato 🤝
Rechaza el trato
Hipoteca {g}
Quita la hipoteca de {g}
Vende una casa de {g}
Carta para salir gratis de la cárcel 🎟️
Ronda {n} · alquileres +{a} %
¿Quiénes juegan?
Con dos bots 🤖
Solo los dos
Ganó un bot 🤖
Un bot ganó el parqués 🤖 ¿Revancha?
Un bot llegó primero
Pedir préstamo: +{n}
Devolver préstamo: −{n}
Debe al banco: {n}
Préstamo del banco: +{n}
Devuelve al banco: −{n}
Intereses: −{n}
Embargo 🏦: pierde {g}`,
    en: `Pasur
The card game of Iranian family evenings: make eleven. Win: +4 points.
Play a card and take table cards that add up to 11 with it (Ace = 1).¶A queen takes a queen, a king takes a king, a jack takes everything except kings and queens.¶Sur: clear the table without a jack, +5.¶At the end: 7+ clubs 7, each ace 1, each jack 1, 2 of clubs 2, 10 of diamonds 3.
🔴 Classics
How to play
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
Pairs: you {a} · {p} {b}
Your photos, face down. Take turns turning two: if they match you keep them and go on. Win: +2 points.
Tap two cards. If they match, they are yours and you play again.¶If not, it is your partner’s turn, and they saw them too. Remember!¶Most pairs wins.
New Year's Eve
🎆 It's almost {y}: we'll start it together
🎆 Happy {y}, my love! Another year together
Games
Write
80 squares. Roll on your turn: first to the finish 🏁 wins.¶🚓 Police: takes you to the last jail 🔒 you passed. You get out with a 5 or 6, or after two failed tries.¶🔑 Key: saves you from the police once. ⛽ Fuel: your next roll counts double. 🌉 Bridge: +7.¶🚦 Red light: you miss a turn. 🕳️ Pothole: −5. 😜 Prank: the other goes back 4.¶⚡ +3, 🍌 −2, ⭐ roll again, 🌀 swap places, 💗 fly to the next heart. If you are far behind, the wind gives you +1.
🚓 Off to jail!
🔑 A key: saves you from jail once
🔑 The key saved you from jail
🚦 Red light: misses a turn
⛽ Fuel: the next roll counts double
🕳️ A pothole: −5
🌉 Bridge: +7
😜 Prank: the other goes back 4
🔒 Still in jail
🔓 Free!
🔒 In jail: get out with a 5 or 6
🇨🇴 Games from Colombia
Around Colombia
Buy cities, build houses and collect rent, from Leticia to Bogotá. Win: +5 points.
There is no turn limit: you play until someone runs out of money. A game usually takes about 2 hours; you can stop and carry on another day.¶You each start with 1500 🪙. Roll two dice and move; doubles roll again.¶Land on a free city and you can buy it. If it belongs to the other, you pay rent. If it is yours, you can build: up to four houses 🏠, then a hotel 🏨.¶With every city of a colour, rent doubles and you can build there before rolling. The more transport you own, the more each one earns.¶Passing the start earns 200.¶Three doubles in a row or the police 🚓 send you to jail: leave with doubles, by paying 50 or after two tries.¶🏦 Loans: the bank lends 200 at a time, up to 600. Every time you pass the start you pay 10% interest, and you can repay on any of your turns.¶If you can't pay, the bank goes in this order: it buys your houses at half price, mortgages your cities, lends you money and finally seizes cities. Seized cities become free again. You only lose when you have no money and no property left.¶Every 10 rounds, rents go up by 10%.¶If you don't buy a city, it is auctioned between you.¶Before rolling, tap your cities to build, sell houses or mortgage. A mortgaged city earns no rent.¶🤝 Trade: swap cities without houses, and money. You get two offers per turn.
Roll the dice
Buy {g} for {n}
Build in {g} for {n}
Skip
Pay {n} and leave
Try for doubles
Total worth
Free
Rent: {n}
Passes the start: +{n}
Rent for {g}: −{n}
Taxes: −{n}
Off to jail! 🚓
Out of jail 🔓
Still in jail 🔒
Sells to the bank: +{n}
Buys {g}
Builds in {g}
Carnival! +{n}
Sells arepas in the square: +100
Traffic jam in Bogotá, taxi to pay: −60
Flower Festival: the other gives 40
Treats the other to an ajiaco: gives 50
Direct flight to the start
Rode the bus without paying! Off to jail
Good coffee harvest: +30 per property
A ride on the chiva: 3 squares ahead
Who has more
Bankrupt
All in heaven
Parqués
The board game of Colombian families, for two. Take your four pieces to heaven. Win: +5 points.
Your pieces start in jail. You leave with doubles: two pieces come out; with 1-1 or 6-6, all four. With all of them inside you get three tries.¶Use each die with any piece you like. Doubles roll again.¶Land exactly on the other's piece and it goes back to jail, except on safe squares ⭐.¶Three doubles in a row: your leading piece goes up to heaven.¶You need the exact number to reach heaven. First to take up all four wins.¶🤖 With bots there are four players: Flower 🌺 and Parrot 🦜 move by themselves between your turns and can capture too. If a bot wins, nobody scores.
Tries to get out: {n}
Tap a piece to move it
The other piece goes to jail! 😈
A piece is in heaven! ✨
Doubles! Out of jail 🔓
Three doubles in a row! A piece is crowned 👑
No possible moves
Mahjong tower
{n} left
One tower for both: take turns removing 3 pairs of free tiles. Most points wins: +3 points.
A tile is free if nothing is on top and one side is open.¶On your turn remove three matching pairs, then it is your partner’s turn.¶Mind what you uncover: it is there for the other. With no pairs left, the tiles shuffle themselves.¶Flowers and seasons 3 points, winds and dragons 2, the rest 1.
Pairs left this turn: {n}
Hint
Tiles were shuffled: no pairs were left
Points: you {a} · {p} {b}
🏁 Races
🃏 Cards and memory
Wins the salsa contest in Cali: +120
Repairs: −25 per house
On to the next transport
Finds an emerald in Muzo: +150
Driving ban fine: −80
Forgot something: 3 squares back
A vallenato serenade for the other: gives 30
The neighbours help: a free house in the cheapest city
Tap a city with a green border to build
Auction
Bid {n}
Drop out
Auction for {g}
Trade
Deal with {p}
You give
You get
Money
Send offer
Accept
Decline
Sell a house: +{n}
Mortgage: +{n}
Lift mortgage: −{n}
Mortgaged
Use the get-out card
Bids {n}
Wins {g} at auction for {n}
Nobody wanted {g}
Proposes a deal
Accepts the deal 🤝
Declines the deal
Mortgages {g}
Lifts the mortgage on {g}
Sells a house in {g}
Card to leave jail for free 🎟️
Round {n} · rents +{a}%
Who's playing?
With two bots 🤖
Just the two of us
A bot won 🤖
A bot won at parqués 🤖 Rematch?
A bot got there first
Take a loan: +{n}
Repay loan: −{n}
Owes the bank: {n}
Bank loan: +{n}
Pays back the bank: −{n}
Interest: −{n}
Seized 🏦: loses {g}`,
    de: `Pasur
Das Kartenspiel iranischer Familienabende: Bilde elf. Sieg: +4 Punkte.
Spiel eine Karte und nimm Tischkarten, die mit ihr 11 ergeben (Ass = 1).¶Dame nimmt Dame, König nimmt König, der Bube nimmt alles außer Königen und Damen.¶Sur: den Tisch ohne Buben leeren, +5.¶Am Ende: ab 7 Kreuz 7, jedes Ass 1, jeder Bube 1, Kreuz 2 zählt 2, Karo 10 zählt 3.
🔴 Klassiker
So wird gespielt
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
Paare: du {a} · {p} {b}
Eure Fotos, verdeckt. Deckt abwechselnd zwei auf: Passen sie, behältst du sie und machst weiter. Sieg: +2 Punkte.
Tippe zwei Karten an. Passen sie, gehören sie dir und du spielst weiter.¶Wenn nicht, ist der andere dran und hat sie auch gesehen. Merken!¶Die meisten Paare gewinnen.
Silvester
🎆 Bald ist {y}: Wir beginnen es zusammen
🎆 Frohes {y}, mein Schatz! Noch ein Jahr zusammen
Spiele
Schreiben
80 Felder. Würfle, wenn du dran bist: Wer zuerst im Ziel 🏁 ist, gewinnt.¶🚓 Polizei: bringt dich ins letzte Gefängnis 🔒, an dem du vorbeikamst. Raus mit einer 5 oder 6 oder nach zwei Fehlversuchen.¶🔑 Schlüssel: schützt dich einmal vor der Polizei. ⛽ Benzin: Dein nächster Wurf zählt doppelt. 🌉 Brücke: +7.¶🚦 Ampel: einmal aussetzen. 🕳️ Schlagloch: −5. 😜 Streich: Der andere muss 4 zurück.¶⚡ +3, 🍌 −2, ⭐ nochmal würfeln, 🌀 Plätze tauschen, 💗 Flug zum nächsten Herz. Wer weit hinten liegt, bekommt Rückenwind: +1.
🚓 Ab ins Gefängnis!
🔑 Ein Schlüssel: schützt einmal vor dem Gefängnis
🔑 Der Schlüssel hat vor dem Gefängnis gerettet
🚦 Rote Ampel: einmal aussetzen
⛽ Benzin: Der nächste Wurf zählt doppelt
🕳️ Ein Schlagloch: −5
🌉 Brücke: +7
😜 Streich: Der andere muss 4 zurück
🔒 Bleibt im Gefängnis
🔓 Frei!
🔒 Im Gefängnis: raus mit 5 oder 6
🇨🇴 Spiele aus Kolumbien
Kolumbien-Rundreise
Kauft Städte, baut Häuser und kassiert Miete, von Leticia bis Bogotá. Sieg: +5 Punkte.
Es gibt kein Zuglimit: Gespielt wird, bis jemand kein Geld mehr hat. Eine Partie dauert meist etwa 2 Stunden; ihr könnt pausieren und später weiterspielen.¶Jeder startet mit 1500 🪙. Würfle mit zwei Würfeln und zieh; bei einem Pasch würfelst du nochmal.¶Eine freie Stadt kannst du kaufen. Gehört sie dem anderen, zahlst du Miete. Gehört sie dir, kannst du bauen: bis zu vier Häuser 🏠, danach ein Hotel 🏨.¶Mit allen Städten einer Farbe verdoppelt sich die Miete, und du kannst dort vor dem Würfeln bauen. Je mehr Verkehrsmittel du hast, desto mehr bringt jedes ein.¶Wer über Start kommt, erhält 200.¶Drei Pasche in Folge oder die Polizei 🚓 bringen dich ins Gefängnis: raus mit Pasch, für 50 oder nach zwei Versuchen.¶🏦 Kredite: Die Bank leiht in 200er-Schritten bis zu 600. Jedes Mal über Start zahlst du 10 % Zinsen; zurückzahlen kannst du jederzeit in deinem Zug.¶Reicht das Geld nicht, geht die Bank so vor: Sie kauft deine Häuser zum halben Preis, belastet deine Städte mit Hypotheken, gibt dir Kredit und pfändet zuletzt Städte. Gepfändete Städte werden wieder frei. Du verlierst erst, wenn du weder Geld noch Besitz hast.¶Alle 10 Runden steigen die Mieten um 10 %.¶Kaufst du eine Stadt nicht, wird sie unter euch versteigert.¶Vor dem Würfeln kannst du deine Städte antippen, um zu bauen, Häuser zu verkaufen oder eine Hypothek aufzunehmen. Mit Hypothek gibt es keine Miete.¶🤝 Verhandeln: Tauscht Städte ohne Häuser und Geld. Pro Zug sind zwei Angebote möglich.
Würfeln
{g} für {n} kaufen
In {g} für {n} bauen
Weiter
{n} zahlen und raus
Pasch versuchen
Gesamtvermögen
Frei
Miete: {n}
Über Start: +{n}
Miete für {g}: −{n}
Steuern: −{n}
Ab ins Gefängnis! 🚓
Kommt aus dem Gefängnis 🔓
Bleibt im Gefängnis 🔒
Verkauf an die Bank: +{n}
Kauft {g}
Baut in {g}
Karneval! +{n}
Verkauft Arepas auf dem Platz: +100
Stau in Bogotá, das Taxi kostet: −60
Blumenfest: Der andere schenkt 40
Lädt den anderen auf einen Ajiaco ein: gibt 50
Direktflug zum Start
Im Bus schwarzgefahren! Ab ins Gefängnis
Gute Kaffeeernte: +30 pro Besitz
Mitfahrt in der Chiva: 3 Felder vor
Mehr Vermögen
Pleite
Alle im Himmel
Parqués
Das Familienspiel aus Kolumbien, für zwei. Bring deine vier Figuren in den Himmel. Sieg: +5 Punkte.
Deine Figuren starten im Gefängnis. Raus geht es mit einem Pasch: zwei Figuren, bei 1-1 oder 6-6 alle vier. Sind alle drin, hast du drei Versuche.¶Jeden Würfel kannst du mit einer beliebigen Figur nutzen. Bei einem Pasch würfelst du nochmal.¶Landest du genau auf dem anderen, muss seine Figur zurück ins Gefängnis, außer auf den sicheren Feldern ⭐.¶Drei Pasche in Folge: Deine vorderste Figur kommt in den Himmel.¶In den Himmel geht es nur mit der genauen Zahl. Wer alle vier oben hat, gewinnt.¶🤖 Mit Bots spielt ihr zu viert: Blume 🌺 und Papagei 🦜 ziehen automatisch zwischen euren Zügen und können auch schlagen. Gewinnt ein Bot, gibt es keine Punkte.
Versuche zum Rauskommen: {n}
Tippe eine Figur an, um zu ziehen
Die andere Figur muss ins Gefängnis! 😈
Eine Figur ist im Himmel! ✨
Pasch! Raus aus dem Gefängnis 🔓
Drei Pasche in Folge! Eine Figur wird gekrönt 👑
Kein Zug möglich
Mahjong-Turm
Noch {n}
Ein Turm für beide: Nehmt abwechselnd 3 Paare freier Steine weg. Die meisten Punkte gewinnen: +3 Punkte.
Ein Stein ist frei, wenn nichts darauf liegt und eine Seite offen ist.¶In deinem Zug nimmst du drei gleiche Paare, dann ist der andere dran.¶Achte darauf, was du freilegst. Gibt es keine Paare mehr, wird automatisch gemischt.¶Blumen und Jahreszeiten 3 Punkte, Winde und Drachen 2, der Rest 1.
Noch Paare in diesem Zug: {n}
Tipp
Neu gemischt: Es gab keine Paare mehr
Punkte: du {a} · {p} {b}
🏁 Rennen
🃏 Karten und Gedächtnis
Gewinnt den Salsa-Wettbewerb in Cali: +120
Reparaturen: −25 pro Haus
Weiter zum nächsten Verkehrsmittel
Findet einen Smaragd in Muzo: +150
Strafe wegen Fahrverbot: −80
Etwas vergessen: 3 Felder zurück
Vallenato-Ständchen für den anderen: gibt 30
Die Nachbarn helfen: ein Gratishaus in der günstigsten Stadt
Tippe eine grün umrandete Stadt an, um zu bauen
Versteigern
{n} bieten
Aussteigen
Versteigerung: {g}
Verhandeln
Handel mit {p}
Du gibst
Du bekommst
Geld
Angebot senden
Annehmen
Ablehnen
Haus verkaufen: +{n}
Hypothek aufnehmen: +{n}
Hypothek ablösen: −{n}
Mit Hypothek
Freikarte benutzen
Bietet {n}
Ersteigert {g} für {n}
Niemand wollte {g}
Schlägt einen Handel vor
Nimmt den Handel an 🤝
Lehnt den Handel ab
Hypothek auf {g}
Löst die Hypothek auf {g} ab
Verkauft ein Haus in {g}
Freikarte aus dem Gefängnis 🎟️
Runde {n} · Mieten +{a} %
Wer spielt mit?
Mit zwei Bots 🤖
Nur wir zwei
Ein Bot hat gewonnen 🤖
Ein Bot hat Parqués gewonnen 🤖 Revanche?
Ein Bot war zuerst da
Kredit aufnehmen: +{n}
Kredit zurückzahlen: −{n}
Schulden bei der Bank: {n}
Bankkredit: +{n}
Zahlt an die Bank zurück: −{n}
Zinsen: −{n}
Pfändung 🏦: verliert {g}`,
    fa: `پاسور (چهار برگ)
بازی ورق شب‌های خانوادگی: یازده بساز. برد: ۴+ امتیاز.
یک ورق بازی کن و ورق‌هایی را که با آن یازده می‌شوند بردار (آس = ۱).¶بی‌بی با بی‌بی، شاه با شاه؛ سرباز همه را جز شاه و بی‌بی برمی‌دارد.¶سور: زمین را بدون سرباز خالی کن، ۵+.¶در پایان: ۷ خاج یا بیشتر ۷، هر آس ۱، هر سرباز ۱، دوی خاج ۲، ده خشت ۳.
🔴 کلاسیک
روش بازی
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
جفت‌ها: تو {a} · {p} {b}
عکس‌هایتان، پشت و رو. نوبتی دو تا را برگردانید: اگر یکسان بودند مال توست و ادامه می‌دهی. برد: ۲+ امتیاز.
دو کارت را لمس کن. اگر یکسان بودند مال توست و دوباره بازی می‌کنی.¶اگر نه، نوبت عشقت است که آن‌ها را هم دیده. به خاطر بسپار!¶هر کس جفت بیشتری داشته باشد می‌برد.
شب سال نو
🎆 چیزی تا {y} نمانده: با هم شروعش می‌کنیم
🎆 {y} مبارک عشقم! یک سال دیگر کنار هم
بازی‌ها
نوشتن
۸۰ خانه. در نوبتت تاس بینداز: هر که زودتر به خط پایان 🏁 برسد می‌برد.¶🚓 پلیس: تو را به آخرین زندانی 🔒 که از آن گذشتی می‌برد. با ۵ یا ۶ آزاد می‌شوی، یا بعد از دو بار ناموفق.¶🔑 کلید: یک بار از دست پلیس نجاتت می‌دهد. ⛽ بنزین: تاس بعدی‌ات دو برابر است. 🌉 پل: +۷.¶🚦 چراغ قرمز: یک نوبت از دست می‌دهی. 🕳️ چاله: −۵. 😜 شوخی: دیگری ۴ خانه عقب می‌رود.¶⚡ +۳، 🍌 −۲، ⭐ دوباره بینداز، 🌀 جایتان عوض می‌شود، 💗 پرواز به قلب بعدی. اگر خیلی عقب باشی، باد +۱ می‌دهد.
🚓 برو به زندان!
🔑 یک کلید: یک بار از زندان نجات می‌دهد
🔑 کلید از زندان نجات داد
🚦 چراغ قرمز: یک نوبت از دست رفت
⛽ بنزین: تاس بعدی دو برابر است
🕳️ یک چاله: −۵
🌉 پل: +۷
😜 شوخی: دیگری ۴ خانه عقب می‌رود
🔒 هنوز در زندان
🔓 آزاد!
🔒 در زندان: با ۵ یا ۶ آزاد می‌شود
🇨🇴 بازی‌های کلمبیا
دور کلمبیا
شهر بخرید، خانه بسازید و اجاره بگیرید، از لتیسیا تا بوگوتا. برد: +۵ امتیاز.
محدودیت نوبت نیست: تا وقتی بازی می‌کنید که پول یکی تمام شود. یک بازی معمولاً حدود ۲ ساعت طول می‌کشد و می‌توانید روز دیگری ادامه دهید.¶هر کدام با ۱۵۰۰ 🪙 شروع می‌کنید. دو تاس بینداز و جلو برو؛ با جفت دوباره می‌اندازی.¶شهر آزاد را می‌توانی بخری. اگر مال دیگری باشد اجاره می‌دهی. اگر مال خودت باشد می‌توانی بسازی: تا چهار خانه 🏠 و بعد یک هتل 🏨.¶با همه‌ی شهرهای یک رنگ، اجاره دو برابر می‌شود و می‌توانی پیش از تاس در آن‌ها بسازی. هر چه وسیله‌ی نقلیه‌ی بیشتری داشته باشی، هر کدام بیشتر درآمد دارد.¶با گذشتن از شروع ۲۰۰ می‌گیری.¶سه جفت پشت سر هم یا پلیس 🚓 تو را به زندان می‌فرستد: با جفت، با پرداخت ۵۰ یا بعد از دو تلاش بیرون می‌آیی.¶🏦 وام: بانک هر بار ۲۰۰ و تا ۶۰۰ وام می‌دهد. هر بار که از شروع می‌گذری ۱۰٪ سود می‌دهی و در نوبتت می‌توانی آن را پس بدهی.¶اگر پولت نرسد، بانک به ترتیب خانه‌هایت را نصف قیمت می‌خرد، شهرهایت را رهن می‌گذارد، وام می‌دهد و در آخر شهرها را مصادره می‌کند. شهر مصادره‌شده دوباره آزاد می‌شود. فقط وقتی می‌بازی که نه پول داری و نه ملک.¶هر ۱۰ دور، اجاره‌ها ۱۰٪ بالا می‌رود.¶اگر شهری را نخری، میان شما به مزایده می‌رود.¶پیش از تاس روی شهرهایت بزن تا بسازی، خانه بفروشی یا رهن بگذاری. شهر در رهن اجاره ندارد.¶🤝 معامله: شهرهای بدون خانه و پول را عوض کنید. در هر نوبت دو پیشنهاد داری.
تاس بینداز
خرید {g} به {n}
ساختن در {g} با {n}
رد شو
{n} بده و بیرون بیا
تلاش برای جفت
کل دارایی
آزاد
اجاره: {n}
گذشتن از شروع: +{n}
اجاره‌ی {g}: −{n}
مالیات: −{n}
برو به زندان! 🚓
بیرون از زندان 🔓
هنوز در زندان 🔒
فروش به بانک: +{n}
خرید {g}
ساختن در {g}
کارناوال! +{n}
فروش آرپا در میدان: +۱۰۰
ترافیک بوگوتا، پول تاکسی: −۶۰
جشنواره‌ی گل‌ها: دیگری ۴۰ هدیه می‌دهد
دیگری را به آخیاکو مهمان می‌کند: ۵۰ می‌دهد
پرواز مستقیم به شروع
بی‌بلیت سوار اتوبوس شد! برو به زندان
برداشت خوب قهوه: +۳۰ برای هر ملک
سواری با چیوا: ۳ خانه جلو
دارایی بیشتر
ورشکستگی
همه در بهشت
پارچیس کلمبیایی
بازی خانواده‌های کلمبیایی، برای دو نفر. چهار مهره‌ات را به بهشت برسان. برد: +۵ امتیاز.
مهره‌هایت در زندان شروع می‌کنند. با جفت بیرون می‌آیند: دو مهره؛ با ۱-۱ یا ۶-۶ هر چهار تا. اگر همه داخل باشند سه تلاش داری.¶هر تاس را با هر مهره‌ای که خواستی بازی کن. با جفت دوباره می‌اندازی.¶اگر دقیقاً روی مهره‌ی دیگری بیایی، به زندان برمی‌گردد، مگر در خانه‌های امن ⭐.¶سه جفت پشت سر هم: جلوترین مهره‌ات به بهشت می‌رود.¶رسیدن به بهشت عدد دقیق می‌خواهد. هر که چهار مهره را برساند می‌برد.¶🤖 با ربات‌ها چهار نفره می‌شود: گل 🌺 و طوطی 🦜 بین نوبت‌های شما خودشان حرکت می‌کنند و می‌توانند مهره بزنند. اگر ربات ببرد، کسی امتیاز نمی‌گیرد.
تلاش برای بیرون آمدن: {n}
روی یک مهره بزن تا حرکت کند
مهره‌ی دیگری رفت زندان! 😈
یک مهره به بهشت رسید! ✨
جفت! بیرون از زندان 🔓
سه جفت پشت سر هم! یک مهره تاج گرفت 👑
حرکتی ممکن نیست
برج ماهجونگ
{n} مانده
یک برج برای هر دو: نوبتی ۳ جفت مهره‌ی آزاد بردارید. هر کس امتیاز بیشتری بگیرد می‌برد: ۳+ امتیاز.
مهره‌ای آزاد است که چیزی رویش نباشد و یک طرفش باز باشد.¶در نوبتت سه جفت یکسان برمی‌داری، بعد نوبت عشقت است.¶حواست باشد چه چیزی را باز می‌کنی. اگر جفتی نماند، مهره‌ها خودشان بر می‌خورند.¶گل‌ها و فصل‌ها ۳ امتیاز، بادها و اژدهاها ۲، بقیه ۱.
جفت‌های مانده در این نوبت: {n}
راهنمایی
جفتی نمانده بود: مهره‌ها بر خوردند
امتیاز: تو {a} · {p} {b}
🏁 مسابقه‌ها
🃏 کارت و حافظه
برنده‌ی مسابقه‌ی سالسا در کالی: +۱۲۰
تعمیرات: −۲۵ برای هر خانه
برو تا وسیله‌ی نقلیه‌ی بعدی
پیدا کردن زمرد در موزو: +۱۵۰
جریمه‌ی طرح ترافیک: −۸۰
چیزی جا مانده: ۳ خانه عقب
سرناد وایناتو برای دیگری: ۳۰ می‌دهد
کمک همسایه‌ها: یک خانه‌ی رایگان در ارزان‌ترین شهر
برای ساختن روی شهری با حاشیه‌ی سبز بزن
مزایده
پیشنهاد {n}
کنار کشیدن
مزایده‌ی {g}
معامله
معامله با {p}
می‌دهی
می‌گیری
پول
فرستادن پیشنهاد
قبول
رد
فروش یک خانه: +{n}
رهن: +{n}
برداشتن رهن: −{n}
در رهن
استفاده از کارت آزادی
پیشنهاد {n}
{g} را در مزایده به {n} برد
کسی {g} را نخواست
پیشنهاد معامله می‌دهد
معامله را قبول کرد 🤝
معامله را رد کرد
رهن {g}
برداشتن رهن {g}
فروش یک خانه در {g}
کارت آزادی از زندان 🎟️
دور {n} · اجاره‌ها +{a}٪
چه کسانی بازی می‌کنند؟
با دو ربات 🤖
فقط ما دو نفر
یک ربات برد 🤖
یک ربات پارچیس را برد 🤖 دوباره؟
یک ربات زودتر رسید
گرفتن وام: +{n}
پس دادن وام: −{n}
بدهی به بانک: {n}
وام بانک: +{n}
پس دادن به بانک: −{n}
سود وام: −{n}
مصادره 🏦: از دست دادن {g}`,
    tr: `Pasur
İran’da aile akşamlarının kâğıt oyunu: on bir yap. Kazanmak: +4 puan.
Bir kart oyna ve onunla 11 eden kartları al (As = 1).¶Kız kızı, papaz papazı alır; vale, kız ve papaz dışında her şeyi alır.¶Sur: masayı valesiz boşaltmak, +5.¶Sonda: 7+ sinek 7, her as 1, her vale 1, sinek ikilisi 2, karo onlusu 3.
🔴 Klasikler
Nasıl oynanır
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
Çiftler: sen {a} · {p} {b}
Fotoğraflarınız kapalı. Sırayla iki tane açın: aynıysa senindir ve devam edersin. Kazanmak: +2 puan.
İki karta dokun. Aynıysa senin olur ve yine oynarsın.¶Değilse sıra sevgilinde, o da gördü. Aklında tut!¶En çok çift kazanır.
Yılbaşı
🎆 {y} neredeyse geldi: birlikte başlıyoruz
🎆 Mutlu {y}, aşkım! Birlikte bir yıl daha
Oyunlar
Yaz
80 kare. Sıran gelince zar at: bitişe 🏁 ilk ulaşan kazanır.¶🚓 Polis: seni geçtiğin son hapishaneye 🔒 götürür. 5 veya 6 ile ya da iki başarısız denemeden sonra çıkarsın.¶🔑 Anahtar: seni bir kez polisten kurtarır. ⛽ Benzin: sonraki zarın iki kat sayılır. 🌉 Köprü: +7.¶🚦 Kırmızı ışık: bir tur kaybedersin. 🕳️ Çukur: −5. 😜 Şaka: diğeri 4 geri gider.¶⚡ +3, 🍌 −2, ⭐ tekrar at, 🌀 yer değiştirin, 💗 sonraki kalbe uç. Çok gerideysen rüzgâr +1 verir.
🚓 Hapse!
🔑 Bir anahtar: bir kez hapisten kurtarır
🔑 Anahtar hapisten kurtardı
🚦 Kırmızı ışık: bir tur kaybeder
⛽ Benzin: sonraki zar iki kat sayılır
🕳️ Bir çukur: −5
🌉 Köprü: +7
😜 Şaka: diğeri 4 geri gider
🔒 Hâlâ hapiste
🔓 Özgür!
🔒 Hapiste: 5 veya 6 ile çıkılır
🇨🇴 Kolombiya oyunları
Kolombiya Turu
Şehir alın, ev yapın ve kira toplayın, Leticia'dan Bogotá'ya. Kazanmak: +5 puan.
Tur sınırı yok: birinin parası bitene kadar oynanır. Bir oyun genelde 2 saat kadar sürer; ara verip başka gün devam edebilirsiniz.¶Herkes 1500 🪙 ile başlar. İki zar at ve ilerle; çift gelirse tekrar atarsın.¶Boş bir şehre gelirsen satın alabilirsin. Diğerininse kira ödersin. Seninse inşa edebilirsin: en fazla dört ev 🏠, sonra bir otel 🏨.¶Bir rengin tüm şehirleri seninse kira iki katına çıkar ve zar atmadan önce oralarda inşa edebilirsin. Ne kadar çok ulaşım aracın varsa her biri o kadar kazandırır.¶Başlangıçtan geçince 200 alırsın.¶Üst üste üç çift ya da polis 🚓 seni hapse gönderir: çiftle, 50 ödeyerek ya da iki denemeden sonra çıkarsın.¶🏦 Kredi: banka 200'er 200'er, en fazla 600 verir. Başlangıçtan her geçişte %10 faiz ödersin; kendi turunda geri ödeyebilirsin.¶Paran yetmezse banka sırayla evlerini yarı fiyatına alır, şehirlerini ipotek eder, kredi verir ve en son şehirlerine haciz koyar. Haczedilen şehir yeniden boşa çıkar. Ancak paran da malın da kalmayınca kaybedersin.¶Her 10 turda kiralar %10 artar.¶Bir şehri almazsan aranızda açık artırmaya çıkar.¶Zar atmadan önce şehirlerine dokunup inşa edebilir, ev satabilir ya da ipotek edebilirsin. İpotekli şehir kira getirmez.¶🤝 Pazarlık: evsiz şehirleri ve parayı takas edin. Tur başına iki teklif hakkı var.
Zarları at
{g} şehrini {n} karşılığında al
{g} şehrinde {n} karşılığında inşa et
Geç
{n} öde ve çık
Çift dene
Toplam varlık
Boş
Kira: {n}
Başlangıçtan geçti: +{n}
{g} kirası: −{n}
Vergi: −{n}
Hapse! 🚓
Hapisten çıktı 🔓
Hâlâ hapiste 🔒
Bankaya sattı: +{n}
Satın aldı: {g}
İnşa etti: {g}
Karnaval! +{n}
Meydanda arepa sattı: +100
Bogotá'da trafik, taksi parası: −60
Çiçek Festivali: diğeri 40 hediye eder
Diğerine ajiaco ısmarlar: 50 verir
Başlangıca direkt uçuş
Otobüse kaçak bindi! Hapse
İyi kahve hasadı: her mülk için +30
Chiva ile yolculuk: 3 kare ileri
Daha çok varlık
İflas
Hepsi cennette
Parqués
Kolombiyalı ailelerin oyunu, iki kişilik. Dört taşını cennete götür. Kazanmak: +5 puan.
Taşların hapiste başlar. Çift zarla çıkılır: iki taş; 1-1 veya 6-6 ile dördü birden. Hepsi içerideyse üç denemen var.¶Her zarı istediğin taşla kullan. Çift gelirse tekrar atarsın.¶Diğerinin tam üstüne gelirsen taşı hapse döner, güvenli kareler ⭐ hariç.¶Üst üste üç çift: en öndeki taşın cennete çıkar.¶Cennete tam sayıyla ulaşılır. Dördünü de çıkaran kazanır.¶🤖 Botlarla dört kişi olursunuz: Çiçek 🌺 ve Papağan 🦜 sıralarınız arasında kendileri oynar ve taş da yiyebilir. Bot kazanırsa kimse puan almaz.
Çıkmak için deneme: {n}
Oynatmak için bir taşa dokun
Diğer taş hapse! 😈
Bir taş cennette! ✨
Çift! Hapisten çıkıyorlar 🔓
Üst üste üç çift! Bir taş taç giydi 👑
Mümkün hamle yok
Mahjong kulesi
{n} kaldı
İkiniz için tek kule: sırayla 3 çift boş taş alın. En çok puan kazanır: +3 puan.
Üstünde taş olmayan ve bir yanı açık olan taş boştur.¶Sıranda üç aynı çift alırsın, sonra sıra sevgilinde.¶Neyi açtığına dikkat et. Çift kalmazsa taşlar kendiliğinden karışır.¶Çiçekler ve mevsimler 3 puan, rüzgârlar ve ejderhalar 2, diğerleri 1.
Bu turda kalan çift: {n}
İpucu
Çift kalmamıştı: taşlar karıştırıldı
Puan: sen {a} · {p} {b}
🏁 Yarışlar
🃏 Kartlar ve hafıza
Cali'deki salsa yarışmasını kazandı: +120
Tamirat: ev başına −25
Sonraki ulaşım aracına kadar ilerler
Muzo'da zümrüt buldu: +150
Trafik kısıtlaması cezası: −80
Bir şey unuttu: 3 kare geri
Diğerine vallenato serenadı: 30 verir
Komşular yardım etti: en ucuz şehrine bedava bir ev
İnşa etmek için yeşil kenarlı bir şehre dokun
Açık artırma
{n} teklif et
Çekil
Açık artırma: {g}
Pazarlık
{p} ile takas
Verdiğin
Aldığın
Para
Teklifi gönder
Kabul et
Reddet
Bir ev sat: +{n}
İpotek et: +{n}
İpoteği kaldır: −{n}
İpotekli
Çıkış kartını kullan
{n} teklif etti
Açık artırmayı kazandı: {g}, {n}
Kimse istemedi: {g}
Takas öneriyor
Takası kabul etti 🤝
Takası reddetti
İpotek etti: {g}
İpoteği kaldırdı: {g}
Bir ev sattı: {g}
Hapisten bedava çıkış kartı 🎟️
Tur {n} · kiralar +%{a}
Kimler oynuyor?
İki botla 🤖
Sadece ikimiz
Bir bot kazandı 🤖
Parqués oyununu bir bot kazandı 🤖 Rövanş?
Bir bot önce vardı
Kredi çek: +{n}
Krediyi öde: −{n}
Bankaya borcu: {n}
Banka kredisi: +{n}
Bankaya geri ödedi: −{n}
Faiz: −{n}
Haciz 🏦: {g} gitti`,
    ru: `Пасур
Карточная игра иранских семейных вечеров: собери одиннадцать. Победа: +4 очка.
Сыграй карту и забери со стола те, что дают с ней 11 (туз = 1).¶Дама берёт даму, король короля, валет берёт всё, кроме королей и дам.¶Сур: очистить стол без валета, +5.¶В конце: от 7 треф 7, туз 1, валет 1, двойка треф 2, десятка бубен 3.
🔴 Классика
Как играть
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
Пары: ты {a} · {p} {b}
Ваши фото рубашкой вверх. По очереди открывайте по две: совпали — забираешь и продолжаешь. Победа: +2 очка.
Нажми две карты. Совпали — они твои, ходи ещё.¶Нет — ход другого, и карты видны обоим. Запоминай!¶Побеждает тот, у кого больше пар.
Новый год
🎆 Скоро {y}: начнём его вместе
🎆 С новым {y} годом, любовь моя! Ещё один год вместе
Игры
Написать
80 клеток. Бросай кубик в свой ход: кто первым дойдёт до финиша 🏁, тот победил.¶🚓 Полиция: отвозит в последнюю пройденную тюрьму 🔒. Выйти можно с 5 или 6 либо после двух неудач.¶🔑 Ключ: один раз спасает от полиции. ⛽ Бензин: следующий бросок считается вдвойне. 🌉 Мост: +7.¶🚦 Светофор: пропуск хода. 🕳️ Яма: −5. 😜 Шутка: соперник отходит на 4 назад.¶⚡ +3, 🍌 −2, ⭐ ещё бросок, 🌀 обмен местами, 💗 полёт к следующему сердцу. Если сильно отстаёшь, ветер даёт +1.
🚓 В тюрьму!
🔑 Ключ: один раз спасает от тюрьмы
🔑 Ключ спас от тюрьмы
🚦 Красный свет: пропуск хода
⛽ Бензин: следующий бросок вдвойне
🕳️ Яма: −5
🌉 Мост: +7
😜 Шутка: соперник отходит на 4 назад
🔒 Всё ещё в тюрьме
🔓 На свободе!
🔒 В тюрьме: выход с 5 или 6
🇨🇴 Игры Колумбии
Вокруг Колумбии
Покупайте города, стройте дома и собирайте аренду, от Летисии до Боготы. Победа: +5 очков.
Ограничения по ходам нет: играете, пока у кого-то не кончатся деньги. Партия обычно длится около 2 часов; можно сделать паузу и продолжить в другой день.¶У каждого 1500 🪙. Бросай два кубика и иди вперёд; за дубль — ещё один бросок.¶Свободный город можно купить. За чужой платишь аренду. В своём можно строить: до четырёх домов 🏠, а потом отель 🏨.¶Если все города одного цвета твои, аренда удваивается и в них можно строить до броска. Чем больше у тебя транспорта, тем больше приносит каждый.¶За проход старта — 200.¶Три дубля подряд или полиция 🚓 отправляют в тюрьму: выход за дубль, за 50 или после двух попыток.¶🏦 Кредиты: банк даёт по 200, всего до 600. За каждый проход старта платишь 10 % процентов, вернуть можно в свой ход.¶Если денег не хватает, банк по порядку покупает дома за полцены, берёт города в залог, даёт кредит и в конце забирает города. Они снова становятся свободными. Ты проигрываешь, только когда нет ни денег, ни имущества.¶Каждые 10 раундов аренда растёт на 10 %.¶Если не купить город, он уходит на аукцион между вами.¶Перед броском нажимай на свои города, чтобы строить, продавать дома или закладывать. Заложенный город не приносит аренду.¶🤝 Обмен: меняйтесь городами без домов и деньгами. За ход — два предложения.
Бросить кубики
Купить {g} за {n}
Построить: {g}, цена {n}
Пропустить
Заплатить {n} и выйти
Попробовать дубль
Всё имущество
Свободно
Аренда: {n}
Проход старта: +{n}
Аренда, {g}: −{n}
Налоги: −{n}
В тюрьму! 🚓
Выход из тюрьмы 🔓
Всё ещё в тюрьме 🔒
Продажа банку: +{n}
Покупка: {g}
Стройка: {g}
Карнавал! +{n}
Продажа арепас на площади: +100
Пробка в Боготе, оплата такси: −60
Фестиваль цветов: подарок 40 от соперника
Угощает соперника супом ахиако: отдаёт 50
Прямой рейс на старт
Проезд в автобусе без билета! В тюрьму
Хороший урожай кофе: +30 за каждое владение
Поездка на чиве: 3 клетки вперёд
Больше имущества
Банкротство
Все на небесах
Паркес
Любимая игра колумбийских семей, для двоих. Приведи четыре фишки на небеса. Победа: +5 очков.
Фишки начинают в тюрьме. Выход — за дубль: две фишки, а при 1-1 или 6-6 все четыре. Если все внутри, есть три попытки.¶Каждый кубик можно сыграть любой фишкой. За дубль — ещё один бросок.¶Если встать точно на фишку соперника, она вернётся в тюрьму, кроме безопасных клеток ⭐.¶Три дубля подряд: самая передняя фишка попадает на небеса.¶На небеса нужно точное число. Побеждает тот, кто приведёт все четыре.¶🤖 С ботами вас четверо: Цветок 🌺 и Попугай 🦜 ходят сами между вашими ходами и тоже могут бить фишки. Если победит бот, очков никто не получает.
Попытки выйти: {n}
Нажми на фишку, чтобы пойти
Фишка соперника — в тюрьму! 😈
Фишка на небесах! ✨
Дубль! Выход из тюрьмы 🔓
Три дубля подряд! Фишка коронована 👑
Нет возможных ходов
Башня маджонг
Осталось {n}
Одна башня на двоих: по очереди снимайте 3 пары свободных костей. Больше очков — победа: +3 очка.
Кость свободна, если сверху ничего нет и открыта одна сторона.¶В свой ход снимаешь три одинаковые пары, потом ход другого.¶Смотри, что открываешь. Если пар нет, кости перемешаются сами.¶Цветы и сезоны 3 очка, ветры и драконы 2, остальные 1.
Осталось пар в этом ходу: {n}
Подсказка
Пар не осталось: кости перемешаны
Очки: ты {a} · {p} {b}
🏁 Гонки
🃏 Карты и память
Победа на конкурсе сальсы в Кали: +120
Ремонт: −25 за каждый дом
Вперёд до следующего транспорта
Находка изумруда в Музо: +150
Штраф за въезд в запретный день: −80
Что-то забыто: 3 клетки назад
Серенада вальенато для соперника: отдаёт 30
Соседи помогли: бесплатный дом в самом дешёвом городе
Нажми на город с зелёной рамкой, чтобы строить
На аукцион
Поставить {n}
Выйти
Аукцион: {g}
Обмен
Сделка: {p}
Отдаёшь
Получаешь
Деньги
Отправить предложение
Принять
Отклонить
Продать дом: +{n}
Заложить: +{n}
Выкупить залог: −{n}
В залоге
Использовать карту выхода
Ставка {n}
Аукцион выигран: {g} за {n}
Никто не захотел: {g}
Предлагает сделку
Сделка принята 🤝
Сделка отклонена
Залог: {g}
Залог выкуплен: {g}
Продажа дома: {g}
Карта бесплатного выхода из тюрьмы 🎟️
Раунд {n} · аренда +{a} %
Кто играет?
С двумя ботами 🤖
Только мы вдвоём
Победил бот 🤖
В паркес победил бот 🤖 Реванш?
Бот пришёл первым
Взять кредит: +{n}
Вернуть кредит: −{n}
Долг банку: {n}
Кредит банка: +{n}
Возврат банку: −{n}
Проценты: −{n}
Конфискация 🏦: {g}`,
    uk: `Пасур
Карткова гра іранських родинних вечорів: збери одинадцять. Перемога: +4 бали.
Зіграй карту й забери зі столу ті, що дають із нею 11 (туз = 1).¶Дама бере даму, король короля, валет бере все, крім королів і дам.¶Сур: очистити стіл без валета, +5.¶Наприкінці: від 7 треф 7, туз 1, валет 1, двійка треф 2, десятка бубон 3.
🔴 Класика
Як грати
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
Пари: ти {a} · {p} {b}
Ваші фото сорочкою догори. По черзі відкривайте по дві: збіглися — забираєш і продовжуєш. Перемога: +2 бали.
Натисни дві карти. Збіглися — вони твої, ходи ще.¶Ні — хід іншого, і карти видно обом. Запам’ятовуй!¶Перемагає той, у кого більше пар.
Новий рік
🎆 Скоро {y}: почнемо його разом
🎆 З новим {y} роком, кохання моє! Ще один рік разом
Ігри
Написати
80 клітинок. Кидай кубик у свій хід: хто перший дійде до фінішу 🏁, той переміг.¶🚓 Поліція: відвозить до останньої пройденої в'язниці 🔒. Вийти можна з 5 або 6 чи після двох невдач.¶🔑 Ключ: один раз рятує від поліції. ⛽ Бензин: наступний кидок рахується подвійно. 🌉 Міст: +7.¶🚦 Світлофор: пропуск ходу. 🕳️ Яма: −5. 😜 Жарт: суперник відходить на 4 назад.¶⚡ +3, 🍌 −2, ⭐ ще кидок, 🌀 обмін місцями, 💗 політ до наступного серця. Якщо дуже відстаєш, вітер дає +1.
🚓 До в'язниці!
🔑 Ключ: один раз рятує від в'язниці
🔑 Ключ врятував від в'язниці
🚦 Червоне світло: пропуск ходу
⛽ Бензин: наступний кидок подвійно
🕳️ Яма: −5
🌉 Міст: +7
😜 Жарт: суперник відходить на 4 назад
🔒 Досі у в'язниці
🔓 На волі!
🔒 У в'язниці: вихід з 5 або 6
🇨🇴 Ігри Колумбії
Навколо Колумбії
Купуйте міста, будуйте будинки й збирайте оренду, від Летисії до Боготи. Перемога: +5 балів.
Обмеження ходів немає: граєте, поки в когось не скінчаться гроші. Партія зазвичай триває близько 2 годин; можна зробити паузу й продовжити іншого дня.¶У кожного 1500 🪙. Кидай два кубики та йди вперед; за дубль — ще один кидок.¶Вільне місто можна купити. За чуже платиш оренду. У своєму можна будувати: до чотирьох будинків 🏠, а потім готель 🏨.¶Якщо всі міста одного кольору твої, оренда подвоюється і в них можна будувати до кидка. Що більше в тебе транспорту, то більше приносить кожен.¶За прохід старту — 200.¶Три дублі поспіль або поліція 🚓 відправляють до в'язниці: вихід за дубль, за 50 або після двох спроб.¶🏦 Кредити: банк дає по 200, загалом до 600. За кожен прохід старту платиш 10 % відсотків, повернути можна у свій хід.¶Якщо грошей бракує, банк по черзі купує будинки за пів ціни, бере міста в заставу, дає кредит і наприкінці забирає міста. Вони знову стають вільними. Ти програєш, лише коли немає ні грошей, ні майна.¶Кожні 10 раундів оренда зростає на 10 %.¶Якщо не купити місто, воно йде на аукціон між вами.¶Перед кидком торкайся своїх міст, щоб будувати, продавати будинки або заставляти. Заставлене місто не дає оренди.¶🤝 Обмін: міняйтеся містами без будинків і грошима. За хід — дві пропозиції.
Кинути кубики
Купити {g} за {n}
Збудувати: {g}, ціна {n}
Пропустити
Заплатити {n} і вийти
Спробувати дубль
Усе майно
Вільно
Оренда: {n}
Прохід старту: +{n}
Оренда, {g}: −{n}
Податки: −{n}
До в'язниці! 🚓
Вихід із в'язниці 🔓
Досі у в'язниці 🔒
Продаж банку: +{n}
Купівля: {g}
Будівництво: {g}
Карнавал! +{n}
Продаж арепас на площі: +100
Затор у Боготі, оплата таксі: −60
Фестиваль квітів: подарунок 40 від суперника
Пригощає суперника супом ахіако: віддає 50
Прямий рейс на старт
Проїзд в автобусі без квитка! До в'язниці
Добрий урожай кави: +30 за кожне володіння
Поїздка на чиві: 3 клітинки вперед
Більше майна
Банкрутство
Усі на небесах
Паркес
Улюблена гра колумбійських родин, для двох. Приведи чотири фішки на небеса. Перемога: +5 балів.
Фішки починають у в'язниці. Вихід — за дубль: дві фішки, а при 1-1 або 6-6 усі чотири. Якщо всі всередині, є три спроби.¶Кожен кубик можна зіграти будь-якою фішкою. За дубль — ще один кидок.¶Якщо стати точно на фішку суперника, вона повернеться до в'язниці, крім безпечних клітинок ⭐.¶Три дублі поспіль: найперша фішка потрапляє на небеса.¶На небеса потрібне точне число. Перемагає той, хто приведе всі чотири.¶🤖 З ботами вас четверо: Квітка 🌺 і Папуга 🦜 ходять самі між вашими ходами й теж можуть бити фішки. Якщо переможе бот, балів ніхто не отримує.
Спроби вийти: {n}
Торкнися фішки, щоб піти
Фішка суперника — до в'язниці! 😈
Фішка на небесах! ✨
Дубль! Вихід із в'язниці 🔓
Три дублі поспіль! Фішка коронована 👑
Немає можливих ходів
Вежа маджонг
Лишилося {n}
Одна вежа на двох: по черзі знімайте 3 пари вільних кісток. Більше балів — перемога: +3 бали.
Кістка вільна, якщо зверху нічого немає й відкритий один бік.¶У свій хід знімаєш три однакові пари, потім хід іншого.¶Дивись, що відкриваєш. Якщо пар немає, кістки перемішаються самі.¶Квіти й пори року 3 бали, вітри й дракони 2, решта 1.
Лишилося пар у цьому ході: {n}
Підказка
Пар не лишилося: кістки перемішано
Бали: ти {a} · {p} {b}
🏁 Перегони
🃏 Карти й пам’ять
Перемога на конкурсі сальси в Калі: +120
Ремонт: −25 за кожен будинок
Уперед до наступного транспорту
Знахідка смарагду в Музо: +150
Штраф за в'їзд у заборонений день: −80
Щось забуто: 3 клітинки назад
Серенада вальєнато для суперника: віддає 30
Сусіди допомогли: безплатний будинок у найдешевшому місті
Торкнися міста із зеленою рамкою, щоб будувати
На аукціон
Поставити {n}
Вийти
Аукціон: {g}
Обмін
Угода: {p}
Віддаєш
Отримуєш
Гроші
Надіслати пропозицію
Прийняти
Відхилити
Продати будинок: +{n}
Заставити: +{n}
Викупити заставу: −{n}
У заставі
Використати картку виходу
Ставка {n}
Аукціон виграно: {g} за {n}
Ніхто не захотів: {g}
Пропонує угоду
Угоду прийнято 🤝
Угоду відхилено
Застава: {g}
Заставу викуплено: {g}
Продаж будинку: {g}
Картка безплатного виходу з в'язниці 🎟️
Раунд {n} · оренда +{a} %
Хто грає?
З двома ботами 🤖
Лише ми вдвох
Переміг бот 🤖
У паркес переміг бот 🤖 Реванш?
Бот прийшов першим
Взяти кредит: +{n}
Повернути кредит: −{n}
Борг банку: {n}
Кредит банку: +{n}
Повернення банку: −{n}
Відсотки: −{n}
Конфіскація 🏦: {g}`,
    pl: `Pasur
Karciana gra irańskich wieczorów rodzinnych: zbierz jedenaście. Wygrana: +4 punkty.
Zagraj kartę i weź ze stołu te, które dają z nią 11 (as = 1).¶Dama bierze damę, król króla, walet bierze wszystko oprócz króli i dam.¶Sur: opróżnij stół bez waleta, +5.¶Na koniec: od 7 trefli 7, as 1, walet 1, dwójka trefl 2, dziesiątka karo 3.
🔴 Klasyki
Jak grać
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
Pary: ty {a} · {p} {b}
Wasze zdjęcia zakryte. Na zmianę odkrywajcie po dwa: pasują, to bierzesz i grasz dalej. Wygrana: +2 punkty.
Dotknij dwóch kart. Pasują, to są twoje i grasz dalej.¶Jeśli nie, kolej drugiej osoby, która też je widziała. Pamiętaj!¶Więcej par wygrywa.
Sylwester
🎆 Już prawie {y}: zaczniemy go razem
🎆 Szczęśliwego {y}, kochanie! Kolejny rok razem
Gry
Napisz
80 pól. Rzuć kostką w swojej turze: wygrywa, kto pierwszy dotrze do mety 🏁.¶🚓 Policja: zabiera do ostatniego miniętego więzienia 🔒. Wychodzisz z 5 lub 6 albo po dwóch nieudanych próbach.¶🔑 Klucz: raz ratuje przed policją. ⛽ Benzyna: następny rzut liczy się podwójnie. 🌉 Most: +7.¶🚦 Światła: tracisz turę. 🕳️ Dziura: −5. 😜 Żart: druga osoba cofa się o 4.¶⚡ +3, 🍌 −2, ⭐ rzucasz jeszcze raz, 🌀 zamiana miejsc, 💗 lot do następnego serca. Gdy jesteś daleko z tyłu, wiatr daje +1.
🚓 Do więzienia!
🔑 Klucz: raz ratuje przed więzieniem
🔑 Klucz uratował przed więzieniem
🚦 Czerwone światło: utrata tury
⛽ Benzyna: następny rzut liczy się podwójnie
🕳️ Dziura: −5
🌉 Most: +7
😜 Żart: druga osoba cofa się o 4
🔒 Nadal w więzieniu
🔓 Na wolności!
🔒 W więzieniu: wyjście z 5 lub 6
🇨🇴 Gry z Kolumbii
Dookoła Kolumbii
Kupujcie miasta, stawiajcie domy i pobierajcie czynsz, od Leticii po Bogotę. Wygrana: +5 punktów.
Nie ma limitu tur: gracie, aż komuś skończą się pieniądze. Partia trwa zwykle około 2 godzin; możecie przerwać i grać dalej innego dnia.¶Każde zaczyna z 1500 🪙. Rzuć dwiema kostkami i idź; przy dublecie rzucasz jeszcze raz.¶Wolne miasto możesz kupić. Za cudze płacisz czynsz. W swoim możesz budować: do czterech domów 🏠, a potem hotel 🏨.¶Mając wszystkie miasta jednego koloru, pobierasz podwójny czynsz i możesz w nich budować przed rzutem. Im więcej masz środków transportu, tym więcej zarabia każdy.¶Za przejście przez start dostajesz 200.¶Trzy dublety z rzędu lub policja 🚓 wysyłają do więzienia: wychodzisz z dubletem, za 50 albo po dwóch próbach.¶🏦 Kredyty: bank pożycza po 200, łącznie do 600. Za każde przejście przez start płacisz 10% odsetek, a spłacić możesz w swojej turze.¶Gdy brakuje pieniędzy, bank kolejno kupuje domy za pół ceny, zastawia miasta, udziela kredytu, a na końcu zajmuje miasta. Zajęte miasto znów jest wolne. Przegrywasz dopiero, gdy nie masz ani pieniędzy, ani majątku.¶Co 10 rund czynsze rosną o 10%.¶Jeśli nie kupisz miasta, trafia na licytację między wami.¶Przed rzutem dotknij swoich miast, aby budować, sprzedawać domy lub je zastawić. Zastawione miasto nie daje czynszu.¶🤝 Negocjuj: wymieniajcie miasta bez domów i pieniądze. Na turę są dwie oferty.
Rzuć kostkami
Kup {g} za {n}
Buduj: {g}, koszt {n}
Pomiń
Zapłać {n} i wyjdź
Spróbuj dubletu
Cały majątek
Wolne
Czynsz: {n}
Przejście przez start: +{n}
Czynsz, {g}: −{n}
Podatki: −{n}
Do więzienia! 🚓
Wyjście z więzienia 🔓
Nadal w więzieniu 🔒
Sprzedaż bankowi: +{n}
Zakup: {g}
Budowa: {g}
Karnawał! +{n}
Sprzedaż arep na placu: +100
Korek w Bogocie, opłata za taksówkę: −60
Festiwal Kwiatów: prezent 40 od drugiej osoby
Zaprasza drugą osobę na ajiaco: daje 50
Lot prosto na start
Jazda autobusem na gapę! Do więzienia
Dobre zbiory kawy: +30 za każdą własność
Przejażdżka chivą: 3 pola do przodu
Większy majątek
Bankructwo
Wszystkie w niebie
Parqués
Gra kolumbijskich rodzin, dla dwojga. Doprowadź cztery pionki do nieba. Wygrana: +5 punktów.
Pionki zaczynają w więzieniu. Wychodzi się z dubletem: dwa pionki, a przy 1-1 lub 6-6 wszystkie cztery. Gdy wszystkie są w środku, masz trzy próby.¶Każdą kostkę możesz zagrać dowolnym pionkiem. Przy dublecie rzucasz jeszcze raz.¶Gdy staniesz dokładnie na pionku drugiej osoby, wraca do więzienia, oprócz bezpiecznych pól ⭐.¶Trzy dublety z rzędu: twój pierwszy pionek idzie do nieba.¶Do nieba potrzebna jest dokładna liczba. Wygrywa, kto doprowadzi wszystkie cztery.¶🤖 Z botami gracie we czworo: Kwiat 🌺 i Papuga 🦜 ruszają się same między waszymi turami i też mogą zbijać pionki. Gdy wygra bot, nikt nie dostaje punktów.
Próby wyjścia: {n}
Dotknij pionka, aby go przesunąć
Drugi pionek do więzienia! 😈
Pionek w niebie! ✨
Dublet! Wyjście z więzienia 🔓
Trzy dublety z rzędu! Pionek w koronie 👑
Brak możliwych ruchów
Wieża mahjong
Zostało {n}
Jedna wieża dla dwojga: na zmianę zdejmujcie 3 pary wolnych kamieni. Więcej punktów wygrywa: +3 punkty.
Kamień jest wolny, gdy nic na nim nie leży i ma otwarty bok.¶W swojej turze zdejmujesz trzy pary, potem kolej drugiej osoby.¶Uważaj, co odsłaniasz. Gdy brak par, kamienie tasują się same.¶Kwiaty i pory roku 3 punkty, wiatry i smoki 2, reszta 1.
Par do zdjęcia w tej turze: {n}
Podpowiedź
Nie było już par: kamienie przetasowano
Punkty: ty {a} · {p} {b}
🏁 Wyścigi
🃏 Karty i pamięć
Wygrana w konkursie salsy w Cali: +120
Naprawy: −25 za każdy dom
Dalej do następnego transportu
Znaleziony szmaragd w Muzo: +150
Mandat za jazdę w zakazany dzień: −80
Coś zostało w domu: 3 pola wstecz
Serenada vallenato dla drugiej osoby: daje 30
Sąsiedzi pomogli: darmowy dom w najtańszym mieście
Dotknij miasta z zieloną ramką, aby budować
Licytacja
Daj {n}
Rezygnuj
Licytacja: {g}
Negocjuj
Umowa: {p}
Dajesz
Dostajesz
Pieniądze
Wyślij ofertę
Przyjmij
Odrzuć
Sprzedaj dom: +{n}
Zastaw: +{n}
Wykup zastaw: −{n}
Zastawione
Użyj karty wyjścia
Oferta {n}
Wygrana licytacja: {g} za {n}
Nikt nie chciał: {g}
Proponuje umowę
Przyjmuje umowę 🤝
Odrzuca umowę
Zastaw: {g}
Wykup zastawu: {g}
Sprzedaż domu: {g}
Karta darmowego wyjścia z więzienia 🎟️
Runda {n} · czynsze +{a}%
Kto gra?
Z dwoma botami 🤖
Tylko my dwoje
Wygrał bot 🤖
Bot wygrał w parqués 🤖 Rewanż?
Bot dotarł pierwszy
Weź kredyt: +{n}
Spłać kredyt: −{n}
Dług w banku: {n}
Kredyt z banku: +{n}
Spłata do banku: −{n}
Odsetki: −{n}
Zajęcie 🏦: {g}`,
    ar: `باسور
لعبة ورق الأمسيات العائلية في إيران: اجمع أحد عشر. الفوز: +4 نقاط.
العب ورقة وخذ من الطاولة ما يكمل معها 11 (الآس = 1).¶البنت تأخذ بنتًا، والشايب شايبًا، والولد يأخذ كل شيء عدا الشايب والبنت.¶سور: إفراغ الطاولة بلا ولد، +5.¶في النهاية: 7 سباتي فأكثر 7، كل آس 1، كل ولد 1، اثنان السباتي 2، عشرة الديناري 3.
🔴 كلاسيكيات
طريقة اللعب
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
الأزواج: أنت {a} · {p} {b}
صوركما مقلوبة. بالتناوب اكشفا اثنتين: إن تطابقتا فهما لك وتتابع. الفوز: +2 نقطة.
المس بطاقتين. إن تطابقتا فهما لك وتلعب مجددًا.¶وإلا فالدور لحبيبك وقد رآهما أيضًا. تذكّر!¶الأكثر أزواجًا يفوز.
ليلة رأس السنة
🎆 اقتربت سنة {y}: سنبدؤها معًا
🎆 سنة {y} سعيدة يا حبيبي! عام آخر معًا
الألعاب
اكتب
٨٠ خانة. ارمِ النرد في دورك: من يصل أولًا إلى النهاية 🏁 يفوز.¶🚓 الشرطة: تأخذك إلى آخر سجن 🔒 مررت به. تخرج برقم ٥ أو ٦، أو بعد محاولتين فاشلتين.¶🔑 المفتاح: ينقذك من الشرطة مرة واحدة. ⛽ الوقود: رميتك التالية مضاعفة. 🌉 الجسر: +٧.¶🚦 إشارة حمراء: يضيع عليك دور. 🕳️ حفرة: −٥. 😜 مزحة: يرجع الآخر ٤ خانات.¶⚡ +٣، 🍌 −٢، ⭐ ارمِ مرة أخرى، 🌀 تبادل الأماكن، 💗 طيران إلى القلب التالي. إذا تأخرت كثيرًا تعطيك الريح +١.
🚓 إلى السجن!
🔑 مفتاح: ينقذ من السجن مرة واحدة
🔑 المفتاح أنقذ من السجن
🚦 إشارة حمراء: يضيع دور
⛽ وقود: الرمية التالية مضاعفة
🕳️ حفرة: −٥
🌉 جسر: +٧
😜 مزحة: يرجع الآخر ٤ خانات
🔒 ما زال في السجن
🔓 حر!
🔒 في السجن: الخروج برقم ٥ أو ٦
🇨🇴 ألعاب من كولومبيا
جولة في كولومبيا
اشتروا المدن وابنوا البيوت واجمعوا الإيجار، من ليتيسيا إلى بوغوتا. الفوز: +٥ نقاط.
لا حد للأدوار: تلعبان حتى ينفد مال أحدكما. تستغرق اللعبة عادة نحو ساعتين، ويمكنكما التوقف والمتابعة في يوم آخر.¶يبدأ كل واحد بـ١٥٠٠ 🪙. ارمِ نردين وتقدم؛ عند التطابق ترمي مرة أخرى.¶المدينة الحرة يمكنك شراؤها. إن كانت للآخر تدفع الإيجار. وإن كانت لك يمكنك البناء: حتى أربعة بيوت 🏠 ثم فندق 🏨.¶إذا ملكت كل مدن اللون نفسه يتضاعف الإيجار ويمكنك البناء فيها قبل الرمي. كلما ملكت وسائل نقل أكثر زاد دخل كل واحدة.¶عند المرور بالبداية تأخذ ٢٠٠.¶ثلاثة تطابقات متتالية أو الشرطة 🚓 ترسلك إلى السجن: تخرج بالتطابق أو بدفع ٥٠ أو بعد محاولتين.¶🏦 القروض: يقرض البنك ٢٠٠ في كل مرة وحتى ٦٠٠. كلما مررت بالبداية تدفع ١٠٪ فوائد، ويمكنك السداد في دورك.¶إذا لم يكفِ مالك فالبنك بالترتيب: يشتري بيوتك بنصف السعر، ويرهن مدنك، ويقرضك، وأخيرًا يحجز مدنك. المدينة المحجوزة تعود حرة. تخسر فقط عندما لا يبقى لديك مال ولا أملاك.¶كل ١٠ جولات ترتفع الإيجارات ١٠٪.¶إذا لم تشترِ المدينة تُعرض في مزاد بينكما.¶قبل الرمي المس مدنك للبناء أو بيع البيوت أو الرهن. المدينة المرهونة لا تجمع إيجارًا.¶🤝 تفاوض: تبادلا المدن الخالية من البيوت والمال. لكل دور عرضان.
ارمِ النردين
اشترِ {g} مقابل {n}
ابنِ في {g} مقابل {n}
تخطَّ
ادفع {n} واخرج
حاول التطابق
كل الأملاك
حرة
الإيجار: {n}
المرور بالبداية: +{n}
إيجار {g}: −{n}
ضرائب: −{n}
إلى السجن! 🚓
خروج من السجن 🔓
ما زال في السجن 🔒
بيع للبنك: +{n}
شراء {g}
بناء في {g}
كرنفال! +{n}
بيع الأريبا في الساحة: +١٠٠
زحام في بوغوتا، أجرة التاكسي: −٦٠
مهرجان الزهور: الآخر يهدي ٤٠
دعوة الآخر إلى الأخياكو: يعطيه ٥٠
رحلة مباشرة إلى البداية
ركوب الحافلة بلا تذكرة! إلى السجن
محصول قهوة جيد: +٣٠ لكل ملك
رحلة في التشيفا: ٣ خانات إلى الأمام
الأملاك الأكثر
إفلاس
كلها في السماء
باركيس
لعبة العائلات الكولومبية، لشخصين. أوصل قطعك الأربع إلى السماء. الفوز: +٥ نقاط.
تبدأ قطعك في السجن. الخروج بالتطابق: قطعتان، ومع ١-١ أو ٦-٦ الأربع كلها. إن كانت كلها في الداخل فلك ثلاث محاولات.¶استعمل كل نرد مع أي قطعة تريد. عند التطابق ترمي مرة أخرى.¶إذا وقفت تمامًا على قطعة الآخر تعود إلى السجن، إلا في الخانات الآمنة ⭐.¶ثلاثة تطابقات متتالية: تصعد أكثر قطعك تقدمًا إلى السماء.¶الوصول إلى السماء يحتاج الرقم المضبوط. يفوز من يوصل الأربع.¶🤖 مع الروبوتات تصبحون أربعة: الزهرة 🌺 والببغاء 🦜 يلعبان وحدهما بين دوريكما ويمكنهما أكل القطع. إذا فاز روبوت فلا أحد يكسب نقاطًا.
محاولات الخروج: {n}
المس قطعة لتحريكها
قطعة الآخر إلى السجن! 😈
قطعة في السماء! ✨
تطابق! خروج من السجن 🔓
ثلاثة تطابقات متتالية! قطعة تُتوَّج 👑
لا حركة ممكنة
برج الماهجونغ
بقي {n}
برج واحد لكما: بالتناوب أزيلا 3 أزواج من الأحجار الحرة. الأكثر نقاطًا يفوز: +3 نقاط.
الحجر حر إذا لم يكن فوقه شيء وكان أحد جانبيه مفتوحًا.¶في دورك تزيل ثلاثة أزواج متشابهة، ثم يأتي دور حبيبك.¶انتبه لما تكشفه. إن لم تبقَ أزواج تُخلط الأحجار تلقائيًا.¶الزهور والفصول 3 نقاط، الرياح والتنانين 2، والباقي 1.
الأزواج المتبقية في هذا الدور: {n}
تلميح
لم تبقَ أزواج: خُلطت الأحجار
النقاط: أنت {a} · {p} {b}
🏁 السباقات
🃏 البطاقات والذاكرة
الفوز بمسابقة السالسا في كالي: +١٢٠
إصلاحات: −٢٥ لكل بيت
التقدم إلى وسيلة النقل التالية
العثور على زمردة في موزو: +١٥٠
غرامة قيادة في يوم ممنوع: −٨٠
نسيان شيء: ٣ خانات إلى الوراء
سيرينادا فاييناتو للآخر: يعطيه ٣٠
الجيران يساعدون: بيت مجاني في أرخص مدينة
المس مدينة ذات إطار أخضر للبناء
مزاد
زايد إلى {n}
انسحب
مزاد {g}
تفاوض
صفقة مع {p}
تعطي
تأخذ
المال
أرسل العرض
اقبل
ارفض
بع بيتًا: +{n}
ارهن: +{n}
فك الرهن: −{n}
مرهونة
استعمل بطاقة الخروج
يزايد إلى {n}
يفوز بمزاد {g} مقابل {n}
لم يُرِد أحد {g}
يعرض صفقة
قبول الصفقة 🤝
رفض الصفقة
رهن {g}
فك رهن {g}
بيع بيت في {g}
بطاقة خروج مجاني من السجن 🎟️
الجولة {n} · الإيجارات +{a}٪
من يلعب؟
مع روبوتين 🤖
نحن الاثنان فقط
فاز روبوت 🤖
فاز روبوت في الباركيس 🤖 إعادة؟
وصل روبوت أولًا
خذ قرضًا: +{n}
سدد القرض: −{n}
دين للبنك: {n}
قرض من البنك: +{n}
سداد للبنك: −{n}
فوائد: −{n}
حجز 🏦: خسارة {g}`,
    it: `Pasur
Il gioco di carte delle serate in famiglia in Iran: fai undici. Vittoria: +4 punti.
Gioca una carta e prendi quelle che con lei fanno 11 (asso = 1).¶La donna prende una donna, il re un re, il fante prende tutto tranne re e donne.¶Sur: svuota il tavolo senza fante, +5.¶Alla fine: 7 o più fiori 7, ogni asso 1, ogni fante 1, 2 di fiori 2, 10 di quadri 3.
🔴 Classici
Come si gioca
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
Coppie: tu {a} · {p} {b}
Le vostre foto, coperte. A turno scopritene due: se sono uguali le tieni e continui. Vittoria: +2 punti.
Tocca due carte. Se sono uguali sono tue e giochi ancora.¶Se no, tocca all’altra persona, che le ha viste. Ricorda!¶Vince chi ha più coppie.
Capodanno
🎆 È quasi {y}: lo iniziamo insieme
🎆 Buon {y}, amore mio! Un altro anno insieme
Giochi
Scrivi
80 caselle. Tira il dado al tuo turno: vince chi arriva prima al traguardo 🏁.¶🚓 Polizia: ti porta all'ultima prigione 🔒 che hai superato. Esci con un 5 o un 6, oppure dopo due tentativi falliti.¶🔑 Chiave: ti salva una volta dalla polizia. ⛽ Benzina: il prossimo tiro vale doppio. 🌉 Ponte: +7.¶🚦 Semaforo: perdi un turno. 🕳️ Buca: −5. 😜 Scherzo: l'altro torna indietro di 4.¶⚡ +3, 🍌 −2, ⭐ tiri ancora, 🌀 vi scambiate di posto, 💗 voli al prossimo cuore. Se sei molto indietro, il vento ti dà +1.
🚓 In prigione!
🔑 Una chiave: salva una volta dalla prigione
🔑 La chiave ha salvato dalla prigione
🚦 Semaforo rosso: perde un turno
⛽ Benzina: il prossimo tiro vale doppio
🕳️ Una buca: −5
🌉 Ponte: +7
😜 Scherzo: l'altro torna indietro di 4
🔒 Ancora in prigione
🔓 Libertà!
🔒 In prigione: si esce con 5 o 6
🇨🇴 Giochi della Colombia
Giro della Colombia
Comprate città, costruite case e riscuotete l'affitto, da Leticia a Bogotá. Vittoria: +5 punti.
Non c'è limite di turni: si gioca finché uno resta senza soldi. Una partita dura di solito circa 2 ore; potete fermarvi e continuare un altro giorno.¶Ognuno parte con 1500 🪙. Tira due dadi e avanza; con un doppio tiri ancora.¶Se arrivi in una città libera puoi comprarla. Se è dell'altro, paghi l'affitto. Se è tua, puoi costruire: fino a quattro case 🏠 e poi un hotel 🏨.¶Con tutte le città di un colore l'affitto raddoppia e puoi costruirci prima di tirare. Più mezzi di trasporto hai, più rende ognuno.¶Passando dal via ricevi 200.¶Tre doppi di fila o la polizia 🚓 ti mandano in prigione: esci con un doppio, pagando 50 o dopo due tentativi.¶🏦 Prestiti: la banca presta 200 alla volta, fino a 600. Ogni volta che passi dal via paghi il 10% di interessi e puoi restituirlo nel tuo turno.¶Se i soldi non bastano, la banca in ordine compra le tue case a metà prezzo, ipoteca le città, ti fa un prestito e infine pignora le città. Quelle pignorate tornano libere. Perdi solo quando non hai più né soldi né proprietà.¶Ogni 10 giri gli affitti salgono del 10%.¶Se non compri una città, va all'asta tra voi due.¶Prima di tirare tocca le tue città per costruire, vendere case o ipotecare. Una città ipotecata non dà affitto.¶🤝 Tratta: scambiate città senza case e soldi. Ci sono due proposte per turno.
Tira i dadi
Compra {g} per {n}
Costruisci a {g} per {n}
Passa
Paga {n} ed esci
Tenta un doppio
Patrimonio totale
Libera
Affitto: {n}
Passa dal via: +{n}
Affitto di {g}: −{n}
Tasse: −{n}
In prigione! 🚓
Esce di prigione 🔓
Ancora in prigione 🔒
Vende alla banca: +{n}
Compra {g}
Costruisce a {g}
Carnevale! +{n}
Vende arepas in piazza: +100
Ingorgo a Bogotá, taxi da pagare: −60
Festa dei Fiori: l'altro regala 40
Offre all'altro un ajiaco: dà 50
Volo diretto al via
Sul bus senza biglietto! In prigione
Buon raccolto di caffè: +30 per ogni proprietà
Un passaggio in chiva: avanti di 3
Chi ha di più
Bancarotta
Tutte in cielo
Parqués
Il gioco delle famiglie colombiane, per due. Porta in cielo le tue quattro pedine. Vittoria: +5 punti.
Le pedine partono in prigione. Si esce con un doppio: due pedine; con 1-1 o 6-6 tutte e quattro. Se sono tutte dentro hai tre tentativi.¶Usa ogni dado con la pedina che vuoi. Con un doppio tiri ancora.¶Se arrivi esattamente sull'altro, la sua pedina torna in prigione, tranne che nelle caselle sicure ⭐.¶Tre doppi di fila: la tua pedina più avanti sale in cielo.¶In cielo si arriva con il numero esatto. Vince chi porta su tutte e quattro.¶🤖 Con i bot si gioca in quattro: Fiore 🌺 e Pappagallo 🦜 muovono da soli tra un turno e l'altro e possono anche mangiare pedine. Se vince un bot, nessuno fa punti.
Tentativi per uscire: {n}
Tocca una pedina per muoverla
L'altra pedina in prigione! 😈
Una pedina in cielo! ✨
Doppio! Escono di prigione 🔓
Tre doppi di fila! Una pedina incoronata 👑
Nessuna mossa possibile
Torre di mahjong
Ne restano {n}
Una torre per entrambi: a turno togliete 3 coppie di tessere libere. Vince chi fa più punti: +3 punti.
Una tessera è libera se non ha nulla sopra e ha un lato aperto.¶Al tuo turno togli tre coppie uguali, poi tocca all’altra persona.¶Attenzione a cosa scopri. Senza coppie, le tessere si mescolano da sole.¶Fiori e stagioni 3 punti, venti e draghi 2, le altre 1.
Coppie rimaste in questo turno: {n}
Aiuto
Non c’erano più coppie: tessere mescolate
Punti: tu {a} · {p} {b}
🏁 Corse
🃏 Carte e memoria
Vince la gara di salsa a Cali: +120
Riparazioni: −25 per ogni casa
Avanti fino al prossimo trasporto
Trova uno smeraldo a Muzo: +150
Multa per targhe alterne: −80
Ha dimenticato qualcosa: indietro di 3
Serenata vallenata per l'altro: dà 30
I vicini aiutano: una casa gratis nella sua città più economica
Tocca una città con il bordo verde per costruire
Metti all'asta
Offri {n}
Ritirati
Asta per {g}
Tratta
Accordo con {p}
Dai
Ricevi
Soldi
Invia proposta
Accetta
Rifiuta
Vendi una casa: +{n}
Ipoteca: +{n}
Togli ipoteca: −{n}
Ipotecata
Usa la carta di uscita
Offre {n}
Vince l'asta di {g} per {n}
Nessuno ha voluto {g}
Propone un accordo
Accetta l'accordo 🤝
Rifiuta l'accordo
Ipoteca {g}
Toglie l'ipoteca da {g}
Vende una casa a {g}
Carta per uscire gratis di prigione 🎟️
Giro {n} · affitti +{a}%
Chi gioca?
Con due bot 🤖
Solo noi due
Ha vinto un bot 🤖
Un bot ha vinto a parqués 🤖 Rivincita?
Un bot è arrivato primo
Chiedi un prestito: +{n}
Restituisci il prestito: −{n}
Deve alla banca: {n}
Prestito della banca: +{n}
Restituisce alla banca: −{n}
Interessi: −{n}
Pignoramento 🏦: perde {g}`,
    ro: `Pasur
Jocul de cărți al serilor în familie din Iran: fă unsprezece. Victorie: +4 puncte.
Joacă o carte și ia de pe masă cele care fac 11 cu ea (as = 1).¶Dama ia o damă, popa un popă, valetul ia tot în afară de popi și dame.¶Sur: golește masa fără valet, +5.¶La final: 7 sau mai multe trefle 7, fiecare as 1, fiecare valet 1, 2 de treflă 2, 10 de romb 3.
🔴 Clasice
Cum se joacă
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
Perechi: tu {a} · {p} {b}
Pozele voastre, cu fața în jos. Pe rând, întoarceți două: dacă se potrivesc sunt ale tale și continui. Victorie: +2 puncte.
Atinge două cărți. Dacă se potrivesc, sunt ale tale și mai joci.¶Dacă nu, e rândul celuilalt, care le-a văzut și el. Ține minte!¶Cine are mai multe perechi câștigă.
Revelion
🎆 Aproape {y}: îl începem împreună
🎆 La mulți ani, {y}, iubire! Încă un an împreună
Jocuri
Scrie
80 de căsuțe. Aruncă zarul la rândul tău: câștigă cine ajunge primul la final 🏁.¶🚓 Poliția: te duce la ultima închisoare 🔒 pe lângă care ai trecut. Ieși cu 5 sau 6, ori după două încercări ratate.¶🔑 Cheia: te scapă o dată de poliție. ⛽ Benzină: următoarea aruncare contează dublu. 🌉 Pod: +7.¶🚦 Semafor: pierzi un rând. 🕳️ Groapă: −5. 😜 Glumă: celălalt dă înapoi 4.¶⚡ +3, 🍌 −2, ⭐ mai arunci o dată, 🌀 schimbați locurile, 💗 zbori la următoarea inimă. Dacă ești mult în urmă, vântul îți dă +1.
🚓 La închisoare!
🔑 O cheie: scapă o dată de închisoare
🔑 Cheia a scăpat de închisoare
🚦 Semafor roșu: pierde un rând
⛽ Benzină: următoarea aruncare contează dublu
🕳️ O groapă: −5
🌉 Pod: +7
😜 Glumă: celălalt dă înapoi 4
🔒 Încă la închisoare
🔓 Liber!
🔒 La închisoare: se iese cu 5 sau 6
🇨🇴 Jocuri din Columbia
Turul Columbiei
Cumpărați orașe, construiți case și încasați chirie, de la Leticia la Bogotá. Victorie: +5 puncte.
Nu există limită de ture: se joacă până când cineva rămâne fără bani. O partidă durează de obicei cam 2 ore; puteți opri și continua în altă zi.¶Fiecare începe cu 1500 🪙. Aruncă două zaruri și înaintează; la dublă mai arunci o dată.¶Un oraș liber poate fi cumpărat. Dacă e al celuilalt, plătești chirie. Dacă e al tău, poți construi: până la patru case 🏠, apoi un hotel 🏨.¶Cu toate orașele de aceeași culoare chiria se dublează și poți construi în ele înainte să arunci. Cu cât ai mai multe mijloace de transport, cu atât aduce mai mult fiecare.¶Când treci de start primești 200.¶Trei duble la rând sau poliția 🚓 te trimit la închisoare: ieși cu o dublă, plătind 50 sau după două încercări.¶🏦 Împrumuturi: banca dă câte 200, până la 600. De fiecare dată când treci de start plătești 10% dobândă și poți returna banii la rândul tău.¶Dacă nu ai destui bani, banca, în ordine, îți cumpără casele la jumătate de preț, îți ipotechează orașele, îți dă un împrumut și la final îți ia orașele. Cele luate devin din nou libere. Pierzi doar când nu mai ai nici bani, nici proprietăți.¶La fiecare 10 runde chiriile cresc cu 10%.¶Dacă nu cumperi un oraș, se scoate la licitație între voi.¶Înainte să arunci, atinge orașele tale ca să construiești, să vinzi case sau să ipotechezi. Un oraș ipotecat nu aduce chirie.¶🤝 Negociază: schimbați orașe fără case și bani. Sunt două oferte pe tură.
Aruncă zarurile
Cumpără {g} cu {n}
Construiește în {g} cu {n}
Treci
Plătește {n} și ieși
Încearcă o dublă
Averea totală
Liber
Chirie: {n}
Trece de start: +{n}
Chirie pentru {g}: −{n}
Impozite: −{n}
La închisoare! 🚓
Iese din închisoare 🔓
Încă la închisoare 🔒
Vinde băncii: +{n}
Cumpără {g}
Construiește în {g}
Carnaval! +{n}
Vinde arepas în piață: +100
Ambuteiaj în Bogotá, taxi de plătit: −60
Festivalul Florilor: celălalt dăruiește 40
Îl invită pe celălalt la ajiaco: dă 50
Zbor direct la start
Cu autobuzul fără bilet! La închisoare
Recoltă bună de cafea: +30 pentru fiecare proprietate
O plimbare cu chiva: 3 căsuțe înainte
Cine are mai mult
Faliment
Toate în cer
Parqués
Jocul familiilor columbiene, pentru doi. Du-ți cei patru pioni în cer. Victorie: +5 puncte.
Pionii încep la închisoare. Se iese cu dublă: doi pioni; cu 1-1 sau 6-6, toți patru. Dacă sunt toți înăuntru ai trei încercări.¶Folosește fiecare zar cu ce pion vrei. La dublă mai arunci o dată.¶Dacă ajungi exact pe pionul celuilalt, acesta se întoarce la închisoare, în afară de căsuțele sigure ⭐.¶Trei duble la rând: pionul tău cel mai avansat urcă în cer.¶În cer se ajunge cu numărul exact. Câștigă cine îi urcă pe toți patru.¶🤖 Cu boți sunteți patru: Floarea 🌺 și Papagalul 🦜 mută singuri între turele voastre și pot captura pioni. Dacă un bot câștigă, nimeni nu primește puncte.
Încercări de ieșire: {n}
Atinge un pion ca să-l muți
Celălalt pion la închisoare! 😈
Un pion în cer! ✨
Dublă! Ies din închisoare 🔓
Trei duble la rând! Un pion încoronat 👑
Nicio mutare posibilă
Turnul mahjong
Mai sunt {n}
Un turn pentru amândoi: pe rând, scoateți 3 perechi de piese libere. Cine are mai multe puncte câștigă: +3 puncte.
O piesă e liberă dacă nu are nimic deasupra și o latură e deschisă.¶La rândul tău scoți trei perechi la fel, apoi e rândul celuilalt.¶Atenție ce descoperi. Dacă nu mai sunt perechi, piesele se amestecă singure.¶Flori și anotimpuri 3 puncte, vânturi și dragoni 2, restul 1.
Perechi rămase în acest rând: {n}
Indiciu
Nu mai erau perechi: piesele au fost amestecate
Puncte: tu {a} · {p} {b}
🏁 Curse
🃏 Cărți și memorie
Câștigă concursul de salsa din Cali: +120
Reparații: −25 pentru fiecare casă
Înainte până la următorul transport
Găsește un smarald la Muzo: +150
Amendă pentru restricții de circulație: −80
A uitat ceva: 3 căsuțe înapoi
Serenadă vallenato pentru celălalt: dă 30
Vecinii ajută: o casă gratis în cel mai ieftin oraș
Atinge un oraș cu margine verde ca să construiești
Licitație
Oferă {n}
Retrage-te
Licitație pentru {g}
Negociază
Înțelegere cu {p}
Dai
Primești
Bani
Trimite oferta
Acceptă
Refuză
Vinde o casă: +{n}
Ipotechează: +{n}
Scoate ipoteca: −{n}
Ipotecat
Folosește cartea de ieșire
Oferă {n}
Câștigă licitația pentru {g} cu {n}
Nimeni nu a vrut {g}
Propune o înțelegere
Acceptă înțelegerea 🤝
Refuză înțelegerea
Ipotechează {g}
Scoate ipoteca de pe {g}
Vinde o casă din {g}
Carte de ieșire gratuită din închisoare 🎟️
Runda {n} · chirii +{a}%
Cine joacă?
Cu doi boți 🤖
Doar noi doi
A câștigat un bot 🤖
Un bot a câștigat la parqués 🤖 Revanșă?
Un bot a ajuns primul
Ia un împrumut: +{n}
Returnează împrumutul: −{n}
Datorie la bancă: {n}
Împrumut de la bancă: +{n}
Returnează băncii: −{n}
Dobândă: −{n}
Sechestru 🏦: pierde {g}`,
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

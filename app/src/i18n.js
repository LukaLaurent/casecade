(() => {
  const L = `
nav.cases|Cases|Caisses
nav.battles|Battles|Duels
nav.upgrade|Upgrade|Upgrade
nav.contract|Contracts|Contrats
nav.market|Market|Marché
nav.lab|Case lab|Atelier
nav.rewards|Rewards|Récompenses
nav.me|Profile|Profil
nav.menu|Menu|Menu
fs.on|Full screen|Plein écran
fs.off|Exit full screen|Quitter le plein écran
me.inventory|Inventory|Inventaire
me.album|Album|Album
me.achievements|Achievements|Succès
me.stats|Stats|Stats
me.fair|Fairness|Équité
me.settings|Settings|Réglages
r.common|Industrial|Industriel
r.uncommon|Mil-Spec|Militaire
r.rare|Restricted|Restreint
r.epic|Classified|Classifié
r.legendary|Covert|Secret
r.mythic|Rare special|Rare spécial
w.fn|Factory New|Neuve
w.mw|Minimal Wear|Très peu usée
w.ft|Field-Tested|Testée sur le terrain
w.ww|Well-Worn|Usée
w.bs|Battle-Scarred|Marquée par les combats
cl.pistol|Pistols|Pistolets
cl.smg|SMGs|Mitraillettes
cl.heavy|Heavy|Lourdes
cl.rifle|Rifles|Fusils
cl.sniper|Snipers|Snipers
cl.blade|Knives|Couteaux
cl.gloves|Gloves|Gants
cat.budget|Small change|Petits prix
cat.themes|Official cases|Caisses officielles
cat.classes|By weapon|Par arme
cat.premium|Premium|Premium
cat.longshot|Long shots|Coups de chance
cat.lab|Your cases|Vos caisses
cat.fav|Favourites|Favoris
catd.budget|Cheap cases to warm up|Des caisses pas chères pour commencer
catd.themes|Every Counter-Strike case. Fill the album to earn a bonus|Toutes les caisses Counter-Strike. Complétez l'album pour un bonus
catd.classes|Pick the weapon you want|Choisissez votre arme
catd.premium|For big balances|Pour les gros soldes
catd.longshot|One big prize, slim odds|Un gros lot, peu de chances
catd.lab|Made in the case lab|Créées dans l'atelier
catd.fav|The cases you starred|Les caisses marquées d'une étoile
tokens|tokens|jetons
live|Bot drops|Gains des bots
all|All|Tout
search|Search|Rechercher
searchcase|Search a case or item|Chercher une caisse ou un objet
sort|Sort|Trier
sort.def|Sections|Sections
sort.up|Price, low first|Prix croissant
sort.down|Price, high first|Prix décroissant
sort.new|Newest|Plus récents
sort.rar|Rarity|Rareté
afford|Within my balance|Selon mon solde
nothing|Nothing here|Rien ici
nothing.s|Change the filters to see more.|Changez les filtres pour en voir plus.
hot|Double XP|XP doublée
hero.s|Every opening gives double XP until the hour ends.|Chaque ouverture donne le double d'XP jusqu'à la fin de l'heure.
hero.open|Open this case|Ouvrir cette caisse
hero.daily|Daily gift ready|Cadeau du jour prêt
hero.daily.s|Plus free cases and quests|Avec caisses gratuites et quêtes
hero.battle|Case battles|Duels de caisses
hero.battle.s|Best drops take everything|Le meilleur tirage rafle tout
hero.up|Upgrade|Upgrade
hero.up.s|Trade up to a better item|Échangez pour un meilleur objet
collect|Collect|Récupérer
collected|Collected|Récupéré
open|Open|Ouvrir
opening|Opening|Ouverture
again|Open again|Rouvrir
fast|Fast|Rapide
quantity|Quantity|Quantité
contents|Contents|Contenu
contents.s|Exact odds for every item|Chances exactes de chaque objet
items|items|objets
best|Top drop|Meilleur objet
profitodds|Chance to profit|Chance de gain
youropen|Opened by you|Ouvertes par vous
back|Back|Retour
missing|You need {0} more tokens|Il vous manque {0} jetons
gettokens|Get free tokens|Jetons gratuits
sell|Sell|Vendre
sellall|Sell all for {0}|Tout vendre pour {0}
sold|Sold|Vendu
soldt|Sold for {0}|Vendu pour {0}
soldn|{0} items sold for {1}|{0} objets vendus pour {1}
keep|Keep|Garder
total|Total|Total
new|New|Nouveau
prime|StatTrak|StatTrak
prime.s|One drop in ten, with its own price|Un tirage sur dix, avec son propre prix
moved|Real skins are here. Your old items became tokens.|Les vrais skins sont là. Vos anciens objets sont devenus des jetons.
in|in {0}|dans {0}
needlvl|Level {0}|Niveau {0}
level|Level|Niveau
lvl|Lv {0}|Niv. {0}
lvlup|Level {0} reached|Niveau {0} atteint
xpnext|{0} XP to level {1}|{0} XP avant le niveau {1}
inv.empty|No items yet|Aucun objet pour le moment
inv.empty.s|Open a case and your items land here.|Ouvrez une caisse et vos objets arriveront ici.
browse|Browse cases|Voir les caisses
selected|{0} selected|{0} sélectionnés
selall|Select all|Tout sélectionner
clear|Clear|Effacer
sellcheap|Sell everything under|Vendre tout sous
lock|Lock|Verrouiller
unlock|Unlock|Déverrouiller
locked|Locked items cannot be sold or used|Les objets verrouillés ne peuvent être ni vendus ni utilisés
value|Value|Valeur
invvalue|Inventory value|Valeur de l'inventaire
balance|Balance|Solde
owned|Owned|Possédés
found|Found|Trouvés
foundin|Found in|Se trouve dans
buy|Buy|Acheter
bought|{0} added to your inventory|{0} ajouté à votre inventaire
condition|Condition|État
aimupg|Aim for it|Viser cet objet
rarity|Rarity|Rareté
type|Type|Type
set|Collection|Collection
market.s|Buy any item directly, at 4% over its value.|Achetez n'importe quel objet, à 4 % au-dessus de sa valeur.
upg.s|Stake items or tokens on a better item. The pointer stops on a fair roll.|Misez des objets ou des jetons pour un meilleur objet. L'aiguille s'arrête sur un tirage équitable.
upg.stake|Your stake|Votre mise
upg.target|Your target|Votre cible
upg.pick|Pick up to 8 items, add tokens, or both|Choisissez jusqu'à 8 objets, des jetons, ou les deux
upg.pickt|Pick the item you want|Choisissez l'objet voulu
upg.add|Add tokens|Ajouter des jetons
upg.go|Upgrade|Tenter l'upgrade
upg.chance|chance|de chance
upg.win|Upgrade won|Upgrade réussi
upg.lose|Upgrade lost|Upgrade raté
upg.low|Target must be worth more than your stake|La cible doit valoir plus que votre mise
upg.aim|Aim|Viser
ct.s|Trade 3 to 10 items for one new item. The more value you put in, the better it gets.|Échangez 3 à 10 objets contre un nouveau. Plus la valeur est haute, meilleur il sera.
ct.slots|Items in the contract|Objets du contrat
ct.out|Possible results|Résultats possibles
ct.go|Sign the contract|Signer le contrat
ct.need|Add at least 3 items|Ajoutez au moins 3 objets
ct.big|No result fits this value. Change the items.|Aucun résultat à cette valeur. Changez les objets.
ct.auto|Fill with my cheapest|Remplir avec les moins chers
bt.s|Everyone opens the same cases. The winner keeps every item.|Tous ouvrent les mêmes caisses. Le gagnant garde tous les objets.
bt.create|Create a battle|Créer un duel
bt.open|Open battles|Duels ouverts
bt.open.s|Real players come first|Les vrais joueurs en premier
bt.join|Join for {0}|Rejoindre pour {0}
bt.joinb|Join|Rejoindre
bt.players|Players|Joueurs
bt.cases|Cases|Caisses
bt.rounds|{0} rounds|{0} manches
bt.round1|1 round|1 manche
bt.addcase|Add cases|Ajouter des caisses
bt.add.s|Pick up to 12|12 au maximum
bt.start|Start for {0}|Lancer pour {0}
bt.high.s|Highest total over all cases wins|Le plus haut total sur toutes les caisses gagne
bt.m2|1 v 1|1 v 1
bt.m3|3 players|3 joueurs
bt.m4|4 players|4 joueurs
bt.mt|2 v 2|2 v 2
bt.mt.s|The winning team shares the pot in tokens|L'équipe gagnante partage le pot en jetons
bt.you|You|Vous
bt.bot|Bot {0}|Bot {0}
bt.wait|Waiting|En attente
bt.round|Round {0} of {1}|Manche {0} sur {1}
bt.won|You win {0}|Vous gagnez {0}
bt.lost|{0} wins|{0} gagne
bt.lostt|The other team wins|L'autre équipe gagne
bt.tie|Tied totals, decided by a fair roll|Égalité, départagée par un tirage équitable
bt.again|Same battle again|Refaire ce duel
bt.list|All battles|Tous les duels
bt.pot|Pot|Pot
bt.skip|Skip|Passer
bt.record|{0} wins out of {1}|{0} victoires sur {1}
done|Done|Terminé
rw.daily|Daily gift|Cadeau du jour
rw.daily.s|Come back every day. Day 7 is the big one.|Revenez chaque jour. Le jour 7 est le plus gros.
rw.day|Day {0}|Jour {0}
rw.tap|Token tap|Robinet à jetons
rw.tap.s|Every 20 minutes, or 2 when you are out of tokens|Toutes les 20 minutes, ou 2 si vous n'avez plus rien
rw.free|Free cases|Caisses gratuites
rw.free.s|One of each, every day. Better ones come with your level.|Une de chaque par jour. Les meilleures viennent avec votre niveau.
rw.quests|Today's quests|Quêtes du jour
rw.quests.s|New quests at midnight|Nouvelles quêtes à minuit
rw.bonus|All quests done|Toutes les quêtes finies
rw.track|Level rewards|Récompenses de niveau
rw.track.s|Spend tokens on cases and battles to earn XP|Dépensez des jetons en caisses et en duels pour gagner de l'XP
q.open|Open {0} cases|Ouvrir {0} caisses
q.battle|Play {0} battles|Jouer {0} duels
q.bwin|Win {0} battles|Gagner {0} duels
q.upg|Try {0} upgrades|Tenter {0} upgrades
q.upgwin|Win {0} upgrades|Réussir {0} upgrades
q.contract|Sign {0} contracts|Signer {0} contrats
q.rare|Get {0} items of Restricted or better|Obtenir {0} objets Restreints ou mieux
q.sell|Sell {0} items|Vendre {0} objets
q.themes|Open {0} official cases|Ouvrir {0} caisses officielles
q.neu|Find {0} new album items|Trouver {0} nouveaux objets d'album
q.done|Quest done|Quête terminée
a.open1|First case|Première caisse
a.open100|Hundred club|Club des cent
a.open1k|Case addict|Mordu de caisses
a.open5k|Warehouse|Entrepôt
a.epic|Pink light|Lumière rose
a.leg|Red alert|Alerte rouge
a.myth|Golden hour|Heure dorée
a.x10|Tenfold|Fois dix
a.x100|Jackpot|Jackpot
a.prime1|Counting kills|Compteur lancé
a.prime50|Kill counter|Compteur plein
a.bw1|First blood|Premier sang
a.bw25|Brawler|Bagarreur
a.bw100|Champion|Champion
a.up1|Step up|Un cran au-dessus
a.up50|Ladder climber|Grimpeur
a.long|Against the odds|Contre toute attente
a.ct1|Signed|Signé
a.ct25|Lawyer|Avocat
a.col25|Collector|Collectionneur
a.col50|Curator|Conservateur
a.col100|Museum|Musée
a.rich1|Comfortable|À l'aise
a.rich2|Wealthy|Fortuné
a.rich3|Tycoon|Magnat
a.str7|Full week|Semaine complète
a.lab1|Inventor|Inventeur
a.lv25|Veteran|Vétéran
ad.opened|Open {0} cases|Ouvrir {0} caisses
ad.bestR|Get an item of rarity: {0}|Obtenir un objet de rareté : {0}
ad.bestX|Get an item worth {0} times its case|Obtenir un objet valant {0} fois sa caisse
ad.primes|Get {0} StatTrak items|Obtenir {0} objets StatTrak
ad.bwins|Win {0} battles|Gagner {0} duels
ad.upwins|Win {0} upgrades|Réussir {0} upgrades
ad.uplow|Win an upgrade at 10% or less|Réussir un upgrade à 10 % ou moins
ad.contracts|Sign {0} contracts|Signer {0} contrats
ad.col|Find {0} different items|Trouver {0} objets différents
ad.peak|Reach {0} tokens in balance and items|Atteindre {0} jetons en solde et objets
ad.streakBest|Claim the daily gift {0} days in a row|Prendre le cadeau {0} jours de suite
ad.labs|Create your own case|Créer votre propre caisse
ad.level|Reach level {0}|Atteindre le niveau {0}
ach.done|Achievement|Succès
setdone|Collection bonus|Bonus de collection
al.s|Every item you have ever found stays in the album, even when sold.|Chaque objet trouvé reste dans l'album, même vendu.
st.worth|Net worth|Fortune totale
st.worth.s|Balance plus items, after each game|Solde plus objets, après chaque partie
st.opened|Cases opened|Caisses ouvertes
st.spent|Tokens spent|Jetons dépensés
st.won|Tokens won|Jetons gagnés
st.ret|Return|Retour
st.battles|Battles won|Duels gagnés
st.ups|Upgrades won|Upgrades réussis
st.contracts|Contracts|Contrats
st.peak|Highest worth|Fortune maximale
st.best|Best drop ever|Meilleur objet obtenu
st.recent|Recent drops|Derniers objets
st.nograph|Play a little and your graph appears here.|Jouez un peu et votre courbe apparaîtra ici.
st.favcase|Favourite case|Caisse préférée
fa.t|Every result can be checked|Chaque résultat est vérifiable
fa.s|Each roll is made from a secret server seed, your own seed and a counter. The fingerprint of the server seed is shown before you play, so it cannot change after. Reveal it at any time to check past results.|Chaque tirage vient d'une graine secrète, de votre propre graine et d'un compteur. L'empreinte de la graine secrète est affichée avant de jouer, elle ne peut donc plus changer. Révélez-la quand vous voulez pour vérifier.
fa.hash|Server seed fingerprint|Empreinte de la graine secrète
fa.client|Your seed|Votre graine
fa.nonce|Rolls so far|Tirages effectués
fa.rotate|Reveal and start new seeds|Révéler et changer de graines
fa.prev|Last revealed server seed|Dernière graine révélée
fa.check|Check a roll|Vérifier un tirage
fa.seed|Server seed|Graine secrète
fa.case|Case|Caisse
fa.num|Roll number|Numéro du tirage
fa.go|Check|Vérifier
fa.res|Ticket {0} out of 1,000,000|Ticket {0} sur 1 000 000
fa.ret|Return by game|Retour par jeu
fa.ret.s|What comes back on average for every 100 tokens played|Ce qui revient en moyenne pour 100 jetons joués
fa.rolled|New seeds are active|Nouvelles graines actives
se.look|Display|Affichage
se.lang|Language|Langue
se.theme|Theme|Thème
se.light|Light|Clair
se.system|System|Système
se.dark|Dark|Sombre
se.play|Gameplay|Jeu
se.sound|Sound|Son
se.vol|Volume|Volume
se.fast|Fast openings|Ouvertures rapides
se.fast.s|Short animations|Animations courtes
se.calm|Calm mode|Mode calme
se.calm.s|No confetti or flashes|Sans confettis ni flashs
se.name|Your name|Votre nom
se.save|Save file|Sauvegarde
se.save.s|Your game is saved to your account|Votre partie est enregistrée sur votre compte
se.acc|Account|Compte
se.out|Sign out|Se déconnecter
se.del|Delete account|Supprimer le compte
se.del.q|Delete your account?|Supprimer votre compte ?
se.export|Export|Exporter
se.reset|Start over|Recommencer
se.reset.q|Start over?|Recommencer ?
se.reset.s|Your balance, items and progress will be erased.|Votre solde, vos objets et votre progression seront effacés.
se.about.s|Case opening with play tokens. No real money, nothing to buy, nothing to cash out.|Ouverture de caisses avec des jetons fictifs. Pas d'argent réel, rien à acheter, rien à retirer.
se.valve|Unofficial fan project, not affiliated with Valve. Counter-Strike skins and images belong to Valve. Market prices from {0}.|Projet de fan non officiel, non affilié à Valve. Les skins et images Counter-Strike appartiennent à Valve. Prix du marché du {0}.
se.ver|Version {0}|Version {0}
cancel|Cancel|Annuler
erase|Erase|Effacer
close|Close|Fermer
foot|Play tokens only. No real money. Not affiliated with Valve.|Jetons fictifs uniquement. Pas d'argent réel. Non affilié à Valve.
lab.s|Choose the items, set the price. The odds follow, with the same return as every other case.|Choisissez les objets, fixez le prix. Les chances suivent, avec le même retour que les autres caisses.
lab.new|New case|Nouvelle caisse
lab.name|Case name|Nom de la caisse
lab.items|Items in the case|Objets de la caisse
lab.items.s|3 to 16 items of different value|3 à 16 objets de valeurs différentes
lab.price|Price|Prix
lab.safe|Cheap, mostly small items|Pas chère, surtout des petits objets
lab.risk|Pricey, better odds|Chère, meilleures chances
lab.color|Colour|Couleur
lab.shape|Shape|Forme
lab.save|Save case|Enregistrer
lab.edit|Edit|Modifier
lab.del|Delete|Supprimer
lab.saved|{0} is ready to open|{0} est prête à ouvrir
lab.empty|No case yet|Aucune caisse
lab.empty.s|Build one and open it like any other, even in battles.|Créez-en une et ouvrez-la comme les autres, même en duel.
lab.need|Add at least 3 items and a name|Ajoutez au moins 3 objets et un nom
lab.default|My case|Ma caisse
wel.t|Welcome gift|Cadeau de bienvenue
wel.s|150 tokens to start. They are not real money and never will be.|150 jetons pour commencer. Ce n'est pas de l'argent réel et ça ne le sera jamais.
wel.name|Pick a name|Choisissez un nom
wel.go|Start|Commencer
fav|Favourite|Favori
bt.see|Open|Ouvrir
bt.addbot|Add a bot|Ajouter un bot
bt.fill|Fill with bots|Compléter avec des bots
bt.ask|Your battle waits for real players. You can add a bot at any time.|Votre duel attend de vrais joueurs. Vous pouvez ajouter un bot à tout moment.
bt.ask2|The battle starts when every seat is taken.|Le duel commence quand toutes les places sont prises.
bt.missing|Free seats: {0}|Places libres : {0}
bt.leave|Leave, refund|Quitter, remboursé
bt.back|{0} tokens refunded|{0} jetons remboursés
bt.over|Your battle is over, you lost|Votre duel est terminé, perdu
bt.e.many|You already have 3 battles waiting|Vous avez déjà 3 duels en attente
bt.e.started|This battle has already started|Ce duel a déjà commencé
bt.e.gone|This battle no longer exists|Ce duel n'existe plus
bt.e.net|The server did not answer, try again|Le serveur n'a pas répondu, réessayez
sh.b|Share|Partager
sh.msg|Try my case: {0}|Essayez ma caisse : {0}
sh.ok|Link copied|Lien copié
sh.copy|Copy this link|Copiez ce lien
sh.by|Made by {0}|Créée par {0}
sh.add|Add to my cases|Ajouter à mes caisses
sh.see|Open my copy|Ouvrir ma copie
sh.added|Added to your cases|Ajoutée à vos caisses
sh.bad|This link does not work|Ce lien ne marche pas
sh.bad.s|It may be cut off. Ask for it again.|Il est peut-être coupé. Redemandez-le.
gf.k|For everyone|Pour tout le monde
gf.t|A gift for you!|Un cadeau pour vous !
gf.go|Collect|Récupérer
gf.adm|Give to everyone|Donner à tous
gf.adm.s|Every player gets the gift animation within 30 seconds, or at the next visit.|Chaque joueur voit l'animation du cadeau sous 30 secondes, ou à sa prochaine visite.
gf.q|{0} tokens for each of the {1} players.|{0} jetons pour chacun des {1} joueurs.
gf.ok|Sent to {0} players|Envoyé à {0} joueurs
gf.prev|Preview the animation|Voir l'animation
adm.t|Admin|Admin
adm.s|Only you can see this page|Vous seul voyez cette page
adm.on|Online now|En ligne
adm.all|Players|Joueurs
adm.sum|Tokens in play|Jetons en jeu
adm.find|Find a player|Chercher un joueur
adm.lvl|Level {0}|Niveau {0}
adm.opened|{0} opened|{0} ouvertes
adm.now|Online|En ligne
adm.ago|Seen {0} ago|Vu il y a {0}
adm.never|Not seen yet|Jamais vu
adm.due|{0} on the way|{0} en attente
adm.give|Give or remove|Donner ou retirer
adm.amt|Amount of tokens|Nombre de jetons
adm.add|Give|Donner
adm.sub|Remove|Retirer
adm.ok|Done. The player gets it within 30 seconds, or at the next visit.|C'est fait. Le joueur le reçoit sous 30 secondes, ou à sa prochaine visite.
adm.err|The server refused|Le serveur a refusé
adm.reset|Reset everyone|Tout réinitialiser
adm.reset.s|Every player, you included, starts over with 150 tokens. They see the announcement at their next visit.|Tous les joueurs, vous compris, repartent avec 150 jetons. Ils voient l'annonce à leur prochaine visite.
adm.reset.q|Type RESET to confirm|Tapez RESET pour confirmer
adm.prev|Preview the announcement|Voir l'annonce
adm.got|You received {0} tokens|Vous avez reçu {0} jetons
adm.lost|{0} tokens were removed|{0} jetons ont été retirés
rst.k|New season|Nouvelle saison
rst.t|Fresh start!|On repart à zéro !
rst.s|Everyone has been reset. Same tokens, same chances: be the first to the top.|Tout le monde a été réinitialisé. Mêmes jetons, mêmes chances : soyez le premier au sommet.
rst.go|Let's go|C'est parti
`;
  const en = {}, fr = {};
  L.trim().split('\n').forEach(l => { const [k, a, b] = l.split('|'); en[k] = a; fr[k] = b; });
  CC.lang = () => CC.E.s && CC.E.s.opt.lang || (/^fr/i.test(navigator.language) ? 'fr' : 'en');
  CC.t = (k, ...v) => { let s = (CC.lang() === 'fr' ? fr : en)[k]; if (s === undefined) s = k; s = s.replace(/\{(\d)\}/g, (_, i) => v[i]); return v[0] === 1 ? s.replace(/(^|\s)1 ((?:StatTrak )?[^\s\d]+?)s(?=\s|$)/, (_, a, w) => a + '1 ' + w) : s; };
  CC.TXT = { en, fr };
})();

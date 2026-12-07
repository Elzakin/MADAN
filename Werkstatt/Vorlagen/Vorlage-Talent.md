---
type: talent
art: passiv
bonusgruppen: []
faehigkeitstyp: ""
verbessert: ""
probe: ""
wirkt_auf: ""
shared: false
status: in arbeit
bäume: []
chapter: 1
subchapter: 0
---

# {{title}}

> [!passiv] {{title}}
> **Wirkt auf: Fertigkeit / konkrete Fähigkeit**<br>
> Kurze Wirkung mit Zahlen und Auslösebedingung.

^karte

Die Wirkung steht im Kartenblock. Aktiva verwenden oben **Probe: Fertigkeit** statt **Wirkt auf** und führen CR sowie gegebenenfalls Dauer auf. Bei einem gegnerischen Save den würfelnden Empfänger und das Attribut nennen. `probe` beziehungsweise `wirkt_auf` in den Properties stimmt mit der Karte überein. Rüstung gehört unter Equipment und ist kein Skill. Englische Karten verwenden entsprechend **Roll**, **Target save** oder **Affects**.

Psionik-Karten nennen den Aktionstyp **Major Action** oder **Reaction** vor der Probe beziehungsweise dem Save. `faehigkeitstyp` in den Properties entspricht diesem Aktionstyp.

Bei Angriffen lautet die Angabe **Probe: Fertigkeit (Angriff)**. Der [[Regelwerk/Kernregeln/Combat/Angriffe|Treffervergleich gegen den Ausweichwert]] gilt allgemein und wird auf der Karte nicht wiederholt.

Bei Fähigkeiten mit Strain stehen Zeitpunkt, Strain-Attribut und CR gemeinsam im Footer, etwa **After Resolution: Strain — Willpower · CR 10**. **Before Resolution:** kennzeichnet eine Probe vor der Wirkung. `strain_zeitpunkt` und `strain_attribut` in den Properties müssen zur Karte passen. **CR 0 erfordert keine Strain-Probe**; auf diesen Karten entfallen der gesamte Strain-Footer und die sichtbare CR-Angabe. Cooldown-Angaben entfallen ebenfalls. Strain-CR, Angriffsabzüge und gegnerische Save-Schwierigkeit getrennt halten. Noch keinem Baum zugeordnete Fähigkeiten erhalten `bäume: []` und keinen Abschnitt für Baumzugänge oder TP-Kosten.

## Bedingungen

- Bonusgruppen werden je Fertigkeit festgelegt; passende Einträge in `bonusgruppen` notieren, zum Beispiel `Piloting: Kampf`. Gruppen anderer Skills nicht automatisch übernehmen.
- Bei Aktiva gegebenenfalls `faehigkeitstyp` angeben, etwa Manöver oder Vorbereitung. Ein Fähigkeitstyp ist kein Bonus.
- Bei passiven Upgrades `verbessert` auf die betroffene Fähigkeit verlinken und die Karte mit „Upgrade: [Fähigkeit]“ beginnen. Solche Upgrades nicht als allgemeinen Manöverbonus eintragen.
- Konkreten Auslöser, betroffenen Wurf und Empfänger benennen. Den Bonus beim zugehörigen Skill oder das Upgrade bei der verbesserten Fähigkeit auf dem Sheet notieren.
- W6, Movement, Abzüge ignorieren, Push, Chaos und Cooldown als unterschiedliche Wirkungen führen.
- Ziel, Grenzen und besondere Ausnahmen kurz benennen.
- Bei Ability-Upgrades die benötigte erlernte Ability als zusätzliche Erwerbsvoraussetzung verlinken.

## Aktivierung

Nur bei Aktiva ausfüllen; bei Passiva entfernen.

**Probe / CR:** Tatsächlich gewürfelte Fertigkeit, gegebenenfalls Gegenprobe; kein zusätzlicher Wurf allein wegen normaler Bewegung.
**Reichweite / Ziel:** —
**0 Erfolge / Fehlschlag:** —
**Zeitpunkt / Reaktionsauslöser:** —
**Aktionskosten:** noch abzustimmen.
**Persönliche Zusatzkosten:** —
**Equipment:** —
**Erzeugter Bonus / Empfänger:** —
**Gültigkeit / Verbrauch:** —

## Zugänge pro Baum

### Baumname

**Baumvoraussetzung:** [[Werkstatt/Talenterwerb#Baumfreischaltung|Freischaltung des jeweiligen Baums]].
**Talentpunkte:** ?.

**Lokaler Zugang:** Einstieg / mindestens ein direkt verbundener, bereits lokal erreichter Knoten im freigeschalteten Baum.
**Lokale Anschlüsse:** Alle direkt verbundenen Nachbarn als Wikilinks eintragen; Linien gelten in beide Richtungen.
**Talentposition:** Reihe ?, Spalte ?.

Für weitere Bäume einen eigenen Zugang ergänzen und denselben Kartenblock `karte` verwenden. Die Freischaltungsbedingung gehört zum Baum, nicht zu jeder Reihe; TP-Kosten gehören zum Knoten. Gleiche TP-Kosten je Reihe stehen einmal in der Randspalte. Die Probe beziehungsweise Anwendungsfertigkeit steht getrennt bei der Aktivierung.

## Stapelung

Alle passenden unterschiedlichen Quellen dürfen sich innerhalb und zwischen Gruppen ergänzen. Jede Quelle zählt einmal. Aktive Boni erst nach erfolgreicher Aktivierung beim Empfänger eintragen und nach Verbrauch oder Ablauf streichen.

`art`: passiv oder aktiv. `shared: true` kennzeichnet wiederverwendete Passiva. Der Kartenkopf lautet `[!passiv]`, `[!aktiv]` oder `[!shared]`. Ein bekanntes Talent öffnet einen weiteren Baumknoten kostenlos, sobald der weitere Baum freigeschaltet und sein lokaler Zugang erreicht ist.

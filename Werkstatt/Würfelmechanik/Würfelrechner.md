---
type: werkstatt
status: in arbeit
chapter: 1
subchapter: 3
---

# W6-Poolrechner

**Aktueller Versuch vom 28. November 2026:** Immer 2 Basiswürfel, Fertigkeit 0–5, eine passende Domäne verdoppelt die Fertigkeitswürfel. Ausrüstung und Zustände geben Boni oder Abzüge, Schwierigkeit zieht Würfel ab. Erst nach der gesamten Verrechnung wird der Pool auf **0–10 W6** begrenzt. **Nur die 6 ist ein Erfolg.** Alle Würfel sind faire, unabhängige W6. Die Variante gehört zur unfertigen [[Werkstatt/Würfelmechanik/Würfelmechanik|Würfelmechanik]] und bleibt ein Entwurf.

Schieberegler und Zahlenfelder steuern dieselben Werte. Der Rechner zeigt die Erfolgschance beim ersten Wurf, würfelt auf Wunsch den Pool und ermöglicht danach einen frei wählbaren Risiko-Push mit abschließender Chaosprüfung.

```w6-pool
variante: sechser
skill: 0
domaene: false
ausruestung: 0
schwierigkeit: 0
zustaende: 0
chaos: 0
```

## Pool und Erfolge

**Verbleibende W6 = min(10, max(0, 2 + Fertigkeit × Domänenfaktor + Ausrüstung + Zustände − Schwierigkeit)).**

Der Domänenfaktor beträgt **2 mit passender Domäne**, sonst **1**. Jede Fertigkeitsstufe gibt einen Würfel; die Domäne verdoppelt ausschließlich diese Fertigkeitswürfel. Die 2 Basiswürfel sowie Ausrüstungs- und Zustandsboni werden nicht verdoppelt. Es gibt keinen separat eingestellten Spezialisierungswert mehr.

Beispiele:

- Fertigkeit 0 ohne Modifikatoren: **2 W6**, auch mit Domäne.
- Fertigkeit 3: **5 W6** ohne Domäne, **8 W6** mit passender Domäne.
- Fertigkeit 5 mit Domäne: rechnerisch 12, begrenzt auf **10 W6**.
- Fertigkeit 5 mit Domäne und Schwierigkeit 4: **2 + 10 − 4 = 8 W6**. Der Abzug erfolgt vor der Obergrenze.
- Fertigkeit 5 mit Domäne, Ausrüstung +2, Zustand −1 und Schwierigkeit 5: **2 + 10 + 2 − 1 − 5 = 8 W6**.

Ausrüstung und Zustände lassen sich jeweils von **−10 bis +10** einstellen. Negative Werte ziehen Würfel ab, positive geben Bonuswürfel. Schwierigkeit reicht von **0 bis 10**. Alle Boni und Abzüge werden vollständig miteinander verrechnet, bevor die Unter- und Obergrenze greifen. Die Basiswürfel gehören zum Ausgangspool und können durch Abzüge ebenfalls verloren gehen.

Jede 6 gibt **einen Erfolg**. Die Augenzahlen 1–5 geben beim ersten Wurf keine Erfolge, ziehen keine Erfolge ab und erzeugen kein Chaos. Mindestens eine 6 besteht die Probe; es gibt keinen variablen Zielwert.

Bei **0 verbleibenden Würfeln ist die Handlung nicht machbar**; es gibt keinen Wurf und keinen Push. Ein Push fügt dem berechneten Pool keine neuen Würfel hinzu.

Die Erfolgschance bei `n` verbleibenden Würfeln lautet `1 − (5/6)^n`: bei 2 W6 rund **30,56 %**, bei 8 W6 **76,74 %**, bei 10 W6 **83,85 %**. Die aufklappbare Vergleichstabelle zeigt **0–10 verbleibende Würfel**, jeweils nach allen Boni und Abzügen.

## Graph: mit und ohne Domäne

Der interaktive Graph vergleicht die Wahrscheinlichkeit für **mindestens eine 6 beim ersten Wurf** mit und ohne passende Domäne (Spezialisierung). Beide Kurven verwenden dieselben übrigen Werte. Die Y-Achse zeigt die Erfolgschance von 0–100 %. Die X-Achse lässt sich umschalten:

- **Fertigkeit:** Stufen 0–5 bei der eingestellten Ausrüstung, den Zuständen und der Schwierigkeit. Dies ist die Startansicht.
- **Schwierigkeit:** Abzug 0–10 bei der eingestellten Fertigkeit, Ausrüstung und den Zuständen.
- **Bonus / Abzug:** Gesamtmodifikator aus Ausrüstung und Zuständen von −20 bis +20 bei der eingestellten Fertigkeit und Schwierigkeit.

Änderungen an den Reglern aktualisieren den Graphen. **Wert im Graphen** oder ein Klick auf die Kurvenfläche wählt einen Vergleichspunkt aus und zeigt für beide Domänenfälle die genaue Chance und die verbleibenden W6. Diese Auswahl dient dem Erkunden und verändert die eigentliche Probe nicht. Alle Graphwerte sind zusätzlich als aufklappbare Tabelle verfügbar; unterschiedliche Linienarten und Punktformen unterscheiden die beiden Fälle auch ohne Farbe.

Beispiel ohne Modifikatoren: Bei Fertigkeit 3 ergeben sich **5 W6 ohne Domäne (59,81 %)** und **8 W6 mit Domäne (76,74 %)**. Mit Schwierigkeit 4 verbleiben **1 W6 (16,67 %)** beziehungsweise **4 W6 (51,77 %)**. Wegen der abschließenden Begrenzung auf 10 W6 liegt das Maximum beider Kurven bei **83,85 %**. Auf der Bonusachse können die Kurven deshalb bei hohen Boni zusammenfallen.

## Risiko-Push nach dem Ergebnis

1. **Pool würfeln** zeigt jedes Würfelergebnis und die Zahl der Erfolge.
2. Danach darf eine beliebige Auswahl aus diesem Pool **einmal erneut geworfen** werden: einzelne Würfel anklicken oder ihre Anzahl über den Push-Regler bestimmen. Die Obergrenze ist der tatsächlich berechnete Pool, höchstens 10 W6. Es müssen keine Würfel gepusht werden.
3. Zunächst sind Würfel ohne 6 vorausgewählt. **Auch eine 6 darf freiwillig ausgewählt werden.** Nicht ausgewählte Würfel behalten ihr Ergebnis; bei ausgewählten ersetzt der neue Wurf das alte Ergebnis. Bisherige Erfolge können somit behalten werden, gehen beim erneuten Werfen einer 6 aber gegebenenfalls verloren.
4. Jede 6 beim Push gibt einen Erfolg. Jede **beim Push neu gewürfelte 1 erhöht Chaos um 1**. Einsen im ersten Wurf oder auf nicht erneut geworfenen Würfeln erhöhen Chaos nicht.
5. Anschließend ist die Chaosprüfung fällig, unabhängig davon, ob die Probe Erfolge erzielt hat. Bis sie abgeschlossen ist, kann keine neue Probe begonnen werden.

Vor dem ersten Wurf lässt sich mit dem Push-Regler eine Risikovorschau für bis zu den gesamten berechneten Pool einstellen. Nach dem ersten Wurf beziehen sich die angezeigten Chancen auf die tatsächliche Auswahl: mindestens eine 6 beim Push und eine schlimme Folge nach der anschließenden Chaosprüfung. Das Folgerisiko berücksichtigt sowohl den vorhandenen Chaoswert als auch alle möglichen neuen Einsen; Erfolg und Chaos sind nicht unabhängig.

## Chaosprüfung und Fortschreibung

Nach dem Push wird **1W6** geworfen. Der Wurf muss den aktuellen Chaoswert **strikt überbieten**; Gleichstand reicht nicht.

- **W6 > Chaos:** Es geschieht nichts. Der Chaoswert **bleibt unverändert** und wird in die nächste Probe übernommen.
- **W6 ≤ Chaos:** Es geschieht etwas Schlimmes. Danach wird Chaos **auf 0 gesetzt**. Welche Folge eintritt, bestimmt die Spielsituation.

Beispiel: Vorhandenes Chaos 2 und eine neue 1 beim Push ergeben Chaos 3. Ein Chaoswurf von 4–6 bleibt ohne Folge und erhält Chaos 3; ein Wurf von 1–3 löst die Folge aus und setzt Chaos auf 0. Bei Chaos 0 gelingt die Prüfung sicher, ab Chaos 6 kann 1W6 den Wert nicht mehr überbieten. Chaos ist nicht auf 6 oder auf die Poolgröße begrenzt.

Chaos kann zu Beginn im Zahlenfeld eingetragen werden. Der Rechner führt den Wert in der **geöffneten Rechnerinstanz** über weitere Proben hinweg fort. Auch **Startwerte wiederherstellen** setzt nur die Pool-Einstellungen zurück und erhält Chaos. Beim Schließen oder erneuten Rendern der Notiz wird der interaktive Zustand nicht gespeichert; ein zu übernehmender Chaoswert muss bei Bedarf notiert und wieder eingetragen werden.

## Vergleich, Herkunft und Bedienung

Der [[Werkstatt/Würfelmechanik/Würfelrechner-frei|frei konfigurierbare Vergleichsrechner]] bleibt als früherer Entwurf erreichbar. Er enthält Standard-, Fokus- und zusätzliche Risikowürfel, frei editierbare Seitenwerte einschließlich C und den Wechsel zwischen Zielwert und Würfelabzug. Fokus ersetzt dort Standardwürfel. Die vorliegende Variante verwendet stattdessen einen gemeinsamen Pool mit Domänenverdopplung und einen Push vorhandener Würfel. Die bisherigen Arbeitsstände und die aktuelle Präzisierung sind in [[Werkstatt/Widersprüche/Widersprüche#W-017|W-017]] nachvollziehbar.

Quelle: Nutzer, Arbeitsgespräch vom **28. November 2026**, einschließlich der Klarstellung zur freien Würfelauswahl und zum Behalten bisheriger Erfolge. Die früher diskutierten Talentvarianten mit mehreren Chaosprüfwürfeln sind hier nicht Teil der aktuellen W6-Regel.

Die Startwerte stehen im `w6-pool`-Block. Der frühere Schlüssel `spezialisierung` wird nicht mehr ausgewertet; die passende Domäne wird mit `domaene: true` eingeschaltet. Diese Rechnerfassung bleibt ein Werkstattentwurf; die allgemeine Fertigkeitsskala im Charakterkapitel wird dadurch nicht automatisch geändert.

In Obsidian erscheint der Rechner in der Leseansicht oder Live Preview außerhalb des bearbeiteten Codeblocks. Nach einem Plugin-Update die Erweiterung **W6-Poolrechner** einmal neu laden, etwa durch Aus- und Einschalten oder einen Neustart von Obsidian.

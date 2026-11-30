---
status: idee
---
# Projekt Madan

Projekt Madan verbindet ein spielbares Pen-&-Paper-Regelwerk mit einem dazugehörigen Universum. Inhalte führen von Übersichten zu ausführlichen Einzeleinträgen.

## Inhaltsstruktur

**Regelwerk**:
Die buchartig aufgebaute, spielbare Darstellung der Regeln mit den Kapiteln Kernregeln, Charakter und Ausrüstung. Unter `Regelwerk/Charakter` führt die Folder Note in dieser Reihenfolge durch Primärwerte, Sekundärwerte, Fertigkeiten sowie Fähigkeiten und Talente. Die Fertigkeiten liegen mit ihrer Folder Note und den einzelnen Skills unter `Regelwerk/Charakter/Fertigkeiten`, die Sekundärwerte mit ihren Einträgen unter `Regelwerk/Charakter/Sekundärwerte`. Start und Verteilung sowie Verletzungen und Heilung gehören zu `Regelwerk/Kernregeln`.

**Glossar**:
Der Nachschlagebereich für ausführliche Einzeleinträge, auf die Übersichts- und Regelseiten verweisen.

**Welt**:
Der Bereich für das Universum des Spiels, darunter Geschichte, Orte, Kulturen, Fraktionen und Personen.

**Werkstatt**:
Der aktive Arbeitsbereich für Entwürfe, Auswertungen, Vorlagen und noch zu klärende Widersprüche, die noch keine gültigen Spielinhalte darstellen.
_Avoid_: Systemdesign

**Archiv**:
Der Aufbewahrungsbereich für unveränderte Quellen, Bilder und nicht mehr zur aktiven Arbeit gehörende Unterlagen.

**Widerspruch**:
Zwei oder mehr belegte Aussagen, die sich ohne gemeinsame Klärung nicht zu einer gültigen Regel zusammenführen lassen.

**Folder Note**:
Eine gleichnamige Übersichtsseite innerhalb eines Ordners, die als dessen Einstieg und Inhaltsverzeichnis dient.
_Avoid_: Index Page

**Reihenfolge im Dateibaum**:
Die Erweiterung Madan Navigation sortiert Dokumente numerisch nach `chapter`, danach `subchapter` und färbt ihre Titel nach dem Arbeitsstand. Ordner verwenden dafür ihre gleichnamige Folder Note. Die bisherige Reihenfolge ist in den Notiz-Properties hinterlegt. Die Pflege ist unter [[Werkstatt/Navigation-und-Sortierung]] beschrieben.

## Regelbegriffe

**Primärwert**:
Physis, Motorik, Vitalität, Willenskraft und Kognition (Cognition), jeweils 0–10. Realistischer Mindestwert: Spielercharaktere 1, Commoner 2. Die aktuellen Zuordnungen und Formeln stehen im Entwurf unter [[Regelwerk/Charakter/Primärwerte]]. Stabilität und Ausdauer sind vorläufig zwei Namen für denselben von Physis beeinflussten Wert.

**Sekundärwert**:
Ein aus einem Primärwert abgeleiteter Wert: Stabilität / Ausdauer, Bewegung, Lebenspunkte, Psyche oder aktive Fähigkeitenplätze. Übersicht und Einträge stehen unter [[Regelwerk/Charakter/Sekundärwerte/Sekundärwerte]]. Beide Ebenen sind miteinander verlinkt; die noch offenen Umrechnungen bleiben als solche gekennzeichnet.

**Fertigkeit**:
Ein grundlegender Kompetenzbereich eines Charakters, dem konkrete Domains zugeordnet werden können.
_Avoid_: Skill

**Domain**:
Eine mechanisch relevante Spezialisierung innerhalb einer Fertigkeit und der Zugang zu einem zugehörigen Skill Tree. Konkrete Boni und Sonderfähigkeiten werden dort beschrieben; ihre Würfelwirkung wird in der Werkstatt ausgearbeitet.

**Skill Tree**:
Die Fortschrittsstruktur einer Domain, über die konkrete Boni und Sonderfähigkeiten erworben werden.

**Society**:
Der aktuelle Name der Grundfertigkeit für gesellschaftliches Wissen. Die möglichen Domains Government, Economics und Factions werden noch geprüft.
_Avoid_: Culture als aktueller Name der Fertigkeit

**Arts**:
Die Grundfertigkeit für künstlerisches Schaffen und Darstellen in verschiedenen Formen, etwa Tanz, Musik, Schauspiel, bildender Kunst und Literatur. Diese Formen erfordern keine eigene Domain; besondere Skill Trees liegen unter Forgery, Imitation und einem noch zu benennenden Tanz-Kampf-Stil.

**Crafting of Electronic Devices**:
Eine wählbare Electronics-Domain für das Entwerfen und Herstellen neuer elektronischer Geräte ohne vorliegenden Bauplan, einschließlich möglicher Energiewaffen. Reparatur und Zusammenbau nach bekanntem Aufbau gehören zur Grundfertigkeit; konkrete Herstellungsanforderungen sind noch offen.

**Mechanical Crafting**:
Eine wählbare Engineering-Domain für das Entwerfen und Herstellen neuer mechanischer Gegenstände ohne vorliegenden Bauplan, etwa Nahkampfwaffen. Reparatur und Zusammenbau nach bekanntem Aufbau gehören zur Grundfertigkeit.

**Psionics**:
Die Grundfertigkeit für die aktive Nutzung und Kontrolle psionischer Kräfte.
_Avoid_: Channel

**Psionic Phenomena**:
Die Mysteries-Domain für das Erkennen und Untersuchen psionischer Phänomene sowie möglicherweise einzelne unerklärliche Kräfte. Ein „Wild Pick“ aus einem Psionics-Skill-Tree ist als Mechanik vorgeschlagen, aber nicht festgelegt; Psionics bleibt die Fertigkeit für gezielte Kontrolle.
_Avoid_: Psionics als Mysteries-Domain

**Piloting**:
Die Grundfertigkeit zum Fahren oder Fliegen eines Fahrzeugs, in dem sich die steuernde Figur befindet und mit dem sie sich bewegt.

**Control**:
Die Grundfertigkeit zur Fernsteuerung eines räumlich getrennten Objekts oder Systems, einschließlich Fahrzeugen. Die steuernde Figur bewegt sich nicht mit dem kontrollierten Objekt. Remote Vehicles ist keine eigene Domain.

**Würfelmechanik (Werkstattentwurf)**:
Die gesamte Würfelmechanik ist noch unfertig und liegt unter [[Werkstatt/Würfelmechanik/Würfelmechanik]]. Dazu gehören Fertigkeitswürfel, Fokus- und Risikopools, Seitenwertungen, C, Freischaltungen, Meisterschaften, Zielwerte und Erschwerungen. Ihre konkrete Ausgestaltung wird ausschließlich als Werkstattentwurf behandelt; im Regelwerk stehen dazu Verweise auf den Arbeitsbereich.

**Search**:
Die Grundfertigkeit für das aktive Absuchen von Personen, Orten und Gegenständen nach auffindbaren Informationen oder Objekten.
_Avoid_: Investigate als Name der Grundfertigkeit

**Investigation**:
Die Search-Domain für das Verbinden von Hinweisen und das Rekonstruieren von Vorgängen.

**Shoot**:
Die Grundfertigkeit für den Einsatz von Fernkampfwaffen. Jede Fernkampfwaffe kann ohne Nachteil durch eine fehlende Domain grundsätzlich benutzt werden; Domains spezialisieren auf Waffengattungen.

**Automatic Weapons**:
Die Shoot-Domain für automatische Schusswaffen, insbesondere Sturmgewehre und Maschinenpistolen.

**Ballistics**:
Die derzeitige Shoot-Domain für „primitive“ Fernkampfwaffen wie Bögen und Armbrüste. Ob der Name beibehalten wird, ist offen.

**Surveillance Evasion**:
Die Stealth-Domain mit eigenem Skill Tree zum Umgehen von Kameras und Scannern. Er soll auch erwerbbare Fähigkeiten enthalten, mit denen eine spezialisierte Figur die Gruppe schützt.

**Wilderness Stealth**:
Die Stealth-Domain mit eigenem Skill Tree für das Verbergen in der Natur. Er soll auch erwerbbare Fähigkeiten enthalten, mit denen eine spezialisierte Figur die Gruppe schützt.

**Imitation**:
Die Arts-Domain mit eigenem Skill Tree für das Nachahmen von Personen, Stimmen und Verhalten. Unbemerktes Vorgehen kann zusätzlich Stealth betreffen.

**Martial Dance**:
Arbeitstitel für die Arts-Domain, die Tanz und Kampf in einem fiktiven Stil verbindet. War Dance ist als Name erwogen; eine grazilere Alternative, konkrete Skill-Tree-Fähigkeiten und die Grenze zu Strike sind noch offen.
_Avoid_: Capoeira als endgültiger Domainname

**Media**:
Die Streetwise-Domain für das öffentliche digitale und soziale Leben, einschließlich des Cybernet. Technische Angriffe und Datenverarbeitung gehören zu Computing.

**Trapping**:
Die Survival-Domain für das Planen und Stellen von Fallen, auch mechanischer, technischer oder platzierter explosiver Fallen. Ausrüstung, besondere Skill-Tree-Fähigkeiten und die Grenze zu Engineering Explosives sind noch offen.

**Animal Control**:
Die Survival-Domain für das gezielte Führen oder Beeinflussen von Tieren. Besondere Skill-Tree-Fähigkeiten sind noch offen.

**Extreme Environments**:
Die Survival-Domain für Gefahreneinschätzung und Überlebensmaßnahmen in lebensfeindlichen Umgebungen. Konkrete Skill-Tree-Fähigkeiten und Ausrüstungsvoraussetzungen sind noch offen.

**Street Samurai**:
Die Strike-Domain für beweglichen Nahkampf mit agilen Waffen wie Schwertern. Genaue Waffengrenzen und Skill-Tree-Fähigkeiten sind noch offen.

**Enforcer**:
Die Strike-Domain für Nahkampf mit schweren Waffen wie großen Äxten und Keulen. Genaue Waffengrenzen und Skill-Tree-Fähigkeiten sind noch offen.

**Dirty Tricks**:
Die Thievery-Domain für schmutzige Tricks im Kampf. Konkrete Manöver und die Abgrenzung zu Strike sind noch offen.

**Guardian**:
Arbeitsname der Defend-Domain mit eigenem Skill Tree für das Schützen und defensive Unterstützen anderer.

**Dodge**:
Die Defend-Domain mit eigenem Skill Tree für besondere Ausweichmöglichkeiten. Gewöhnliches Ausweichen bleibt Grundanwendung.

**Bulwark**:
Arbeitsname der Defend-Domain für besondere Techniken mit ausgerüsteten Energieschilden. Besitz und normale Nutzung des Schildes sind keine Domain-Fähigkeiten.

**Forgery**:
Die Arts-Domain für das Anfertigen glaubhafter Kopien beliebiger Gegenstände oder Nachweise, die als Original durchgehen sollen. Eine Fälschung kann ein Vorhaben mit fallabhängigen Voraussetzungen sein: Die Spielleitung setzt den Rahmen, die Spielenden denken sich gehaltvolle benötigte Dinge aus und beschaffen sie. Ein unbemerkter Austausch kann ein gewöhnlicher Thievery-Wurf sein. Personenimitation gehört zur Arts-Domain Imitation; die Grenze zu Computing, Electronics und Engineering bei technischen Kopien ist noch offen.
_Avoid_: Fraud als Name dieser Domain

**Pickpocketing**:
Die Thievery-Domain für Taschendiebstahl mit noch auszuarbeitenden besonderen Skill-Tree-Fähigkeiten.

**Burglary**:
Die Thievery-Domain für Einbruch sowie das Überwinden von Zugangssperren und Sicherheitssystemen. Einfaches mechanisches Schlossknacken gehört bereits zur Grundfertigkeit; besondere Schlossarten und Sicherheitstricks können im Skill Tree erschlossen werden. Die Grenze zu Computing und Electronics ist noch offen.

**Erste Hilfe**:
Eine Grundanwendung von Medicine zur medizinischen Erstversorgung. Sie erfordert keine eigene Domain.
_Avoid_: First Aid als Medicine-Domain

**Combat Medic**:
Die Medicine-Domain für die provisorische Behandlung unter akutem Zeitdruck. Ihr Schwerpunkt ist die Behandlungsdauer; konkrete Sofortwirkungen und Kosten sind noch festzulegen.

**Reconstruction**:
Die Medicine-Domain für die körperliche Wiederherstellung nach schweren Verletzungen, insbesondere bei verlorenen Gliedmaßen. Verfahren und Grenzen sind noch offen.

**Pharmacy**:
Die Medicine-Domain für das Wissen über Medikamente, Stims, Drogen und vergleichbare Wirkstoffe sowie deren Herstellung. Herstellungsanforderungen sind noch offen.

**Meisterschaft (bisheriger Werkstattentwurf)**:
Eine an eine Domäne gebundene Erweiterung, durch die bei passenden Proben die 6 zwei Erfolge zählt. Die 4 als Erfolg ist eine separate Freischaltung ab Fertigkeitsstufe 5. Beide Freischaltungen wurden in diesem Entwurf unabhängig betrachtet.

**Freischaltung der 4**:
Ab Fertigkeitsstufe 5 kann „4 zählt als Erfolg“ separat freigeschaltet werden. Die Stufe gewährt den Bonus nicht automatisch; Kosten und Erwerbsweg sind noch offen. Maßgeblich ist die ursprüngliche Fertigkeitsstufe vor Erschwerungen; diese ziehen ausschließlich Würfel ab und heben eine vorhandene Freischaltung nicht auf.

**Fokuswürfel (bisheriger Werkstattentwurf)**:
Fokuswürfel repräsentieren Spezialisierungen und ersetzen einen Teil des Standardpools: Fertigkeit 8, Fokus 3 ergibt 5 Standard- und 3 Fokuswürfel. Schwierigkeit entfernt zuerst Standard-, danach Fokuswürfel bis mindestens 0; optionale Risikowürfel werden separat hinzugefügt und nicht abgezogen. Der frei konfigurierbare Rechner unter [[Werkstatt/Würfelmechanik/Würfelrechner-frei]] vergleicht diesen Ansatz mit und ohne variable Zielwerte. Ohne Zielwert ist mindestens ein Nettoerfolg nötig. Ein C auf irgendeinem Würfel lässt den gesamten Wurf scheitern. Die additive Variante steht unter [[Werkstatt/Würfelmechanik/Würfelrechner]].

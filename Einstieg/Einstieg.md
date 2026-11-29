---
type: index
status: in arbeit
chapter: 1
subchapter: 0
---

# Projekt Madan – Einstieg

Projekt Madan verbindet ein spielbares Pen-&-Paper-Regelwerk mit einem eigenen Universum. Die Hauptbereiche führen von Übersichten zu ausführlichen Einträgen.

## Hauptbereiche

- [[Regelwerk/Regelwerk|Regelwerk]] – Kernregeln, Charakter und Ausrüstung.
- [[Welt/Welt|Welt]] – Geschichte, Orte, Kulturen, Fraktionen und Personen des Universums.
- [[Glossar/Glossar|Glossar]] – ausführliche Einzeleinträge zum Nachschlagen.
- [[Werkstatt/Werkstatt|Werkstatt]] – Auswertungen, Vorlagen und offene Widersprüche.
- [[Archiv/Archiv|Archiv]] – unveränderte Quellen und Bilder.
- [[AGENTS|Arbeitsregeln]] – Ablage, Quellentreue, Sprache und Git-Konventionen.

## Importstand

| Quelle | Stand |
|---|---|
| DOCX-Regelentwurf | Vollständige Textextraktion vorhanden; thematische Aufteilung in Arbeit. |
| Website-Prototyp | Dateien und Auswertung vorhanden; als Prototyp gekennzeichnet. |
| Skill-Chats | Zwei vollständige Transkripte und quellennahe Auswertungen vorhanden. Veraltete Kandidatenseiten wurden entfernt. |
| Berechnungstabelle (XLSX) | Noch nicht ausgelesen; keine Inhalte daraus abgeleitet. |

Weitere Einzelheiten stehen unter [[Werkstatt/Importstatus-und-Lücken]].

## Notizstatus

Die Property `status` beschreibt den Arbeitsstand einer Notiz. In den Properties kann sie mit Custom Selectors aus einer Liste gewählt werden. Die Farbe des Dateititels in der linken Leiste zeigt denselben Arbeitsstand.

| Status | Bedeutung |
|---|---|
| `to do` | Gedämpftes Grau: Thema noch nicht als gemeinsame Arbeitsgrundlage übernommen. |
| `in arbeit` | Gedämpftes Blau: Inhalt wird entwickelt. |
| `abzustimmen` | Gedämpftes Rot: Konkreter Entwurf oder Entscheidung wartet auf gemeinsame Klärung. |
| `abgeschlossen` | Gedämpftes Grün: Der bisherige Stand ist gemeinsam abgestimmt; weitere Fragen können offen bleiben. |

Der Arbeitsstand gilt für die gesamte Notiz. Bereits geklärte und noch offene Domains bleiben im Inhalt voneinander unterscheidbar; ihre Entscheidungen werden nicht aus der Titelfarbe abgeleitet. Die früheren Werte wurden so übertragen: `vorschlag` → `to do`, `entwurf` → `in arbeit`, `abgestimmter entwurf` → `abgeschlossen`. Ein späterer neuer Entwurf kann den Arbeitsstand erneut öffnen.

Die Property `type` beschreibt dagegen die Art der Notiz. Sie ist eine frei festgelegte Kategorie fuer Suche, Filter und Uebersichten und aendert allein keine Spielfunktion. Fuer die Uebersicht [[Regelwerk/Charakter/Fertigkeiten/Fertigkeiten|Fertigkeiten]] verwenden wir `regelwerk`, fuer die einzelnen Skills `skill`.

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

Die Property `status` beschreibt den nächsten Arbeitsschritt einer Notiz. In den Properties kann sie mit Custom Selectors aus einer Liste gewählt werden. Die Farbe des Dateititels in der linken Leiste zeigt denselben Arbeitsstand.

| Status | Bedeutung |
|---|---|
| `to do` | Grau: Thema noch nicht bearbeitet. |
| `in arbeit` | Blau: Inhalt wird entwickelt. |
| `abzustimmen` | Rot: Konkreter Entwurf oder Entscheidung wartet auf gemeinsame Klärung. |
| `abgeschlossen` | Grün: Für den aktuellen Umfang gemeinsam geklärt; kann später wieder geöffnet werden. |

Der Arbeitsstand gilt für die gesamte Notiz. Bereits geklärte und noch offene Domains bleiben im Inhalt voneinander unterscheidbar; ihre Entscheidungen werden nicht aus der Titelfarbe abgeleitet. Die bisherigen Statuswerte wurden vorsichtig nach `in arbeit` übertragen, Vorlagen nach `to do`. Eine konkrete Abstimmung oder ein Abschluss wird einzeln gesetzt.

Die Property `type` beschreibt dagegen die Art der Notiz. Sie ist eine frei festgelegte Kategorie fuer Suche, Filter und Uebersichten und aendert allein keine Spielfunktion. Fuer die Uebersicht [[Regelwerk/Charakter/Fertigkeiten/Fertigkeiten|Fertigkeiten]] verwenden wir `regelwerk`, fuer die einzelnen Skills `skill`.

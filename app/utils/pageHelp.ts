export type HelpSection = {
  heading: string
  items: string[]
}

export type PageHelp = {
  title: string
  lead: string
  sections?: HelpSection[]
  hint?: string
}

const fallback: PageHelp = {
  title: "Dokedu",
  lead: "Dokedu hält Lernbeobachtungen fest und macht daraus Fachstände und Berichte.",
  sections: [
    {
      heading: "Der Ablauf",
      items: [
        "Schüler anlegen: Einstellungen → Schüler.",
        "Beobachtung als Eintrag festhalten und Kinder, Fächer und Tags zuordnen.",
        "Den Stand pro Kind unter Schüler → Fächer prüfen.",
        "Unter Berichte pro Kind ein PDF zusammenstellen."
      ]
    }
  ]
}

const studentCompetenceSections: HelpSection[] = [
  {
    heading: "Note",
    items: [
      "Jedes Fach hat eine Note von 1 bis 6 (1 sehr gut, 2 gut, 3 befriedigend, 4 ausreichend, 5 mangelhaft, 6 ungenügend).",
      "Ein Klick auf ein Fach klappt es auf. Dort setzt du die Note mit den Knöpfen 1 bis 6.",
      "Der Verlauf listet jede Änderung mit Datum und Quelle: „Eintrag“ (aus einer Beobachtung) oder „Manuell“.",
      "In Berichten zählt je Fach die zuletzt gesetzte Note."
    ]
  }
]

const catalog: { match: RegExp; help: PageHelp }[] = [
  {
    match: /^\/login$/,
    help: {
      title: "Anmelden",
      lead: "Melde dich mit E-Mail-Adresse und Passwort an. Konten legt ein Admin unter Einstellungen → Benutzer an.",
      sections: [
        {
          heading: "Gut zu wissen",
          items: [
            "Das Passwort hat mindestens 8 Zeichen.",
            "Nach dem Login landest du bei den Einträgen.",
            "Passwort vergessen? Über den Link unter dem Formular bekommst du eine E-Mail zum Zurücksetzen."
          ]
        }
      ]
    }
  },
  {
    match: /^\/register$/,
    help: {
      title: "Registrieren",
      lead: "Legt eine neue Organisation mit einem Besitzer-Konto an.",
      sections: [
        {
          heading: "Felder",
          items: [
            "Organisation: Name der Schule oder Einrichtung. Er steht später auf dem Deckblatt der Berichte und lässt sich unter Einstellungen → Organisation ändern.",
            "Vorname, Nachname, E-Mail und Passwort (mindestens 8 Zeichen) des Besitzers.",
            "Es wird keine Bestätigungs-E-Mail verschickt; du kannst dich direkt anmelden."
          ]
        }
      ],
      hint: "Die Registrierung ist nur verfügbar, wenn der Betreiber sie aktiviert hat. Weitere Personen legst du als Besitzer oder Admin unter Einstellungen → Benutzer an."
    }
  },
  {
    match: /^\/forgot-password$/,
    help: {
      title: "Passwort vergessen",
      lead: "Du bekommst per E-Mail einen Link, mit dem du ein neues Passwort setzt.",
      sections: [
        {
          heading: "Ablauf",
          items: [
            "E-Mail-Adresse deines Kontos eingeben und absenden.",
            "Der Link ist 24 Stunden gültig und lässt sich nur einmal verwenden.",
            "Pro Adresse sind höchstens 3 Anfragen pro Stunde möglich."
          ]
        }
      ],
      hint: "Aus Sicherheitsgründen erscheint immer dieselbe Bestätigung, auch wenn zu der Adresse kein Konto existiert. Kommt nach einigen Minuten nichts an, prüfe den Spam-Ordner oder frage deinen Admin."
    }
  },
  {
    match: /^\/reset-password$/,
    help: {
      title: "Neues Passwort setzen",
      lead: "Vergib ein neues Passwort für dein Konto.",
      sections: [
        {
          heading: "Wichtig",
          items: [
            "Das Passwort braucht mindestens 8 Zeichen.",
            "Du musst über den Link aus der E-Mail hierher kommen; ohne gültiges Token in der Adresse schlägt das Speichern fehl.",
            "Nach dem Speichern bist du überall abgemeldet und meldest dich mit dem neuen Passwort an."
          ]
        }
      ]
    }
  },
  {
    match: /^\/entries\/[^/]+/,
    help: {
      title: "Eintrag bearbeiten",
      lead: "Ein Eintrag ist eine Beobachtung: Text, Datum und die Kinder, um die es geht.",
      sections: [
        {
          heading: "Schritt für Schritt",
          items: [
            "Beschreibe die Beobachtung im Textfeld und stelle rechts das Datum der Beobachtung ein.",
            "Mit „+ Schüler“ wählst du die beteiligten Kinder (Suche und Klassenstufen-Filter helfen; erneutes Anklicken entfernt ein Kind wieder).",
            "Füge zuerst alle Kinder hinzu, dann die Fächer: Ohne ausgewähltes Kind lässt sich kein Fach zuordnen.",
            "„+ Tags“ und „+ Veranstaltungen“ ordnen den Eintrag ein; nach Tags kannst du später in der Liste filtern."
          ]
        },
        {
          heading: "Fächer und Note",
          items: [
            "Ein zugeordnetes Fach gilt für alle Kinder dieses Eintrags und startet mit Note 4 (ausreichend).",
            "Klicke auf die blaue Zahl, um die Note weiterzuschalten: 1 (sehr gut) bis 6 (ungenügend), danach wieder 1.",
            "Das ✕ nimmt das Fach wieder aus dem Eintrag.",
            "Im Bericht erscheint die Note als Zahl."
          ]
        },
        {
          heading: "Speichern",
          items: [
            "Text und Datum werden kurz nach dem Tippen automatisch gespeichert; „Speichern“ erzwingt es sofort.",
            "„Archivieren“ blendet den Eintrag aus allen Listen aus."
          ]
        }
      ],
      hint: "Das Hochladen von Dateien ist in dieser Version noch nicht möglich."
    }
  },
  {
    match: /^\/entries$/,
    help: {
      title: "Einträge",
      lead: "Alle Lernbeobachtungen der Einrichtung, die zuletzt angelegten zuerst.",
      sections: [
        {
          heading: "So gehst du vor",
          items: [
            "„Eintrag erstellen“ legt sofort einen leeren Eintrag an und öffnet ihn zum Schreiben.",
            "Ein Klick auf eine Zeile öffnet einen bestehenden Eintrag."
          ]
        },
        {
          heading: "Finden und sortieren",
          items: [
            "Die Suche durchsucht den Beschreibungstext.",
            "Filter, kombinierbar: Schüler (Einträge, in denen das Kind vorkommt), Lehrer (wer den Eintrag geschrieben hat) und Tags.",
            "Sortieren nach „Datum“ (Tag der Beobachtung) oder „Erstellt am“ (Anlage im System); ein weiterer Klick dreht die Richtung um.",
            "Weitere Einträge lädst du durch Herunterscrollen nach (jeweils 25)."
          ]
        },
        {
          heading: "Exportieren",
          items: ["Erzeugt ein PDF der Einträge, die durch Suche und Filter gerade angezeigt werden (höchstens 1000)."]
        }
      ],
      hint: "Filter und Sortierung bleiben nur für die aktuelle Browser-Sitzung erhalten."
    }
  },
  {
    match: /^\/students\/[^/]+\/competences\/[^/]+/,
    help: {
      title: "Fächer des Kindes",
      lead: "Lernstand je Fach.",
      sections: studentCompetenceSections
    }
  },
  {
    match: /^\/students\/[^/]+\/competences/,
    help: {
      title: "Fächer des Kindes",
      lead: "So steht das Kind in den Fächern.",
      sections: studentCompetenceSections
    }
  },
  {
    match: /^\/students\/[^/]+/,
    help: {
      title: "Schülerprofil",
      lead: "Kurzprofil mit Klasse und Geburtstag. Der eigentliche Lernstand steckt unter „Fächer“.",
      sections: [
        {
          heading: "Was du hier tust",
          items: [
            "„Fächer“ öffnet den Stand dieses Kindes über alle Fächer.",
            "Name, Klassenstufe, Geburtstag und Geburtsort änderst du unter Einstellungen → Schüler."
          ]
        }
      ]
    }
  },
  {
    match: /^\/students$/,
    help: {
      title: "Schüler",
      lead: "Alle Kinder zum Nachschlagen, mit Klasse und Geburtstag.",
      sections: [
        {
          heading: "Was du hier tust",
          items: [
            "Ein Klick auf ein Kind öffnet das Profil, von dort kommst du zu den Fächern.",
            "Die Suche filtert nach Namen; Vorname, Nachname, Klasse und Geburtstag lassen sich sortieren.",
            "Neue Kinder und geänderte Stammdaten verwaltest du unter Einstellungen → Schüler."
          ]
        }
      ],
      hint: "Der Filter-Knopf ist in dieser Version noch ohne Funktion."
    }
  },
  {
    match: /^\/projects\/new$/,
    help: {
      title: "Veranstaltung erstellen",
      lead: "Lege ein Projekt, einen Ausflug oder ein Thema an, zu dem du Beobachtungen bündeln willst.",
      sections: [
        {
          heading: "So gehst du vor",
          items: [
            "Trage in der großen Zeile den Namen ein, darunter optional eine Beschreibung und den Zeitraum.",
            "„Erstellen“ speichert und öffnet die Veranstaltung; das ✕ bricht ab."
          ]
        }
      ]
    }
  },
  {
    match: /^\/projects\/export$/,
    help: {
      title: "Veranstaltungen exportieren",
      lead: "Dieser Export ist in dieser Version noch nicht umgesetzt."
    }
  },
  {
    match: /^\/projects\/[^/]+/,
    help: {
      title: "Veranstaltung",
      lead: "Name, Beschreibung und Zeitraum bearbeitest du direkt in den Feldern.",
      sections: [
        {
          heading: "Speichern und archivieren",
          items: [
            "Änderungen werden sofort gespeichert; einen Speichern-Knopf gibt es nicht.",
            "„Archivieren“ nimmt die Veranstaltung nach Rückfrage aus der Liste."
          ]
        }
      ],
      hint: "Dieser Veranstaltung sind in dieser Version noch keine Fächer zugeordnet."
    }
  },
  {
    match: /^\/projects$/,
    help: {
      title: "Veranstaltungen",
      lead: "Projekte, Ausflüge oder Themen, zu denen du Beobachtungen bündelst.",
      sections: [
        {
          heading: "So gehst du vor",
          items: [
            "„Veranstaltung erstellen“ legt Name, Beschreibung, Start und Ende fest.",
            "In einem Eintrag verknüpfst du sie über „+ Veranstaltungen“.",
            "Ein Klick auf eine Zeile öffnet die Veranstaltung; die Suche filtert die Liste."
          ]
        }
      ],
      hint: "Der Filter-Knopf und der Export sind in dieser Version noch ohne Funktion."
    }
  },
  {
    match: /^\/competences\/[^/]+/,
    help: {
      title: "Fächer",
      lead: "Die Fächer der Einrichtung.",
      sections: [
        {
          heading: "Nutzung",
          items: [
            "Hier siehst du die Fächer nur nach. Zuordnen tust du sie in Einträgen über „+ Fächer“, bewerten unter Schüler → Fächer."
          ]
        }
      ],
      hint: "Admins legen Fächer unter Einstellungen → Fächer an. Der Katalog startet leer."
    }
  },
  {
    match: /^\/competences$/,
    help: {
      title: "Fächer",
      lead: "Die Fächer der Einrichtung, die du Beobachtungen und Berichten zuordnen kannst.",
      sections: [
        {
          heading: "Nutzung",
          items: [
            "Die Liste zeigt Name und Klassenstufen. Es gibt keine Unterebene.",
            "Zuordnen tust du Fächer in Einträgen über „+ Fächer“, die Note setzt du unter Schüler → Fächer oder direkt im Eintrag (1 sehr gut bis 6 ungenügend)."
          ]
        }
      ],
      hint: "Admins legen Fächer unter Einstellungen → Fächer an. Der Katalog startet leer."
    }
  },
  {
    match: /^\/attendances/,
    help: {
      title: "Anwesenheit",
      lead: "Halte pro Kind fest, ob es da war.",
      sections: [
        {
          heading: "Status setzen",
          items: [
            "Beim Öffnen steht immer das heutige Datum. Mit den Pfeilen oder dem Datumsfeld wechselst du den Tag.",
            "Alle Kinder gelten an dem Tag automatisch als anwesend. Du trägst nur Abweichungen ein: abwesend, verspätet oder krank.",
            "Rechts neben jedem Namen stehen vier Knöpfe: anwesend (Häkchen), abwesend (durchgestrichener Kreis), verspätet (Uhr) und krank (Krankenhaus). Der aktive Status ist dunkel.",
            "Bei „verspätet“ erscheint ein Uhr-Knopf, mit dem du die Minuten einträgst.",
            "Bei allem außer „anwesend“ erscheint beim Darüberfahren ein Knopf für einen Kommentar."
          ]
        }
      ],
      hint: "Das Suchfeld filtert die Liste in dieser Version noch nicht."
    }
  },
  {
    match: /^\/reports\/new$/,
    help: {
      title: "Bericht erstellen (veraltet)",
      lead: "Diese Seite gehört zu einem älteren Ablauf und erzeugt in dieser Version keinen Bericht.",
      sections: [
        {
          heading: "Stattdessen",
          items: ["Öffne unter „Berichte“ das Kind und stelle den Bericht dort zusammen."]
        }
      ]
    }
  },
  {
    match: /^\/reports\/[^/]+/,
    help: {
      title: "Bericht bearbeiten",
      lead: "Links stellst du den Lernstandsbericht zusammen, rechts siehst du das PDF.",
      sections: [
        {
          heading: "Kopf des Berichts",
          items: [
            "Name, Geburtsdatum und Geburtsort kommen aus den Stammdaten und sind hier gesperrt. Ändere sie über „Bearbeiten“ unter Einstellungen → Schüler.",
            "Schuljahr und Einleitung: Das Schuljahr steht auf dem Deckblatt, die Einleitung auf einer eigenen Seite danach.",
            "„Deckblatt anzeigen“ schaltet die erste Seite ein oder aus."
          ]
        },
        {
          heading: "Fächer auswählen",
          items: [
            "Hake Fächer an; sie erscheinen im PDF. „Alle Fächer auswählen“ nimmt alles.",
            "„Noten im Bericht anzeigen“ blendet die Note 1–6 (1 sehr gut bis 6 ungenügend) ein oder aus.",
            "Je Fach gilt die zuletzt gesetzte Note; ohne Bewertung steht ein Strich, wenn Noten sichtbar sind.",
            "„Zeitraum einschränken“ berücksichtigt nur Bewertungen aus dem gewählten Zeitraum.",
            "„Nur bewertete Fächer“ blendet Fächer ohne Note aus."
          ]
        },
        {
          heading: "Speichern und Herunterladen",
          items: [
            "Deckblatt, Zeitraum, „Nur bewertete Fächer“ und „Noten anzeigen“ speichern sich selbst.",
            "Status, Schuljahr, Einleitung und die Fächerauswahl wirken erst nach „Speichern“; dann aktualisiert sich die Vorschau.",
            "Der Status (Entwurf, In Arbeit, In Prüfung, Abgeschlossen) ist ein Vermerk für dich und ändert das PDF nicht.",
            "„Herunterladen“ speichert das PDF als bericht-Vorname-Nachname.pdf."
          ]
        }
      ],
      hint: "Name, Untertitel und Logo auf dem Deckblatt kommen aus Einstellungen → Organisation."
    }
  },
  {
    match: /^\/reports$/,
    help: {
      title: "Berichte",
      lead: "Pro Kind gibt es einen Lernstandsbericht als PDF.",
      sections: [
        {
          heading: "So gehst du vor",
          items: [
            "Die Liste zeigt automatisch alle Schüler; ein Bericht wird nicht separat angelegt, sondern direkt bearbeitet. Das PDF enthält Deckblatt, Einleitung und die gewählten Fächer.",
            "Ein Klick auf ein Kind öffnet den Editor mit PDF-Vorschau.",
            "Die Spalte „Status“ zeigt den Vermerk Entwurf, In Arbeit, In Prüfung oder Abgeschlossen."
          ]
        },
        {
          heading: "Finden",
          items: ["Die Suche filtert nach Vor- und Nachname; Vorname, Nachname und Klasse lassen sich sortieren."]
        }
      ],
      hint: "Neu angelegte Kinder erscheinen nach dem Neuladen der Seite in der Liste."
    }
  },
  {
    match: /^\/tags/,
    help: {
      title: "Tags",
      lead: "Tags sind frei wählbare Schlagwörter in einer Farbe, mit denen du Einträge einordnest.",
      sections: [
        {
          heading: "Verwalten",
          items: [
            "Neuen Tag anlegen: Name und Farbe wählen, beides ist nötig.",
            "Einen vorhandenen Tag anklicken, um Name oder Farbe zu ändern.",
            "Die Suche filtert die Liste."
          ]
        },
        {
          heading: "Nutzen",
          items: ["In einem Eintrag ordnest du Tags über „+ Tags“ zu.", "In der Eintragsliste kannst du nach einem Tag filtern."]
        }
      ]
    }
  },
  {
    match: /^\/settings\/users\/new$/,
    help: {
      title: "Benutzer anlegen",
      lead: "Lege ein Konto für Lehrkräfte oder Admins an.",
      sections: [
        {
          heading: "Felder",
          items: [
            "Vorname, Nachname, E-Mail und Rolle (Admin oder Lehrer) sind Pflicht.",
            "Die Person bekommt eine E-Mail mit einem Link, über den sie ihr Passwort setzt (24 Stunden gültig).",
            "Kinder legst du unter Einstellungen → Schüler an; sie bekommen kein Konto.",
            "Nur Admin und Besitzer dürfen Konten anlegen."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/users\/[^/]+/,
    help: {
      title: "Benutzer bearbeiten",
      lead: "Konto einer Lehrkraft oder eines Admins.",
      sections: [
        {
          heading: "Gut zu wissen",
          items: [
            "Vorname und Nachname speicherst du mit „Speichern“.",
            "E-Mail und Rolle sind nach dem Anlegen gesperrt.",
            "„Archivieren“ nimmt das Konto nach Rückfrage aus der Liste. Nur Admin und Besitzer dürfen das."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/users$/,
    help: {
      title: "Benutzer",
      lead: "Alle Konten außer Schülern: Besitzer, Admins und Lehrer.",
      sections: [
        {
          heading: "Was du hier tust",
          items: [
            "„Benutzer erstellen“ legt ein neues Konto an (nur Admin und Besitzer).",
            "Ein Klick auf eine Zeile öffnet das Konto.",
            "Die Suche filtert nach Namen; Vorname und Nachname lassen sich sortieren."
          ]
        }
      ],
      hint: "Nur Admin und Besitzer dürfen Konten anlegen, bearbeiten oder archivieren."
    }
  },
  {
    match: /^\/settings\/students\/new$/,
    help: {
      title: "Schüler anlegen",
      lead: "Nimm ein neues Kind in die Einrichtung auf.",
      sections: [
        {
          heading: "Felder",
          items: [
            "Vorname und Nachname sind Pflicht.",
            "Klassenstufe als Zahl von 1 bis 13. Sie erscheint als „n. Klasse“ und steuert die Filter 1–4, 5–7, 8–10 und 11–13 bei der Schülerauswahl.",
            "Der Geburtstag erscheint im Profil und auf dem Deckblatt des Berichts.",
            "Den Geburtsort ergänzt du nach dem Anlegen beim Bearbeiten; er steht ebenfalls auf dem Deckblatt."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/students\/[^/]+/,
    help: {
      title: "Schüler bearbeiten",
      lead: "Stammdaten eines Kindes.",
      sections: [
        {
          heading: "Gut zu wissen",
          items: [
            "Vorname, Nachname, Klassenstufe, Geburtstag und Geburtsort: Diese Angaben stehen auch im Bericht.",
            "„Archivieren“ blendet das Kind nach Rückfrage aus Anwesenheit und Berichten aus; seine Einträge bleiben erhalten."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/students$/,
    help: {
      title: "Schüler verwalten",
      lead: "Stammdaten aller Kinder: anlegen, ändern, archivieren.",
      sections: [
        {
          heading: "Was du hier tust",
          items: [
            "„Schüler erstellen“ nimmt ein Kind auf; danach taucht es in Anwesenheit, Berichten und der Schülerauswahl auf.",
            "Ein Klick auf eine Zeile öffnet das Kind zum Bearbeiten oder Archivieren.",
            "Sortierbar nach Vorname, Nachname und Klassenstufe."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/data-export$/,
    help: {
      title: "Datenexport",
      lead: "Sichere die Daten deiner Organisation als ZIP-Datei.",
      sections: [
        {
          heading: "Gut zu wissen",
          items: [
            "Nur Admin und Besitzer dürfen exportieren.",
            "Das ZIP enthält je Datentabelle eine CSV-Datei sowie eine Datei export_metadata.json.",
            "Passwörter und Zurücksetz-Token sind nicht enthalten."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/organisation$/,
    help: {
      title: "Organisation",
      lead: "Name, Untertitel und Logo deiner Einrichtung.",
      sections: [
        {
          heading: "Gut zu wissen",
          items: [
            "Der Name steht auf dem Deckblatt der Berichte.",
            "Der Untertitel steht darunter (zum Beispiel die Schulform). Leer lassen, wenn du nichts darunter willst.",
            "Name und Untertitel können nur Admin und Besitzer speichern.",
            "Als Logo lädst du eine Bilddatei hoch; es erscheint auf dem Deckblatt."
          ]
        }
      ]
    }
  },
  {
    match: /^\/settings\/competences/,
    help: {
      title: "Fächer bearbeiten",
      lead: "Das sind die Fächer, die du Beobachtungen und Berichten zuordnen kannst. Es gibt keine Unterebene.",
      sections: [
        {
          heading: "Wofür das genutzt wird",
          items: [
            "In einem Eintrag wählst du über „+ Fächer“ Fächer und setzt dort die Note 1–6.",
            "Unter Schüler → Fächer siehst du denselben Stand pro Kind, mit Verlauf.",
            "Im Bericht hakst du Fächer an; das PDF zeigt je Fach die Note."
          ]
        },
        {
          heading: "Bedienung",
          items: [
            "„Fach anlegen“ setzt Name, Farbe und Klassenstufen.",
            "Bleistift ändert ein Fach. Papierkorb archiviert es. Bereits gesetzte Noten in Einträgen bleiben stehen."
          ]
        },
        {
          heading: "Klassenstufen",
          items: [
            "„Von“ und „bis“ sind ein Hinweis, für welche Jahrgänge das Fach gedacht ist (Standard 1–13).",
            "Sie filtern die Zuordnung in Einträgen nicht."
          ]
        }
      ],
      hint: "Nur Admin und Besitzer dürfen Fächer ändern. Der Katalog startet leer."
    }
  },
  {
    match: /^\/settings/,
    help: {
      title: "Einstellungen",
      lead: "Verwaltung von Organisation, Benutzern, Schülern und Fächern.",
      sections: [
        {
          heading: "Navigation",
          items: ["Links wechselst du zwischen den Bereichen; „Zurück“ bringt dich zu den Einträgen."]
        }
      ]
    }
  }
]

export function pageHelpFor(path: string): PageHelp {
  const normalized = path.replace(/\/+$/, "") || "/"
  const found = catalog.find((entry) => entry.match.test(normalized))
  return found?.help ?? fallback
}

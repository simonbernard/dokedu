export type PageHelp = {
  title: string
  lead: string
  items?: string[]
  hint?: string
}

const fallback: PageHelp = {
  title: "Dokedu",
  lead: "Dokedu dokumentiert Lernbeobachtungen und verknüpft sie mit Kompetenzen, Schüler:innen und Berichten.",
  items: [
    "Über die linke Navigation erreichst du Einträge, Schüler, Veranstaltungen, Kompetenzen, Anwesenheit, Berichte und Tags.",
    "Einstellungen (Organisation, Benutzer, Schüler anlegen, Datenexport) findest du unten links."
  ]
}

const catalog: { match: RegExp; help: PageHelp }[] = [
  {
    match: /^\/login\/?$/,
    help: {
      title: "Anmelden",
      lead: "Melde dich mit der E-Mail-Adresse und dem Passwort deines Benutzerkontos an.",
      items: [
        "Nach dem Login landest du bei den Einträgen.",
        "Passwort vergessen funktioniert nur, wenn der E-Mail-Versand eingerichtet ist."
      ]
    }
  },
  {
    match: /^\/register\/?$/,
    help: {
      title: "Registrieren",
      lead: "Hier wird die erste Organisation samt Besitzer-Konto angelegt.",
      items: [
        "Organisation, Name, E-Mail und Passwort (mindestens 8 Zeichen) sind Pflicht.",
        "Es wird keine Bestätigungsmail verschickt — danach einfach anmelden."
      ],
      hint: "Die Selbstregistrierung ist in dieser Installation in der Regel deaktiviert. Neue Personen legt ein Admin unter Einstellungen → Benutzer an."
    }
  },
  {
    match: /^\/forgot-password\/?$/,
    help: {
      title: "Passwort vergessen",
      lead: "Fordere einen Link zum Zurücksetzen des Passworts an.",
      items: ["Gib die E-Mail-Adresse deines Kontos ein."],
      hint: "Ohne eingerichteten E-Mail-Versand kommt kein Link an. Ein Admin kann dich dann neu anlegen oder das Passwort anderweitig setzen."
    }
  },
  {
    match: /^\/reset-password\/?$/,
    help: {
      title: "Passwort setzen",
      lead: "Vergib ein neues Passwort über den Link aus der E-Mail.",
      items: ["Ohne gültigen Token in der Adresse schlägt das Zurücksetzen fehl."]
    }
  },
  {
    match: /^\/entries\/[^/]+/,
    help: {
      title: "Eintrag bearbeiten",
      lead: "Ein Eintrag ist eine Lernbeobachtung: Text, Datum, beteiligte Schüler:innen und optional Kompetenzen, Veranstaltungen, Tags und Dateien.",
      items: [
        "Beschreibung und Datum werden automatisch (kurz verzögert) gespeichert; Speichern erzwingt das sofort.",
        "Wähle zuerst mindestens eine Schülerin oder einen Schüler, danach kannst du Kompetenzen zuordnen.",
        "Kompetenzen erhalten ein Niveau (0–3).",
        "Tags und Veranstaltungen lassen sich ebenfalls verknüpfen.",
        "Archivieren blendet den Eintrag aus der Liste aus."
      ],
      hint: "Datei-Upload ist in dieser Version noch nicht verfügbar."
    }
  },
  {
    match: /^\/entries/,
    help: {
      title: "Einträge",
      lead: "Hier liegen alle Lernbeobachtungen. Ein neuer Eintrag ist eine leere Beobachtung, die du danach ausfüllst.",
      items: [
        "Eintrag erstellen legt einen leeren Eintrag an und öffnet ihn.",
        "Suche und Filter (Schüler, Lehrkraft, Tags) schränken die Liste ein.",
        "Sortieren geht nach Beobachtungsdatum oder Erstelldatum.",
        "Exportieren erzeugt ein PDF der aktuell gefilterten Liste."
      ]
    }
  },
  {
    match: /^\/students\/[^/]+\/competences\/[^/]+/,
    help: {
      title: "Kompetenzen der Schülerin / des Schülers",
      lead: "Du siehst die Unterkompetenzen dieser Gruppe oder dieses Fachs.",
      items: [
        "Fächer und Gruppen lassen sich weiter aufklappen.",
        "Einzelkompetenzen kannst du aufklappen, um den Verlauf zu sehen.",
        "Das Niveau (0–3) lässt sich hier auch manuell setzen — zusätzlich zu Bewertungen aus Einträgen."
      ]
    }
  },
  {
    match: /^\/students\/[^/]+\/competences/,
    help: {
      title: "Kompetenzen der Schülerin / des Schülers",
      lead: "Überblick über den Kompetenzstand dieser Person.",
      items: [
        "Der Katalog ist hierarchisch: Fach → Gruppe → Kompetenz.",
        "Auf einer Kompetenz siehst du Verlauf und Quelle (Eintrag oder manuell).",
        "Niveaus: 0 bis 3."
      ]
    }
  },
  {
    match: /^\/students\/[^/]+/,
    help: {
      title: "Schülerprofil",
      lead: "Kurzprofil mit Klasse und Geburtstag.",
      items: [
        "Über Kompetenzen gelangst du zum Lernstand dieser Person.",
        "Stammdaten (Name, Klasse, …) werden unter Einstellungen → Schüler bearbeitet."
      ]
    }
  },
  {
    match: /^\/students/,
    help: {
      title: "Schüler",
      lead: "Liste aller Schüler:innen zum Nachschlagen und Öffnen des Profils.",
      items: [
        "Suche nach Namen.",
        "Spalten Vorname, Nachname, Klasse und Geburtstag sind sortierbar.",
        "Neue Schüler:innen legst du unter Einstellungen → Schüler an."
      ],
      hint: "Der Filter-Button ist in dieser Version noch ohne Funktion."
    }
  },
  {
    match: /^\/projects\/new/,
    help: {
      title: "Veranstaltung erstellen",
      lead: "Eine Veranstaltung (Projekt, Ausflug, Thema) hat Titel, Beschreibung sowie Start- und Enddatum.",
      items: ["Nach dem Erstellen kannst du sie in Einträgen verknüpfen."]
    }
  },
  {
    match: /^\/projects\/export/,
    help: {
      title: "Veranstaltungen exportieren",
      lead: "Dieser Export ist in dieser Version noch nicht umgesetzt."
    }
  },
  {
    match: /^\/projects\/[^/]+/,
    help: {
      title: "Veranstaltung",
      lead: "Details einer Veranstaltung. Du kannst sie in Einträgen als Kontext hinterlegen.",
      items: [
        "Titel, Beschreibung und Zeitraum speichern sich beim Ändern.",
        "Über das Papierkorb-Symbol lässt sich die Veranstaltung entfernen."
      ]
    }
  },
  {
    match: /^\/projects/,
    help: {
      title: "Veranstaltungen",
      lead: "Veranstaltungen gruppieren Beobachtungen rund um ein Vorhaben oder einen Zeitraum.",
      items: [
        "Veranstaltung erstellen legt Titel, Text und Zeitraum an.",
        "In der Liste kannst du nach Titel suchen.",
        "Über eine Veranstaltung hängst du sie später an Einträge."
      ],
      hint: "Filter und der Export-Button sind in dieser Version noch nicht umgesetzt."
    }
  },
  {
    match: /^\/competences\/[^/]+/,
    help: {
      title: "Kompetenzkatalog",
      lead: "Unterebene des Katalogs: Gruppen oder einzelne Kompetenzen dieses Fachs bzw. dieser Gruppe.",
      items: [
        "Fächer und Gruppen sind farbig markiert und lassen sich weiter öffnen.",
        "Einzelkompetenzen haben keine Unterseite.",
        "Klassenstufen zeigen, für welche Jahrgänge der Eintrag gedacht ist."
      ]
    }
  },
  {
    match: /^\/competences/,
    help: {
      title: "Kompetenzen",
      lead: "Der Kompetenzkatalog der Organisation (Fach → Gruppe → Kompetenz).",
      items: [
        "Suche filtert die aktuelle Ebene.",
        "Klicke auf ein Fach oder eine Gruppe, um tiefer zu gehen.",
        "Kompetenzen werden in Einträgen und Berichten ausgewählt, nicht hier angelegt."
      ],
      hint: "Ist die Liste leer, wurde noch kein Katalog importiert. In der Oberfläche gibt es keine Schaltfläche zum Anlegen."
    }
  },
  {
    match: /^\/attendances/,
    help: {
      title: "Anwesenheit",
      lead: "Tägliche Anwesenheit der Schüler:innen.",
      items: [
        "Wähle das Datum oben rechts (Kalenderfeld).",
        "Status setzen: anwesend, abwesend, verspätet oder krank.",
        "Bei Verspätung kannst du Minuten hinterlegen.",
        "Bei allem außer „anwesend“ ist ein Kommentar möglich."
      ],
      hint: "Die Pfeile neben dem Datum ändern den Tag in dieser Version noch nicht — bitte das Datumsfeld nutzen."
    }
  },
  {
    match: /^\/reports\/new/,
    help: {
      title: "Bericht erstellen",
      lead: "Lege einen Bericht für genau eine Schülerin oder einen Schüler an.",
      items: [
        "Zeitraum (von/bis), eine Person und eine Berichtsart sind Pflicht.",
        "Danach erscheint der Bericht in der Liste und lässt sich ausfüllen."
      ]
    }
  },
  {
    match: /^\/reports\/[^/]+/,
    help: {
      title: "Bericht bearbeiten",
      lead: "Stelle Inhalt und Status des Berichts ein und erzeuge eine PDF-Vorschau.",
      items: [
        "Status: Entwurf, In Arbeit, In Prüfung, Abgeschlossen.",
        "Schuljahr, Einleitung und Titelseite sind optional.",
        "Kompetenzen auswählen oder alle markieren; optional nur bereits erworbene.",
        "Datumsfilter begrenzt, welche Beobachtungen einfließen.",
        "Speichern aktualisiert die Vorschau. Download holt die PDF."
      ]
    }
  },
  {
    match: /^\/reports/,
    help: {
      title: "Berichte",
      lead: "Lernentwicklungsberichte je Schülerin oder Schüler.",
      items: [
        "Suche und Sortierung nach Name oder Klasse.",
        "Der Status steht in der letzten Spalte.",
        "In der Listenansicht gibt es in dieser Version keinen Button zum Anlegen eines Berichts."
      ]
    }
  },
  {
    match: /^\/tags/,
    help: {
      title: "Tags",
      lead: "Freie Schlagwörter für Einträge, jeweils mit einer Farbe.",
      items: [
        "Tag erstellen öffnet ein Formular für Name und Farbe.",
        "Bestehende Tags lassen sich anklicken und umbenennen oder umfärben.",
        "In Einträgen kannst du Tags zuordnen und danach danach filtern."
      ]
    }
  },
  {
    match: /^\/settings\/users\/new/,
    help: {
      title: "Benutzer anlegen",
      lead: "Lege Lehrkräfte oder Admins an (kein Schülerkonto).",
      items: ["Vorname, Nachname, E-Mail und Rolle (Admin oder Lehrer) sind Pflicht."],
      hint: "Die erwähnte Einladungsmail wird nur verschickt, wenn E-Mail-Versand eingerichtet ist."
    }
  },
  {
    match: /^\/settings\/users\/[^/]+/,
    help: {
      title: "Benutzer bearbeiten",
      lead: "Stammdaten und Rolle eines Kontos (Besitzer, Admin, Lehrer, …).",
      items: ["Änderungen hier betreffen den Zugang zur App, nicht das Schülerprofil in der Pädagogik-Ansicht."]
    }
  },
  {
    match: /^\/settings\/users/,
    help: {
      title: "Benutzer",
      lead: "Alle Konten außer Schüler:innen — also Kollegium und Admins.",
      items: [
        "Benutzer erstellen legt Admin oder Lehrer an.",
        "Suche und Sortierung nach Namen.",
        "Löschen entfernt das Konto."
      ]
    }
  },
  {
    match: /^\/settings\/students\/new/,
    help: {
      title: "Schüler anlegen",
      lead: "Lege eine Schülerin oder einen Schüler in der Organisation an.",
      items: ["Diese Person erscheint danach unter Schüler und kann in Einträgen ausgewählt werden."]
    }
  },
  {
    match: /^\/settings\/students\/[^/]+/,
    help: {
      title: "Schüler bearbeiten",
      lead: "Stammdaten wie Name, Klasse, Geburtstag und weitere Angaben.",
      items: ["Das pädagogische Profil (Kompetenzen) erreichst du über Schüler in der Hauptnavigation."]
    }
  },
  {
    match: /^\/settings\/students/,
    help: {
      title: "Schüler verwalten",
      lead: "Stammdaten aller Schüler:innen — anlegen, suchen, löschen.",
      items: ["Schüler erstellen nimmt eine neue Person in die Organisation auf."]
    }
  },
  {
    match: /^\/settings\/data-export/,
    help: {
      title: "Datenexport",
      lead: "Gesamtexport der Organisationsdaten als ZIP (nur Admin oder Besitzer).",
      items: ["Der Download enthält die gespeicherten Daten der Organisation."]
    }
  },
  {
    match: /^\/settings\/organisation/,
    help: {
      title: "Organisation",
      lead: "Name und Logo der Einrichtung. Nur Admin oder Besitzer können speichern.",
      items: ["Name ändern und speichern.", "Logo als Bilddatei hochladen."]
    }
  },
  {
    match: /^\/settings/,
    help: {
      title: "Einstellungen",
      lead: "Verwaltung der Organisation, der Benutzer und der Schüler-Stammdaten.",
      items: ["Zurück bringt dich zu den Einträgen."]
    }
  }
]

export function pageHelpFor(path: string): PageHelp {
  const normalized = path.replace(/\/+$/, "") || "/"
  const found = catalog.find((entry) => entry.match.test(normalized))
  return found?.help ?? fallback
}

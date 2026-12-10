export default {
  title: "Neuigkeiten",
  since: "Seit Version {{version}}",
  dontShowAgain: "Nicht mehr anzeigen",
  items: {
    itemImages: {
      title: "Bilder von Kategorieelementen und Taxa",
      description:
        "Wenn die Erhebung Bilder für die Kategorieelemente oder die Taxa enthält (in Arena hinzugefügt), werden sie im Formular angezeigt: als Miniaturen oder Kacheln neben den Auswahlmöglichkeiten der Code-Attribute, in den Ergebnissen der Taxonsuche und in der Karte des ausgewählten Taxons.\n\nTippen Sie auf ein Bild, um es zu vergrößern und die anderen Bilder des Elements mit Beschriftung und Bildnachweis anzusehen. Tippen Sie erneut darauf, um es im Vollbildmodus anzuzeigen und zu zoomen. Zum Ausblenden deaktivieren Sie **Elementbilder anzeigen** in den Einstellungen.",
    },
    googleSignIn: {
      title: "Anmelden mit Google",
      description:
        "In **Verbindung zum Server** (tippe auf der Startseite auf **Verbinden**) kannst du dich jetzt mit **Anmelden mit Google**, **Anmelden mit Microsoft** oder der Anmeldung deiner Organisation anmelden, sofern der Arena-Server dies unterstützt: Die Anmeldung wird im Webbrowser abgeschlossen.\n\nNur Benutzer mit einem Arena-Konto können sich so anmelden: Wenn du neu bei Arena bist, tippe zuerst auf **Konto erstellen**.",
    },
    geoTiffMaps: {
      title: "GeoTIFF-Karten",
      description:
        "In **Offline-Karten** kann der Tab **Importierte Karten** (früher **PDF-Karten**) jetzt auch **GeoTIFF**-Dateien importieren, z. B. Orthofotos oder gescannte Kartenblätter: Verwende **Karte importieren** und wähle eine PDF- oder GeoTIFF-Datei.\n\nDie Karte wird in allen Karten der App über der Basiskarte angezeigt, auch ohne Internetverbindung.",
    },
    mapLayers: {
      title: "Karte: Interessengebiete und Kartenebenen",
      description:
        "Die Karte der Datensätze kann jetzt die in der Erhebung in Arena definierten **Interessengebiete** und **Kartenebenen** (KML- oder GeoJSON-Dateien) anzeigen, z. B. Verwaltungsgrenzen, Schutzgebiete oder Flüsse.\n\nTippe auf **Ebenen**, um sie ein- oder auszublenden: Die Ebenen sind nach Typ gruppiert (Stichprobenpunkte, Koordinatenattribute, Positionsspuren, Interessengebiete, Kartenebenen).",
    },
    geoAttribute: {
      title: "Geodaten-Attribut: Polygone zeichnen",
      description:
        "Erhebungen können jetzt **Geodaten**-Attribute enthalten. Tippe im Formular auf **Polygon zeichnen** und tippe auf die Karte, um die Punkte der Grenze hinzuzufügen (oder nutze beim Ablaufen der Grenze **Aktuellen Standort hinzufügen**), und drücke dann **Stopp**.\n\nTippe auf einen Punkt, um ihn auszuwählen und zu verschieben, tippe auf einen Mittelpunkt, um einen neuen Punkt hinzuzufügen, und tippe dann auf **Speichern**. Das Polygon kann auch als GeoJSON heruntergeladen werden.",
    },
    offlineMaps: {
      title: "Offline-Karten",
      description:
        "Öffne **Offline-Karten** im Hauptmenü und lade mit **Gebiet hinzufügen** die Karte deines Interessengebiets herunter, bevor du ins Feld gehst: Sie ist auch ohne Internetverbindung verfügbar.\n\nIm Tab **Importierte Karten** kannst du außerdem georeferenzierte PDF- oder GeoTIFF-Karten importieren: Sie werden über der Basiskarte angezeigt.",
    },
    recordsMap: {
      title: "Datensätze auf der Karte",
      description:
        "Tippe in der Datensatzliste oben auf die Schaltfläche **Karte**, um deine Daten auf der Karte zu sehen: die Stichprobenpunkte (besucht oder nicht), die in Koordinatenattributen erfassten Standorte und die Positionsspuren.\n\nWähle mit **Ebenen** aus, was angezeigt wird, und tippe auf einen Punkt, um seine Details zu sehen und den Datensatz zu **Öffnen**.",
    },
    autoSync: {
      title: "Automatische Datensynchronisierung",
      description:
        "Aktiviere **Automatische Synchronisierung** unten in der Datensatzliste (oder in den **Einstellungen**): Wenn du mit dem Server verbunden bist, werden neue und geänderte Datensätze automatisch im Hintergrund hochgeladen, ohne sie manuell senden zu müssen.\n\nTippe auf das Symbol für den Synchronisierungsstatus daneben, um den Fortschritt zu verfolgen oder **Jetzt synchronisieren** zu wählen.",
    },
    externalGps: {
      title: "Externe GPS-Geräte",
      description:
        "Verwende einen Bluetooth-GPS-Empfänger (z. B. Bad Elf) für genauere Koordinaten: Öffne in **Einstellungen > Standort & GPS** die **GPS-Quelle** und wähle **Neues Gerät koppeln…**.\n\nMit **Automatisch** wird das externe GPS verwendet, wenn es verbunden ist, andernfalls das interne GPS des Geräts.",
    },
  },
};

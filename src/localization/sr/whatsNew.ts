export default {
  title: "Novosti",
  since: "Od verzije {{version}}",
  dontShowAgain: "Ne prikazuj ponovo",
  items: {
    itemImages: {
      title: "Slike stavki kategorija i taksona",
      description:
        "Kada istraživanje ima slike za stavke kategorija ili za taksone (dodate u aplikaciji Arena), one se prikazuju u obrascu: kao sličice ili pločice pored izbora atributa koda, u rezultatima pretrage taksona i na kartici izabranog taksona.\n\nDodirnite sliku da biste je uvećali i pregledali ostale slike stavke, sa opisom i autorom. Dodirnite je ponovo da biste je videli preko celog ekrana i zumirali. Da biste ih sakrili, isključite **Prikaži slike stavki** u podešavanjima.",
    },
    googleSignIn: {
      title: "Prijava putem Google naloga",
      description:
        "U **Veza sa serverom** (pritisnite **Poveži se** na početnoj stranici) sada možete da se prijavite pomoću **Prijavi se putem Google**, **Prijavi se putem Microsoft** ili prijave vaše organizacije, ako Arena server to podržava: prijava se završava u veb pregledaču.\n\nNa ovaj način mogu da se prijave samo korisnici sa Arena nalogom: ako ste novi u aplikaciji Arena, prvo pritisnite **Napravite nalog**.",
    },
    geoTiffMaps: {
      title: "GeoTIFF mape",
      description:
        "U odjeljku **Mape van mreže**, kartica **Uvezene mape** (ranije **PDF mape**) sada može da uveze i **GeoTIFF** fajlove, npr. ortofoto snimke ili skenirane listove karata: koristite **Uvezi mapu** i izaberite PDF ili GeoTIFF fajl.\n\nMapa se prikazuje preko osnovne mape na svim mapama u aplikaciji, čak i bez internet veze.",
    },
    mapLayers: {
      title: "Mapa: oblasti od interesa i slojevi mape",
      description:
        "Mapa zapisa sada može da prikaže **oblasti od interesa** i **slojeve mape** (KML ili GeoJSON datoteke) definisane u anketi u Areni, npr. administrativne granice, zaštićena područja ili reke.\n\nDodirnite **Slojevi** da ih prikažete ili sakrijete: slojevi su grupisani po tipu (tačke uzorka, atributi koordinata, tragovi položaja, oblasti od interesa, slojevi mape).",
    },
    geoAttribute: {
      title: "Geoprostorni atribut: crtanje poligona",
      description:
        "Istraživanja sada mogu sadržati **geoprostorne** atribute. U obrascu dodirnite **Nacrtaj poligon** i dodirujte mapu da biste dodali tačke granice (ili, dok hodate duž nje, koristite **Dodaj trenutnu lokaciju**), a zatim pritisnite **Zaustavi**.\n\nDodirnite tačku da biste je izabrali i prevukli, dodirnite središnju tačku da biste dodali novu tačku, a zatim **Sačuvaj**. Poligon se može preuzeti i kao GeoJSON.",
    },
    offlineMaps: {
      title: "Mape van mreže",
      description:
        "Otvorite **Mape van mreže** iz glavnog menija i pomoću **Dodaj oblast** preuzmite mapu oblasti od interesa prije odlaska na teren: biće dostupna i bez internet veze.\n\nNa kartici **Uvezene mape** možete uvesti i georeferencirane PDF ili GeoTIFF mape: prikazuju se preko osnovne mape.",
    },
    recordsMap: {
      title: "Zapisi na mapi",
      description:
        "U listi zapisa dodirnite dugme **mapa** na vrhu da biste vidjeli svoje podatke na mapi: tačke uzorka (posjećene ili ne), lokacije zabilježene u atributima koordinata i putanje kretanja.\n\nKoristite **Slojevi** da izaberete šta se prikazuje i dodirnite tačku da vidite njene detalje i **Otvori** zapis.",
    },
    autoSync: {
      title: "Automatska sinhronizacija podataka",
      description:
        "Uključite **Automatska sinhronizacija** na dnu liste zapisa (ili u **Podešavanja**): kada ste povezani sa serverom, novi i izmijenjeni zapisi automatski se otpremaju u pozadini, bez ručnog slanja.\n\nDodirnite ikonu statusa sinhronizacije pored toga da pratite napredak ili da izaberete **Sinhronizuj sada**.",
    },
    externalGps: {
      title: "Eksterni GPS uređaji",
      description:
        "Koristite Bluetooth GPS prijemnik (npr. Bad Elf) za tačnije koordinate: u **Podešavanja > Lokacija i GPS** otvorite **Izvor GPS-a** i izaberite **Upari novi uređaj…**.\n\nUz opciju **Automatski**, eksterni GPS se koristi kad god je povezan, a u suprotnom interni GPS uređaja.",
    },
  },
};

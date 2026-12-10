export default {
  title: "Uutta",
  since: "Versiosta {{version}} alkaen",
  dontShowAgain: "Älä näytä näitä uudelleen",
  items: {
    itemImages: {
      title: "Luokkien kohteiden ja taksonien kuvat",
      description:
        "Kun kyselyssä on kuvia luokkien kohteille tai taksoneille (lisätty Arenassa), ne näytetään lomakkeella: pikkukuvina tai ruutuina koodiattribuuttien vaihtoehtojen vieressä, taksonihaun tuloksissa ja valitun taksonin kortissa.\n\nNapauta kuvaa suurentaaksesi sen ja selataksesi kohteen muita kuvia kuvateksteineen ja tekijätietoineen. Napauta sitä uudelleen nähdäksesi sen koko näytöllä ja zoomataksesi. Piilota ne poistamalla käytöstä **Näytä kohteiden kuvat** asetuksista.",
    },
    googleSignIn: {
      title: "Kirjaudu Googlella",
      description:
        "**Yhteys palvelimeen** -näkymässä (paina aloitussivulla **Yhdistä**) voit nyt kirjautua valinnoilla **Kirjaudu palvelulla Google**, **Kirjaudu palvelulla Microsoft** tai organisaatiosi kirjautumisella, jos Arena-palvelin tukee sitä: kirjautuminen viimeistellään verkkoselaimessa.\n\nVain käyttäjät, joilla on Arena-tili, voivat kirjautua näin: jos olet uusi Arena-käyttäjä, paina ensin **Luo tili**.",
    },
    geoTiffMaps: {
      title: "GeoTIFF-kartat",
      description:
        "**Offline-kartat**-näkymän **Tuodut kartat**-välilehdelle (aiemmin **PDF-kartat**) voi nyt tuoda myös **GeoTIFF**-tiedostoja, esim. ortokuvia tai skannattuja karttalehtiä: valitse **Tuo kartta** ja valitse PDF- tai GeoTIFF-tiedosto.\n\nKartta näytetään pohjakartan päällä kaikissa sovelluksen kartoissa, myös ilman internetyhteyttä.",
    },
    mapLayers: {
      title: "Kartta: kiinnostusalueet ja karttatasot",
      description:
        "Tietueiden kartta voi nyt näyttää Arenassa kyselyyn määritetyt **kiinnostusalueet** ja **karttatasot** (KML- tai GeoJSON-tiedostot), esim. hallinnolliset rajat, suojelualueet tai joet.\n\nNapauta **Tasot** näyttääksesi tai piilottaaksesi ne: tasot on ryhmitelty tyypin mukaan (otantapisteet, koordinaattiattribuutit, sijaintijäljet, kiinnostusalueet, karttatasot).",
    },
    geoAttribute: {
      title: "Paikkatietoattribuutti: piirrä monikulmioita",
      description:
        "Kyselyt voivat nyt sisältää **paikkatieto**attribuutteja. Napauta lomakkeessa **Piirrä monikulmio** ja lisää rajan pisteet napauttamalla karttaa (tai käytä rajaa kävellessäsi **Lisää nykyinen sijainti** -toimintoa), ja paina sitten **Pysäytä**.\n\nNapauta pistettä valitaksesi sen ja vedä sitä, napauta keskipistettä lisätäksesi uuden pisteen ja valitse sitten **Tallenna**. Monikulmion voi myös ladata GeoJSON-muodossa.",
    },
    offlineMaps: {
      title: "Offline-kartat",
      description:
        "Avaa **Offline-kartat** päävalikosta ja lataa kiinnostavan alueen kartta **Lisää alue** -toiminnolla ennen maastoon lähtöä: se on käytettävissä myös ilman internetyhteyttä.\n\n**Tuodut kartat**-välilehdellä voit myös tuoda georeferoituja PDF- tai GeoTIFF-karttoja: ne näytetään pohjakartan päällä.",
    },
    recordsMap: {
      title: "Tietueet kartalla",
      description:
        "Napauta tietueluettelon yläosassa olevaa **kartta**-painiketta nähdäksesi tietosi kartalla: otantapisteet (käydyt tai käymättömät), koordinaattiattribuutteihin tallennetut sijainnit ja sijaintijäljet.\n\nValitse **Tasot**-painikkeella, mitä näytetään, ja napauta pistettä nähdäksesi sen tiedot ja **Avaa** tietue.",
    },
    autoSync: {
      title: "Automaattinen tietojen synkronointi",
      description:
        "Ota **Automaattinen synkronointi** käyttöön tietueluettelon alaosassa (tai **Asetuksissa**): kun olet yhteydessä palvelimeen, uudet ja muokatut tietueet ladataan automaattisesti taustalla ilman manuaalista lähettämistä.\n\nNapauta vieressä olevaa synkronoinnin tilakuvaketta seurataksesi edistymistä tai valitaksesi **Synkronoi nyt**.",
    },
    externalGps: {
      title: "Ulkoiset GPS-laitteet",
      description:
        "Käytä Bluetooth-GPS-vastaanotinta (esim. Bad Elf) tarkempien koordinaattien saamiseksi: avaa **Asetukset > Sijainti ja GPS** -kohdassa **GPS-lähde** ja valitse **Pariuta uusi laite…**.\n\n**Automaattinen**-valinnalla käytetään ulkoista GPS:ää aina, kun se on yhdistetty, muuten laitteen sisäistä GPS:ää.",
    },
  },
};

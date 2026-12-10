export default {
  title: "Nyheter",
  since: "Sedan version {{version}}",
  dontShowAgain: "Visa inte dessa igen",
  items: {
    itemImages: {
      title: "Bilder för kategoriposter och taxa",
      description:
        "När undersökningen har bilder för kategoriposterna eller taxa (tillagda i Arena) visas de i formuläret: som miniatyrer eller rutor bredvid valen för kodattribut, i resultaten av taxonsökningen och i kortet för det valda taxonet.\n\nTryck på en bild för att förstora den och bläddra bland postens övriga bilder, med bildtext och upphov. Tryck på den igen för att visa den i helskärm och zooma. Stäng av **Visa bilder för poster** i inställningarna för att dölja dem.",
    },
    googleSignIn: {
      title: "Logga in med Google",
      description:
        "I **Anslutning till servern** (tryck på **Anslut** på startsidan) kan du nu logga in med **Logga in med Google**, **Logga in med Microsoft** eller din organisations inloggning, om Arena-servern stöder det: inloggningen slutförs i webbläsaren.\n\nEndast användare med ett Arena-konto kan logga in på detta sätt: om du är ny på Arena, tryck först på **Skapa ett konto**.",
    },
    geoTiffMaps: {
      title: "GeoTIFF-kartor",
      description:
        "I **Offlinekartor** kan fliken **Importerade kartor** (tidigare **PDF-kartor**) nu även importera **GeoTIFF**-filer, t.ex. ortofoton eller skannade kartblad: använd **Importera karta** och välj en PDF- eller GeoTIFF-fil.\n\nKartan visas ovanpå baskartan i alla appens kartor, även utan internetanslutning.",
    },
    mapLayers: {
      title: "Karta: intresseområden och kartlager",
      description:
        "Kartan över posterna kan nu visa de **intresseområden** och **kartlager** (KML- eller GeoJSON-filer) som definierats i undersökningen i Arena, t.ex. administrativa gränser, skyddade områden eller floder.\n\nTryck på **Lager** för att visa eller dölja dem: lagren är grupperade efter typ (provpunkter, koordinatattribut, positionsspår, intresseområden, kartlager).",
    },
    geoAttribute: {
      title: "Geospatialt attribut: rita polygoner",
      description:
        "Undersökningar kan nu innehålla **geospatiala** attribut. Tryck på **Rita polygon** i formuläret och tryck på kartan för att lägga till gränsens punkter (eller använd **Lägg till aktuell plats** medan du går längs gränsen), och tryck sedan på **Stopp**.\n\nTryck på en punkt för att markera och dra den, tryck på en mittpunkt för att lägga till en ny punkt och välj sedan **Spara**. Polygonen kan även laddas ner som GeoJSON.",
    },
    offlineMaps: {
      title: "Offlinekartor",
      description:
        "Öppna **Offlinekartor** från huvudmenyn och använd **Lägg till område** för att ladda ner kartan över ditt intresseområde innan du går ut i fält: den är tillgänglig även utan internetanslutning.\n\nPå fliken **Importerade kartor** kan du också importera georefererade PDF- eller GeoTIFF-kartor: de visas ovanpå baskartan.",
    },
    recordsMap: {
      title: "Poster på kartan",
      description:
        "Tryck på knappen **karta** högst upp i listan över poster för att se dina data på kartan: provpunkterna (besökta eller inte), platserna som registrerats i koordinatattribut och positionsspåren.\n\nAnvänd **Lager** för att välja vad som visas, och tryck på en punkt för att se detaljerna och **Öppna** posten.",
    },
    autoSync: {
      title: "Automatisk datasynkronisering",
      description:
        "Aktivera **Automatisk synkronisering** längst ner i listan över poster (eller i **Inställningar**): när du är ansluten till servern laddas nya och ändrade poster upp automatiskt i bakgrunden, utan att du behöver skicka dem manuellt.\n\nTryck på ikonen för synkroniseringsstatus bredvid för att följa förloppet eller för att **Synkronisera nu**.",
    },
    externalGps: {
      title: "Externa GPS-enheter",
      description:
        "Använd en Bluetooth-GPS-mottagare (t.ex. Bad Elf) för noggrannare koordinater: i **Inställningar > Plats & GPS**, öppna **GPS-källa** och välj **Parkoppla en ny enhet…**.\n\nMed **Auto** används den externa GPS:en när den är ansluten, annars enhetens interna GPS.",
    },
  },
};

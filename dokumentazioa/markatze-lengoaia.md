---
layout: page
title: markatze-lengoaia
---
# Markatze lengoaia dokumentazioa

## Sarrera

Lan honetan Erronkaflik + video webgunea aurkezten da. Webgunean filmak eta serieak ikusteko aukera dago, eta erabiltzaileak harpidetza edo film | serie bat alokatzeko aukera du.

Webgunea HTML, CSS eta JavaScript erabiliz egin da. HTML erabiliz orrialdearen edukia eta egitura sortu dira; CSS erabiliz, itxura eta antolaketa landu dira; eta JavaScript erabiliz, erabiltzailearekin elkarreragiten duten funtzio batzuk gehitu dira.

## Webgunearen orrialde nagusiak

Webguneak hainbat atal ditu: hasierako orrialdea, filmak, serieak eta gai sozialei buruzko filmak | serieak. Orrialde guztietan goiko goiburua nabigazio-menua eta footer-a erabiltzen dira, webgunean erraz mugitzeko.

###  Hasierako orrialdea

Hasierako orrialdean harpidetza-planak eta alokairuaren atala agertzen dira. Plan desberdinen informazioa ikus dezake eta film | serie apaigarri batzuk agertzen dira.

![Hasierako orrialdea](index_pagina.png)

### 2.2. Filmen orrialdea

Atal honetan akziozko filmak agertzen dira, irudien bidez aurkeztuta. Irudi bakoitzak film baten kartela erakusten du.

![Filmen orrialdea](peikulak_pagina.png)

### 2.3. Telesailen orrialdea

Orrialde honetan akziozko telesailen kartelak erakusten dira. Horri esker, erabiltzaileak telesailen edukia modu bisualean ikus dezake.

![Telesailen orrialdea](serieen_pagina.png)

### 2.4. Gai sozialei buruzko filmen orrialdea

Atal honetan gai sozialei buruzko filmak aurkezten dira. Irudiez gain, filmen inguruko informazioa biltzen duen taula bat ere badago.

![Gai sozialei buruzko filmen orrialdea](gai_soziale_pagina.png)

## 3. HTML elementuak

HTML dokumentuaren egitura sortzeko erabili da. Orrialdeetan hainbat etiketa erabili dira, edukia antolatzeko eta nabigazioa errazteko.

### 3.1. Izenburua

`<h1>` eta `<h2>` etiketak erabili dira izenburuak jartzeko. `<h1>` etiketa izenburu nagusietarako erabili da, eta `<h2>` azpiatal edo atal txikiagoetarako.

![H1 adibidea](h1.png)

![H2 adibidea](h2.png)

### 3.2. Nabigazio-menua

Goiko menuan webguneko orrialde desberdinetara joateko estekak daude. Menua `<header>`, `<nav>` edo zerrenda-elementuen bidez antolatu da, eta estekek `href` atributua erabiltzen dute.

![Menuaren HTML kodea](menua.png)

### 3.3. Barneko estekak

Barneko estekek webgune bereko beste HTML orrialde batera eramaten dute. Adibidez, menuan `index.html`, `peikulak.html` edo `serieak.html` bezalako fitxategietara joateko estekak daude.

![Barneko esteken adibidea](barneko_linkak.png)

### 3.4. Kanpoko estekak

Kanpoko estekek beste webgune batzuetara eramaten dute erabiltzailea. Adibidez, film bati buruzko informazio gehiago ikusteko kanpoko orrialde batera joan daiteke.

![Kanpoko esteken adibidea](kanpoko_linkak.png)

### 3.5. Irudiak

`<img>` etiketa erabili da filmen eta telesailen kartelak erakusteko. `src` atributuak irudiaren kokapena adierazten du, eta `alt` atributuak irudiaren ordezko testua ematen du.

![HTMLko irudien kodea](irudiak_html.png)

### 3.6. Taulak

Taulak erabiliz, filmen informazioa lerro eta zutabeetan antolatu da. Horrela, datuak modu ordenatuan eta erraz irakurtzeko moduan erakusten dira.

![Taularen HTML kodea](tabla.png)

## 4. CSS diseinua

CSS erabili da webgunearen itxura aldatzeko: koloreak, letra-tipoak, atzeko irudiak, ertzak eta elementuen kokapena.

### 4.1. Letra-tipoa eta atzeko planoa

Orrialdearen letra-tipoa Arial da. Atzeko planoan kolore argia eta alboetan gortinen irudiak erabili dira. Horrek webguneari itxura berezia ematen dio.

![Letra eta atzeko planoaren CSS kodea](letra_eta_fondoa.png)

### 4.2. Ertzak

`border` propietatea erabiliz, elementuen inguruan ertzak gehitu dira. `border-radius` propietateak ertzak biribiltzeko balio du.

![Border CSS kodea](border.png)

### 4.3. Botoien itxura

Harpidetza-planak kolore horiko kutxetan erakusten dira. Kutxek diseinu antzekoa dute eta informazioa argiago ikusteko balio dute.

![Harpidetza-planen itxura](botoi_itxura.png)

### 4.4. Flexbox

`display: flex` erabiliz, elementuak lerrokatu eta edukiontzi baten barruan antolatu daitezke. Propietate horri esker, webguneko elementuen kokapena eta banaketa kontrolatu da.

![Flexbox erabileraren CSS kodea](flex.png)

### 4.5. Footer-a

Orrialdearen beheko aldean footer-a dago. Bertan harremanetarako informazioa eta beste esteka batzuk agertzen dira.

![Footer-aren HTML kodea](footer.png)

## 5. JavaScript funtzioak

JavaScript erabili da erabiltzaileak harpidetza edo alokairua aukeratzen duenean elkarrizketa-koadroak agertzeko. `prompt()` funtzioak erabiltzaileari datu bat sartzeko eskatzen dio, eta `alert()` funtzioak mezu bat erakusten du.

### 5.1. Harpidetza

Harpidetza egiteko scriptak erabiltzaileari nahi duen harpidetza mota eta beharrezko datuak eskatzen dizkio. Sartutako datuen arabera, egiaztapenak egiten dira eta dagokion mezua erakusten da.

![Harpidetza JavaScript kodea](harpidatzeko_script.png)

Harpidetza-prozesuan agertzen den alertaren adibidea:

![Harpidetza alertaren adibidea](harpidatzeko_alert.png)

### 5.2. Alokairua

Alokairuaren scriptak erabiltzaileari zer film edo telesail alokatu nahi duen galdetzen dio. Ondoren, aukeratutako datuak egiaztatu eta emaitzaren araberako mezua erakusten du.

![Alokairuaren JavaScript kodea](alokatzeko_script.png)

Alokairua egiteko prozesuan agertzen den alertaren adibidea:

![Alokairu alertaren adibidea](alokatzeko_alert.png)

## 6. Ondorioa

Lan honen bidez HTML, CSS eta JavaScript erabiliz web-orri bat sortu da. HTMLrekin edukia eta egitura antolatu dira; CSSrekin diseinua eta elementuen kokapena landu dira; eta JavaScriptekin erabiltzaileak harpidetza eta alokairua egiteko elkarreragina gehitu da.

Horrela, hainbat orrialde dituen webgune bat osatu da, menu baten bidez nabigatzeko eta film zein telesailen informazioa ikusteko.
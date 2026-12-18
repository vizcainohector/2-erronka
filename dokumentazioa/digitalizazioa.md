---
layout: page
title: digitalizazioa
---


## 1. Sarrera

Gure enpresa gai sozialei buruzko pelikulak eta telesailak eskaintzen dituen streaming plataforma txikia da (hezkidetza, bullying-a, sexu-indarkeria, LGTBIQ+, giza eskubideak...). Dokumentu honetan enpresa hobetzeko digitalizazio-plana azaltzen dugu: non gauden, zer falta zaigun, zer lortu nahi dugun eta zer ideia garatuko ditugun.

Plana erronkan eraikitako azpiegituran oinarritzen da: lau sare, Windows Server domeinua, MariaDB/MySQL datu-basea eta HTML, CSS eta JavaScript bidezko web estatikoa.

## 2. Hasierako diagnostikoa

Gaur egun martxan dugu:

- **Sareak:** inprimagailuen, bezeroen, IT-ren eta zerbitzarien sareak, hiru routerrekin lotuta. Horietako bat MikroTik bat da, NAT egiten duena.
- **Sistemak:** domeinua, erabiltzaileak eta taldeak, karpeta partekatuak, GPOak, babeskopiak, monitorizazioa, WSUS eta WDS. Zerbitzaria birtualizatuta dago, RAID 5 sistemarekin.
- **Datu-basea:** MariaDB/MySQL datu-basea, osotasun-arauekin eta transakzioekin, urrunetik kontsultatzeko moduan.
- **Web-a:** 4 orriko web estatikoa, menuarekin, taulekin eta bi kalkulagailu interaktiborekin (harpidetzak eta alokairuak).

### Puntu indartsuak

- Azpiegitura antolatua: sareak bereizita daude eta domeinuak erabiltzaileak eta baliabideak zentralizatzen ditu.
- Datuen babesa: RAID 5, babeskopiak eta WSUS bidezko eguneratze zentralizatuak.
- Hedapen erraza: WDS bidez sistema eragileak sarean instalatzen dira.
- Monitorizazioa eta alertak baliabideen erabilera kontrolatzeko.
- Datu-base ordenatua, osotasun-arauekin.
- Enpresaren irudi argia: balio sozialak dituzten edukiak.

### Puntu ahulak

- Web-a estatikoa da: ez dago erabiltzaile-konturik, bilaketarik edo datu-baseko edukirik.
- Kalkulagailuek prompt() eta alert() erabiltzen dituzte, eta horrek erabiltzaile-esperientzia oso xumea eskaintzen du.
- Zerbitzari bakarra dago eta babeskopiak leku berean daude: kanpoko kopia falta da.
- Ez dago bigarren domeinu-kontrolatzailerik, beraz, zerbitzaria erortzen bada domeinua geldituta geratzen da.
- Ez dago erabiltzaileen jokabidearen analisirik.
- Ezagutza pertsonetan banatuta dago, eta pertsona bakoitzak bere arloa soilik ezagutzen du: menpekotasuna sortzen da.
- Ez dago ziberseguritasun-prestakuntzarik.

## 3. Behar eta gabezien identifikazioa

1. **Plataforma erabilgarriagoa:** erabiltzaileek saioa hasi, edukiak bilatu eta ikusitakoa gorde ahal izatea.
2. **Datuen babes handiagoa:** kanpoko babeskopia-kopia eta zerbitzu-jarraitutasuna.
3. **Segurtasun sendoagoa:** autentifikazio indartua eta sareen bereizketa.
4. **Datuen aprobetxamendua:** ikustaldien analisia erabakiak hartzeko.
5. **Ezagutza partekatua:** pertsona batek ez izatea ezinbestekoa arlo bakoitzean.

## 4. Helburuak

**Helburu orokorra:** enpresa plataforma digital segurua, erabilgarria eta datuetan oinarritua bihurtzea.

**Helburu zehatzak:**

- Web-a dinamiko bihurtzea, edukiak datu-basetik erakutsiz.
- Informazioaren galera-arriskua ia zerora jaistea.
- Sarbide guztiak autentifikazio indartuarekin babestea.
- Erabiltzaileen jokabidea hilero neurtzea.
- Langile guztiek oinarrizko ziberseguritasun-prestakuntza izatea.

## 5. Ekintza-lerroak eta jarduerak

Enpresa hobetzeko lau ekintza proposatzen ditugu.

### 1. ekintza: web dinamikoa eta edukien katalogoa

Web estatikoa web dinamiko bihurtzea, datu-basearekin lotuta.

- Erabiltzaile-kontuak: erregistroa eta saio-hasiera.
- Katalogoa datu-basetik ateratzea, gaikako iragazkiekin (bullying-a, LGTBIQ+, giza eskubideak...).
- Bilatzailea, izenburuaren edo gaiaren arabera.
- "Nire zerrenda" atala, ikusi nahi diren edukiak gordetzeko.
- Kalkulagailuak web-orrian bertan integratzea, prompt() eta alert() ordez.

### 2. ekintza: babeskopiak kanpoan eta jarraitutasuna

- Babeskopiak hiru kopiatan gorde (3-2-1 araua): zerbitzarian, kanpo-disko batean eta hodeian.
- Bigarren domeinu-kontrolatzaile bat ezarri, zerbitzaria erortzen bada ere domeinuak martxan jarraitzeko.
- Hondamendien aurkako berreskuratze-prozedura idatzi eta probatu.

### 3. ekintza: segurtasuna indartzea

- Autentifikazio bikoitza (MFA) ezarri sarbide garrantzitsuenetan.
- VLANak erabili sareak hobeto bereizteko.
- Firewall arauak eta pasahitz-politikak zorroztu GPOen bidez.
- Sarbide-erregistroak (logak) aldizka berrikusi.

### 4. ekintza: datuen analisia eta prestakuntza digitala

- Ikustaldiak aztertu: eduki ikusiena, ordutegi aktiboena eta harpidetza-plan gogokoena.
- Datu horiekin hileroko txostenak sortu, eduki berriei buruzko erabakiak hartzeko.
- Langileentzako ziberseguritasun-tailerrak antolatu.
- Arlo bakoitzaren ezagutza dokumentatu eta taldean partekatu.

## 6. Inplementazio-plana

Planak 6 hilabete iraungo du, 2027ko urtarriletik ekainera.

- **Urtarrila:** arriskuen berrikuspena eta ezagutza partekatzeko taldeko saioak.
- **Otsaila-martxoa:** 1. ekintza (web dinamikoa) eta 2. ekintza (kanpoko babeskopiak eta bigarren domeinu-kontrolatzailea).
- **Apirila-maiatza:** 3. ekintza (MFA, VLANak eta GPO berriak).
- **Maiatza-ekaina:** 4. ekintza (analisia eta prestakuntza).
- **Ekaina:** azken proba orokorrak eta emaitzen berrikuspena.

Zeregin bakoitzean bi pertsona arituko dira gutxienez, arduraduna eta ordezkoa, ezagutza pertsona batean ez gelditzeko. Baliabideak: gure ekipoak, birtualizazio-softwarea eta hodeiko biltegiratze-zerbitzu baten kuota txikia.

## 7. Ebaluazioa

Ekintza bakoitza neurri ezberdin batekin ebaluatzen dugu:

1. **Web dinamikoa:** erregistratutako erabiltzaile kopurua eta bilaketa arrakastatsuen portzentajea. Helburua: lehen hilabetean gutxienez 30 erabiltzaile.
2. **Babeskopiak eta jarraitutasuna:** berreskuratze-probaren emaitza. Helburua: hiruhilabetean behin proba egitea eta datuen % 100 berreskuratzea.
3. **Segurtasuna:** MFA duten kontuen portzentajea eta segurtasun-intzidente kopurua. Helburua: kontuen % 100 babestuta eta intzidenterik ez.
4. **Analisia eta prestakuntza:** prestakuntza-proba baten emaitza eta sortutako txosten kopurua. Helburua: langileen % 90ek proba gainditzea eta hilean txosten bat sortzea.

## 8. Jarraipena

Ebaluazio bakoitzari jarraipen-ekintza bat lotzen diogu:

1. **Web-aren jarraipena:** hilero erabiltzaileen iritziak jaso (galdetegi laburra) eta akatsak zuzendu.
2. **Babeskopien jarraipena:** egunero babeskopien emaitzaren alerta automatikoa berrikusi, eta hiruhilabetean behin berreskuratze-proba errepikatu.
3. **Segurtasunaren jarraipena:** hilero sarbide-erregistroak berrikusi eta sarbide susmagarriak aztertu.
4. **Analisiaren eta prestakuntzaren jarraipena:** hilero txostenak taldean aztertu eta urtean behin prestakuntza berritu.

## 9. Ondorioak

Gure enpresak oinarri sendoa du (sareak, domeinua, babeskopiak eta monitorizazioa), baina hobetzeko tarte handia dago. Web-ak eta datuen erabilerak hurrengo pausoa behar dute, eta kanpoko babeskopiak, jarraitutasuna eta ezagutzaren banaketa lehentasunezko arazoak dira.

Digitalizazioa ez da gailuak erostea bakarrik: prozesuak, segurtasuna, datuak eta pertsonak batera hobetzea da.

## 10. Etorkizuneko proiekzioa

Plana amaitu ondoren, ideia hauek garatu nahi ditugu:

- Aplikazio mugikor bat sortu, edukiak telefonotik ikusteko.
- Gomendio-sistema bat ezarri, erabiltzaileen ikustaldietan oinarrituta.
- Zerbitzariak pixkanaka hodeira migratu, kostuak eta mantentze-lanak murrizteko.
- Edukiak hizkuntza gehiagotan eskaini (euskara, gaztelania, ingelesa) eta azpitituluak gehitu.
- Ikastetxeekin eta erakunde sozialekin lankidetza digitala garatu, edukiak hezkuntzan erabiltzeko.
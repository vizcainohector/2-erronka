---
layout: page
title: sistemak
---

# Sistema Eragileak — 5TALDE.lan

## 1. RAID 5 eta Babeskopiak (IE3)

### RAID 5
Zerbitzaria (`DC1.5TALDE.lan`) VirtualBox-en muntatu dugu eta bi sare-txartel jarri dizkiogu:
- 1. txartela (Zubia): `192.168.70.78` (gelako sarea eta Internet).
- 2. txartela (`5T` barne-sarea): `192.168.67.104` (bezeroentzat).

Diskoen kudeatzailetik **RAID 5** bat sortu dugu (`TALDE5_RAID5 (E:)`) datuak babesteko. Gero disko bat deskonektatu dugu hutsegite bat simulatzeko, degradatu egoeran datuak hor zeudela ikusi dugu, eta berriro konpondu dugu.

![RAID 5 - 1](sistema-argazkiak/RAID%205%20KAP%201.png)
![RAID 5 - 2](sistema-argazkiak/RAID%205%20KAP%202%20.png)
![RAID 5 - 3](sistema-argazkiak/RAID%205%20KAP%203.png)
![RAID 5 - 4](sistema-argazkiak/RAID%205%20KAP%204.png)
![RAID 5 - 5](sistema-argazkiak/RAID%205%20KAP%205.png)

### Babeskopiak (Backup)
**Windows Server Backup** instalatu dugu eta egunero automatikoki egiteko programatu dugu, beste disko batean (`F:`) gordez.

![Babeskopia programatuta](sistema-argazkiak/BACKUP%20PROGRAMAZIOA.png)

Proba egiteko, `TEKNIKOAK` karpetatik karpeta bat ezabatu dugu eta gero **Recover** aukerarekin berreskuratu dugu lehen zegoen leku berean.

![Karpeta ezabatuta](sistema-argazkiak/BACKUP%20CARPETA%20BORRADA%20DE%20TEKNIKOAK.png)
![Karpeta berreskuratzen](sistema-argazkiak/BACKUP%20RECUPERANDO%20CARPETA.png)
![Karpeta berreskuratuta](sistema-argazkiak/BACKUP%20CARPETA%20RECUPERADA.png)

---

## 2. Domeinua, Antolakuntza Unitateak eta Urrutiko Kudeaketa (IE4)

### Domeinua eta bezeroa
AD DS eta DNS rolak instalatu ditugu **`5TALDE.lan`** domeinua sortzeko. Ondoren, bezeroa (`DESKTOP-5CQB321`) `5T` sarean jarri dugu (`192.168.67.110`, DNS `192.168.67.104`) eta domeinura sartu dugu.

![Domeinuaren izena](sistema-argazkiak/DOMEINU%20IZENA.png)
![Bezeroa domeinuan](sistema-argazkiak/UO%20BEZERO%20EN%20EL%20DOMINIO%20KAP%202.png)

### Antolakuntza Unitateak (UA), taldeak eta erabiltzaileak
`5TALDE` UA barruan departamentuak sortu ditugu (`ADMINISTRAZIOA`, `TEKNIKARIAK`, `MARKETING`, `TALDEAK`, `EKIPOAK`), eta langile bakoitza bere taldean eta UAn sartu dugu.

![UA egitura](sistema-argazkiak/UO%20KAP%201.png)
![Taldeak](sistema-argazkiak/UO%20TALDEAK%20BARRUAN%20DE%20TALDEAK%20KAP%203.png)
![Administrazioa erabiltzaileak](sistema-argazkiak/UO%20KAP%204%20USERS%20ADMINISTAZIOAN.png)
![Teknikariak erabiltzaileak](sistema-argazkiak/UO%20KAP%205%20USERS%20EN%20TEKNIKARIAK.png)
![Marketing erabiltzaileak](sistema-argazkiak/UO%20KAP%206%20USERS%20EN%20MARKETING.png)
![Langileak taldeetan](sistema-argazkiak/UO%20KAP%207%20LANGILE%20BARRUAN%203%20TALDEAK.png)

### Urrutiko kudeaketa
Zerbitzaria beste ekipo batetik urrutitik kudeatzeko konexioa prestatu eta probatu dugu.

![Urrutiko kudeaketa 1](sistema-argazkiak/CONTROL%20REMOTO%20KAP%201.png)
![Urrutiko kudeaketa 2](sistema-argazkiak/CONTROL%20REMOTO%20KAP%202.png)
![Urrutiko kudeaketa 3](sistema-argazkiak/CONTROL%20REMOTO%20KAP%203.png)

---

## 3. Karpeta partekatuak, baimenak eta GPO direktibak (IE5)

### Karpetak eta baimenak
Departamentu bakoitzarentzat karpeta bat partekatu dugu zerbitzarian, partekatze- eta NTFS baimenak taldeka jarriz. Baimena duen erabiltzailearekin sartu gara eta baimenik ez duenarekin errorea ematen duela egiaztatu dugu.

![Sortutako karpetak](sistema-argazkiak/CARPETAS%20Y%20PERMISOS%20CARPETAS%20CREADAS.png)
![Baimenen adibidea](sistema-argazkiak/CARPETAS%20Y%20PERMISOS%20PERMISOS%20EJEMPLO.png)
![Baimendutako sarbidea](sistema-argazkiak/CARPETAS%20Y%20PERMISOS%20ENTRANDO%20CARPETA%20PERMITIDO.png)
![Sarbide ukatua](sistema-argazkiak/CARPETAS%20Y%20PERMISOS%20KAP%20DEL%20ERROR%20POR%20PERMISOS.png)

### GPO direktibak eta lasterbideak
GPOak sortu ditugu saio-hasierako mezua jartzeko, segurtasun-murrizketak aplikatzeko eta partekatutako karpetak erabiltzaileen mahaigainean automatikoki agertzeko.

![Saio hasiera GPO](sistema-argazkiak/GPO%20DIREKTIBAK%20INICIO%20SESION.png)
![Karpeta mahaigainean Admin](sistema-argazkiak/GPO%20DIREKTIBAK%20COMPROBACION%20DE%20CARPETA%20EN%20ESCRITORIO%20ADMIN.png)
![Egiaztapena Teknikaria](sistema-argazkiak/GPO%20DIREKTIBAK%20COMRPOBACION%20TYEKNIKARIA.png)

---

## 4. Monitorizazioa eta alertak (IE6)

**Performance Monitor (`perfmon`)** erabiliz CPU, RAM, diskoa eta sarea monitorizatu ditugu eta muga-alertak jarri ditugu. Gero CPU-a muga horretatik gora igo dugu eta **Event Viewer**-en alerta saltatu dela ikusi dugu (`Event ID 2031`).

![Kontadoreak eta mugak](sistema-argazkiak/MONOTORIZACION%20LIMITES%20Y%20CONTADORES.png)
![Alerta Event Viewer-en](sistema-argazkiak/MONOTORIZACION%20COMPROBACION%20DE%20ERROR.png)

---

## 5. WSUS eta WDS zerbitzuak (IE8)

### WSUS
**WSUS** instalatu dugu, `Bezeroak` taldea sortu dugu eta **`GPO WSUS`** aplikatu dugu `EKIPOAK` UAn (`http://192.168.67.104:8530`). Bezeroan `gpresult` bidez egiaztatu dugu eta WSUS kontsolan `DESKTOP-5CQB321` agertzen dela ikusi dugu.

![GPO WSUS lotuta](sistema-argazkiak/GPO%20WSUS%20VINCULADA.png)
![GPO WSUS 1](sistema-argazkiak/GPO%20WSUS%20CONF%201.png)
![GPO WSUS 2](sistema-argazkiak/GPO%20WSUS%20CONF%202.png)
![Bezeroan gpresult](sistema-argazkiak/WSUS%20CLIENTE%20COMPROBACION%20DE%20LA%20GPO.png)
![Bezeroa WSUSen](sistema-argazkiak/WSUS%20CLIENTE%20DENTRO.png)

### WDS
**DHCP** (`192.168.67.150 - 192.168.67.200`) eta **WDS** konfiguratu ditugu, `boot.wim` eta Windows 11-ren `install.wim` kargatuz.

![WDS Boot Images](sistema-argazkiak/CONSOLA%20WDS%20BOOT%20IMAGENES.png)
![WDS Install Images](sistema-argazkiak/CONSOLA%20WDS%20INSTALL%20IMAGENES.png)

Makina huts batean (`WDS FROGA`) saretik (**PXE**) abiarazi dugu: DHCP-tik IPa hartu du, zerbitzarira konektatu da eta Windows 11 instalatzeko zerrenda atera du.

![PXE abioa](sistema-argazkiak/WDS%20%20PXE%20COGIENDO%20LA%20IP%20DEL%20SERVER%20EN%20LA%20MAQUINA%20DE%20PRUEBA.png)
![WDS autentifikazioa](sistema-argazkiak/WDS%20CONECTANDO%20EL%20ADMIN.png)
![Sistema eragileen zerrenda](sistema-argazkiak/WDS%20TODOS%20LOS%20SISTEMAS%20OPERATIVOS%20QUE%20HE%20MANDADO%20DESDE%20EL%20SERVER.png)

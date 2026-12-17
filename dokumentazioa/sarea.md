---
layout: page
title: sareak
---


## Sare mapa

- Gure egin beharra 4 sare egitea zen, gure kasuan egitura hau izan da: 

![sare_mapa](../dokumentazioa/sarea-argazkiak/sare%20mapa.png)

### Hemen 4 sare daude:
 - kolore berdekoa internet edo klaseko sarea da: bertan gure web zerbitzaria dago, gure web horriarekin
 - sare gorria mikrotiketik etortzen den 10.0.12.0/25 sarea da, bertan 100 IT-ko ekipoak egongo dira.
 - Sare urdina 10 inprimagailuentzat erreserbatuta dagoen wifi sarea da, 192.168.10.0/28 sarearekin, router honetara mikrotikaren 10.0.10.0/30 saretik etortzen da sarea
 - Eta azkenik sare moratua, bertan 20 Bezeroen wifi sarea dago, router honek 192.168.20.0/27 sarea du, eta mikrotikaren 10.0.11.0/30 ankatik jasotzen du sarea



# Router Konfigurazioa

### mikrotik
 - 


### Mercusys(10 inprimagailu)
 - Mercusys routerra konfiguratzeko lehenik reseteatu eta bertara sartu ginen Admin123 Pasahitza erabiliz:
 ![login](../dokumentazioa/sarea-argazkiak/login.png)
 - Bein barruan ip finko-a, maskara, eta gateway bat ezarri genion, mikrotikarekin komunikatu ahal izateko:
![Inpresora1](../dokumentazioa/sarea-argazkiak/inpresora1.png)
 - hori egindakoan router aren sareko konfigurazioa egin genuen, ze sare botako zuen, ze maskararekin eta DHCP zerbitzaria:
 ![inpresora2](../dokumentazioa/sarea-argazkiak/inpresora2.png)
 ![server](../dokumentazioa/sarea-argazkiak/dhcp.png)


<br>


### Syslink(20 bezeroko wifia)

 - Syslink-aren konfigurazioa oso antzekoa izan da, kasu honetan ere reseteatu genuen eta admin(user), admin(pasahitz) ekin sartu ginen:
 ![login2](../dokumentazioa/sarea-argazkiak/linksys login.png)

 - Barruan Mercusys-arekin bezala IP estatikoa maskara eta gateway-a konfiguratu genuen:
 ![linksys1](../dokumentazioa/sarea-argazkiak/bezero1.png)

 - Hori ta gero Router-aren sare bera konfiguratu genuen, Ze IP edukiko zuen, ze maskara eta DHCP zerbitzaria:
 ![linksys2](../dokumentazioa/sarea-argazkiak/bezero2.png)

<br>

# Sare Probak

 ### - *sarea probatzeko ping ak egin ginuzen mutur batetik bestera:*

 - hemen ikusten da 192.168.10.0/28 sarera konektatutako gailu bat interneteko zerbitzariari ping egiten:
  ![ping10](../dokumentazioa/sarea-argazkiak/ping%2010.png)

 - urrengo irudi honetan ikusten da 192.168.20.0/27 sarean konekatutako gailu bat ping egiten interneteko zerbitzarira:
  ![ping20](../dokumentazioa/sarea-argazkiak/ping20.png)
  

  
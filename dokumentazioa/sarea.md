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

## Sare Maskara Kalkuloak

 - Jakiteko ze maskara erabili behar genuen kasu bakoitzean kuaderno batean kalkuloak egin ditugu:
 ![kalkulo](../dokumentazioa/sarea-argazkiak/kalkulo.png)

# Router Konfigurazioa

### mikrotik
 - lehenik helbideak ezarri ditugu mikrotik-eko portu bakoitzean, ether1 portua internetera dago konektatuta, eta beste 3 portuak kanpora irteten diren sareak dira:
![adress](../dokumentazioa/sarea-argazkiak/mikrotik_adres.png)
 - hori eta gero NAT-a konfiguratu genuen ether1 portuan, masquerade moduean:
 ![nat](../dokumentazioa/sarea-argazkiak/mikrotik_NAT_general.png)
  ![nat](../dokumentazioa/sarea-argazkiak/mikrotik_NAT_action.png)
 - bestalde, rutak ere ezarri ditugu gure mikrotikean(unreachable agertzen da portu horretan ez dagoelak zer konektatuta):
 ![rutak](../dokumentazioa/sarea-argazkiak/mikrotik_rutas.png)

 

### Mercusys(10 inprimagailu)
 - Mercusys routerra konfiguratzeko lehenik reseteatu eta bertara sartu ginen Admin123 Pasahitza erabiliz:
 ![login](../dokumentazioa/sarea-argazkiak/login.png)
 - Bein barruan ip finko-a, maskara, eta gateway bat ezarri genion, mikrotikarekin komunikatu ahal izateko:
![Inpresora1](../dokumentazioa/sarea-argazkiak/inpresora1.png)
 - hori egindakoan router aren sareko konfigurazioa egin genuen, ze sare botako zuen, ze maskararekin eta DHCP zerbitzaria:
 ![inpresora2](../dokumentazioa/sarea-argazkiak/inpresora2.png)
 ![server](../dokumentazioa/sarea-argazkiak/dhcp.png)
 - Rutak ere jarrita daude router honetan:
  ![rutakmercu](../dokumentazioa/sarea-argazkiak/rutas%20mercusys.png)


<br>


### Syslink(20 bezeroko wifia)

 - Syslink-aren konfigurazioa oso antzekoa izan da, kasu honetan ere reseteatu genuen eta admin(user), admin(pasahitz) ekin sartu ginen:
 ![login2](../dokumentazioa/sarea-argazkiak/linksys-login.png)

 - Barruan Mercusys-arekin bezala IP estatikoa maskara eta gateway-a konfiguratu genuen:
 ![linksys1](../dokumentazioa/sarea-argazkiak/bezero1.png)

 - Hori ta gero Router-aren sare bera konfiguratu genuen, Ze IP edukiko zuen, ze maskara eta DHCP zerbitzaria:
 ![linksys2](../dokumentazioa/sarea-argazkiak/bezero2.png)

 - Rutak ere ezarrita daude router honetan:
  ![rutaksyslink](../dokumentazioa/sarea-argazkiak/rutas_syslink.png)

<br>

# Sare Probak 

 ###  *sarea probatzeko ping ak egin ginuzen mutur batetik bestera:*

 - hemen ikusten da 192.168.10.0/28 sarera konektatutako gailu bat interneteko zerbitzariari ping egiten:
  ![ping10](../dokumentazioa/sarea-argazkiak/ping%2010.png)

 - urrengo irudi honetan ikusten da 192.168.20.0/27 sarean konekatutako gailu bat ping egiten interneteko zerbitzarira:
  ![ping20](../dokumentazioa/sarea-argazkiak/ping20.png)

 - azken argazki honetan ikusten da 10.0.12.0/25 sarean dagoen gailu bat interneteko zerbitzariari ping egiten:
  ![ping20](../dokumentazioa/sarea-argazkiak/ping100.png)


###  *sarea probatu wireshark erabiliz:*

 - Argazki honetan ikusten da nola bezeroen router etik inprimagailuen router era ping egin den:
  ![bez-impr](../dokumentazioa/sarea-argazkiak/wireshark%20bezero%20a%20inpresora.png)

  - Argazki honetan ikusten da nola inprimagailuen router etik bezeroengana nola egiten den ping:
   ![impr-bez](../dokumentazioa/sarea-argazkiak/wireshark%20inpresora%20a%20bezero.png)
  
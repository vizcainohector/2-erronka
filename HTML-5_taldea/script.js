function harpidetza(plan) { //onclick funtzioa plan bakoitzari erameten dizu
    let prezioa;

    if (plan == 1) { //super plan
        prezioa = 3.98;
    } else if (plan == 2) { //super super plan
        prezioa = 7.98;
    } else if (plan == 3) { //super super super plan
        prezioa = 11.98;
    }

    let hilabeteak = Number(prompt("Zenbat hilabeteko harpidetza?")); //lehio bat irekitzen da eta hilbate kopurua eskatzen dizu

    if (!Number.isInteger(hilabeteak) || hilabeteak <= 0) { //zenbaki edo karaktere okerra jarriz gero mezu bat agertuko da 
        alert("zenbaki egoki bat jarri mesedez");
        return;
    }

    let guztira = prezioa * hilabeteak; //prezioa eta hilabte kopuru biderkatzen ditu prezioa €-tan kalkulatzeko
    alert("Guztira: " + guztira.toFixed(2) + " €");
}

function alokatu() {
    let mota = prompt("1 = Filma | 2 = seriea"); //1 Filmak aukeratzen du, 2 Serieak aukeratzen du
    let x = Number(prompt("zenbat film | serie nahai dituzu?:"));  //film edo serie kopurua eskatzen dizu

    if (!Number.isInteger(x)) { //zenbaki edo karaktere okerra jarriz gero mezu bat agertuko da
        alert("Zenbaki okerra, zenbaki egoki bat jarri mesedez");
        return;
    }

    if (mota == 1) {  
        alert("Filmaren kostua: " + (x*x + x + 2) + "€"); //Filamk aukeratzerakoan fromula hau egingo du
    } 
    if (mota == 2) { 
        alert("Seriearen kostua: " + (x + 2) + "€"); //Serieak aukeratzerakoan fromula hau egingo du
    }
    else { 
        alert("Zenbaki okerra, mesedez 1 edo 2 jarri"); //1 edo 2 ez badago mezu bat agertuko da
    }   
}
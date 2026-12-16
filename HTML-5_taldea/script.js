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

    if (!Number.isInteger(hilabeteak) || hilabeteak <= 0) { //zenbaki bat jartzeko eskatzen dizu, zenbaki edo karaktere okerra jarriz gero mezu bat agertuko da 
        alert("zenbaki egoki bat jarri mesedez.");
        return;
    }

    let guztira = prezioa * hilabeteak; //prezioa eta hilabte kopuru biderkatzen ditu prezioa €-tan kalkulatzeko
    alert("Guztira: " + guztira.toFixed(2) + " €");
}
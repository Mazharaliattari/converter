var user_Input = +prompt("What you want to convert?\n1= Celsius to Farehnhite\n2= KPH to MPH\n3= Kilometer to meter")
//----------with if condition----------

// if (user_Input === 1) {
//   var celsius = +prompt("Enter celsius")
//   var calCel = (celsius * 9 / 5) + 32
//   alert("Farehnhite is " + calCel + " °F")
// }
// else if (user_Input === 2) {
//   var kph = +prompt("Enter KPH")
//   var calKph = kph * 0.621371
//   alert(kph + " Km/h" + " = " + calKph + " Mph")
// }
// else if (user_Input === 3) {
//   var kilometer = +prompt("Enter Kilometer")
//   var calKilometer = kilometer * 1000
//   alert(kilometer + " Kilometer" + " = " + calKilometer)
// }

//----------with function----------

function celsiusConvert() {
    if (user_Input === 1) {
        var celsius = +prompt("Enter celsius")
        var calCel = (celsius * 9 / 5) + 32
        alert("Farehnhite is " + calCel + " °F")
    }
}
function kphConvert() {
    if (user_Input === 2) {
        var kph = +prompt("Enter KPH")
        var calKph = kph * 0.621371
        alert(kph + " Km/h" + " = " + calKph + " Mph")

    }
}
function kilometerConvert() {
    if (user_Input === 3) {
        var kilometer = +prompt("Enter kilometer")
        var calKilometer = kilometer * 1000
        alert(kilometer + " Kilometer" + " = " + calKilometer)


    }
}

celsiusConvert()
kphConvert()
kilometerConvert()

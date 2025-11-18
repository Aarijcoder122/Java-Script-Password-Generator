
// Password generator

function pass () {

var str = "ah%#@()jklmnvghtyuiop457664"
var pass = ""

for ( i=0; i<12; i++ ){
   var num =   Math.floor(Math.random()*str.length)
   var alp = str[num]
   pass = pass + alp
}

document.getElementById("output").innerHTML = pass

}


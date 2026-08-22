const information = document.getElementById('info')
information.innerText = `This app is using Chrome (v${versions.chrome()}), Node.js (v${versions.node()}), and Electron (v${versions.electron()})`
const func = async () => {
  const response = await window.versions.ping()
  console.log(response) // prints out 'pong'
}
func()

let inputTemp = document.getElementById("temp1");
let button = document.getElementById("sumbitb");
let ctfStandard = false
let formatbutton = document.getElementById("tempchange");
var newf
var newc

function ctf(c){
  let newf = (c * 1.8) + 32;
  return newf
}

function ftc(f) {
  let newc = (f - 32) / 1.8
  return newc
}

function formatswap(format) {
  format = format
  console.log("test")
  return format
}

formatbutton.addEventListener("click", () => {
  ctfStandard = !ctfStandard
  updateTitle()
  console.log(ctfStandard)
  console.log("Value:", ctfStandard, "Type:", typeof ctfStandard);
  return ctfStandard
});
 
button.addEventListener("click", () => {
  console.log(ctfStandard)
  if(ctfStandard){
    let userInput = inputTemp.value;
    let resultf = ctf(userInput) 
    document.getElementById("result").textContent = resultf.toFixed(2) + "°F"
  }
  if(!ctfStandard){
    let userInput = inputTemp.value;
    let resultc = ftc(userInput)
    document.getElementById("result").textContent = resultc.toFixed(2) + "°C"
  }
  })

function updateTitle() {
  if (ctfStandard) {
    document.getElementById("title").textContent = "Celsius to Fahrenheit";
  } else {
    document.getElementById("title").textContent = "Fahrenheit to Celsius";
  }
}

updateTitle()

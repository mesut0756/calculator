const display = document.getElementById("display")
let justCalculate = false

function appendToDisplay(input){
    if(justCalculate && !isNaN(input)){
        display.value = ""
    }


    if(display.value === "Fuck You!"){
        display.value = ""
    }
    display.value += input
    justCalculate = false

}

function calculate(){
     try{
        display.value = eval(display.value)
        justCalculate = true

    }
    catch{
        display.value = "Fuck You!"
        justCalculate = false
    }
}

function cleardisplay(){
    display.value = ""
    justCalculate = false
}


   
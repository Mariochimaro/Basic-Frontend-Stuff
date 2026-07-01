function click_1(){
    console.log("Hello SEU")
    let d = document.getElementById("result")
    console.log(d)
    d.textContent = "Hello SEU"
}

function sum_of(){
    // console.log("Test")
    let a1 = document.getElementById("n-1")
    let a2 = document.getElementById("n-2")
    let r = document.getElementById("result-2")
    r.value = parseFloat(a1.value) + parseFloat(a2.value)
}

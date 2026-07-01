document.getElementById("button-1").addEventListener(
    "click",
    () => {
        // console.log("Test")
        let circ = document.createElement("div")
        circ.classList.add("circle-1")
        let m = document.getElementById("main")
        m.appendChild(circ)
        let lef = Math.random() * (m.offsetWidth - circ.offsetWidth)
        circ.style.left = lef + "px"
        let top = Math.random() * (m.offsetHeight - circ.offsetHeight)
        circ.style.top = top + "px"       
    }
)

document.getElementById("button-2").addEventListener(
    "click",
    () => {
        // console.log("Test")
        for (let i = 0; i <5; i++){
            let circ = document.createElement("div") 
            circ.classList.add("circle-1")
            let m = document.getElementById("main")
            m.appendChild(circ)
            let lef = Math.random() * (m.offsetWidth - circ.offsetWidth)
            circ.style.left = lef + "px"
            let top = Math.random() * (m.offsetHeight - circ.offsetHeight)
            circ.style.top = top + "px"       
        }            
    }

)

document.getElementById("button-3").addEventListener(
    "click",
    () => {
        // console.log("Test")
        for (let i = 0; i < Math.random() * 100; i++){
            let circ = document.createElement("div") 
            circ.classList.add("circle-1")
            let m = document.getElementById("main")
            m.appendChild(circ)
            let lef = Math.random() * (m.offsetWidth - circ.offsetWidth)
            circ.style.left = lef + "px"
            let top = Math.random() * (m.offsetHeight - circ.offsetHeight)
            circ.style.top = top + "px"     
            circ.textContent = `${i}`  
        }            
    }
)
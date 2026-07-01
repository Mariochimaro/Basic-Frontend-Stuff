function roundUp(number) {
    return Math.ceil(number);
}

function roundDown(number) {
    return Math.floor(number);
}

function round(number) {
    return Math.round(number);
}
  
function roundBasedOnFlag(number, up) {
    if (up) {
      return Math.ceil(number); 
    } else {
      return Math.floor(number);
    }
}

roundBasedOnFlag(1.8, true);


function random() {
    console.log(Math.random());
}

function randomNum() {
    console.log(Math.random() * (50 - 5) + 5);
}

function randomAB(a, b) {
    console.log(Math.random() * (b - a) + a);
}
  
function randomInt(a, b) {
    console.log(Math.floor(Math.random() * (b - a + 1)) + a);
}

function randomTen(a, b) {
    for (let i = 0; i < 10; i++) {
      console.log(Math.floor(Math.random() * (b - a + 1)) + a);
    }
}

function randomNIntsBetweenAB(n, a, b) {
    for (let i = 0; i < n; i++) {
      console.log(Math.floor(Math.random() * (b - a + 1)) + a);
    }
}
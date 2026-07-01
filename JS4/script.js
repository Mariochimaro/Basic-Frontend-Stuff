function three(n) {
    num = [];
    for (i = 0; i < 3; i++)  {
        val = Math.floor(Math.random() * n + 1);
        num.push(val);
        console.log(val);
    }
    if (num[0] > num[1] && num[0] > num[2]) {
        for (a = 0; a < num[0]; a++ ){
            div = document.createElement('div'); 
            document.body.appendChild(div);
        }
    }
    else if (num[1] > num[0] && num[1] > num[2]){
        for (a = 0; a < num[1]; a++ ){
            div = document.createElement('div'); 
            document.body.appendChild(div);
        }
    }
    else if (num[2] > num[0] && num[2] > num[1]){
        for (a = 0; a < num[2]; a++ ){
            div = document.createElement('div'); 
            document.body.appendChild(div);
        }
    }
}
three(9);

function divs() {
    let n = 5;
    
    for (i = 0; i < n; i++) {
        const sam = Math.floor(Math.random() * 900) + 100;
        const div2 = document.createElement('div');
        div2.textContent = `${sam}`;
        let str = String(sam);
        const digits = str.split("");
        let sum = parseInt(str[0]);
        for (k = 1; k < digits.length; k++) {
            sum += parseInt(str[k]);
        } 
        div2.textContent += ` ${sum}`;
        document.body.appendChild(div2);
    }
}
divs();

/*
function three(n) {
    num = [];
    for (i=0; i<=3; i++;)  {
        val = console.log(Math.floor(Math.random * n + 1));
        num.push(val);
    }
    if (num[0] > num[1] && num[0] > num[2]) {
        for (a=0; a<=num[0]; a++ ){
            document.createElement('div'); 
        }
        else if (num[1] > num[0] && num[1] > num[2]){
            for (a=0; a<=num[1]; a++ ){
                document.createElement('div'); 
            }
        }
        else if (num[2] > num[0] && num[2] > num[1]){
            for (a=0; a<=num[2]; a++ ){
                document.createElement('div'); 
            }
        }
    }
}
three(9);

1.no appendchild
2.no Math.max(...arr)
3.no styles
4.unclosed bracket
5.console.log
6. <=

function divs() {
    let n = 5;
    let digits = [];
    
    const sam = Math.floor(Math.random()*899) + 100;
    for (i=0; i<=n; i++) {
        const div = document.createElement('div');
        div.textContent = `${sam}`;
        let dig = String(sam);
        digits.push(dig);
        for (k=0; k<digits.length; k++) {
            var sum = digits[k] += digits[k+1];
            div.textContent = `${sum}`;
        }
        
    }
}
divs();  

1. no parseInt
2. no split
3. no need for prediclared array
4. texcontent shoul be += and outside the loop while sam inside the loop
5. since we use floor it should be 900
6. needs innerHTML instead
7. no appendChild */
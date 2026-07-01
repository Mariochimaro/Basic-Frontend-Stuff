function printRandomNumbersAndMaxDivs(N) {
    const numbers = [];

    for (let i = 0; i < 3; i++) {
        numbers.push(Math.floor(Math.random() * (N + 1)));
    }
    console.log("Generated numbers:", numbers);
    
    const maxNumber = Math.max(...numbers);

    for (let j = 0; j < maxNumber; j++) {
        const div = document.createElement('div');
        div.style.width = '100px';
        div.style.height = '100px';
        div.style.border = 'solid';
        document.body.appendChild(div);
    }
}

printRandomNumbersAndMaxDivs(10); 


function generateDivsWithRandomNumbers(N) {
    for (let j = 0; j < N; j++) {
        const randomNum = Math.floor(Math.random() * (900)) + 100;

        let digitSum = 0;
        let temp = randomNum; 
        while (temp > 0) {
            digitSum += temp % 10;
            temp = Math.floor(temp / 10);
        }

        const div = document.createElement('div');
        div.innerHTML = `${randomNum}<br>${digitSum}`;
        document.body.appendChild(div); 
    }
}

generateDivsWithRandomNumbers(5); 


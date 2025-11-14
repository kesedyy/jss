function obliczPole() {
    let a = Number(document.getElementById('a').value);
    let b = Number(document.getElementById('b').value);
    let c = Number(document.getElementById('c').value);
    let result = document.getElementById('result');

    if (a + b > c && a + c > b && b + c > a) {
        let p = (a + b + c) / 2;
        let pole = Math.sqrt(p * (p - a) * (p - b) * (p - c));
        result.innerHTML = pole;
    } else {
        result.innerText = "Z podanych boków nie sposób utworzyć trójkąta!";
    }
}

let bth = document.getElementById('bth');
bth.addEventListener("click", obliczPole);
function textStyle(text) {
    document.write(`<p style="font-style: italic; text-decoration: underline; font-weight: bold;">${text}</p>`);
}
console.log(textStyle("Hello JavaScript"));

function sum(a, b) {
    document.write(a + b);
}
console.log(sum(5, 10));

function fontSize(text, fsize) {
    document.write(`<p style="font-size: ${fsize}px;">${text}</p>`);
}
console.log(fontSize("Hey!", 24));

function tableAll(w, h, c, s, tdw, tdh, tdc, tds) {
    document.write(`    
        <style>
            table{
                min-width: 100px;
                min-height: 100px;
                width: ${w}px;
                height: ${h}px;
                background-color: ${c};
                border: solid, ${s}px;
            }
            table td{
            width: ${tdw};
            height: ${tdh};
            background-color: ${tdc};
            border: solid ${tds}px;
            }   
        </style>
        <table>
            <tr>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
            </tr>
        </table>        
        `)   
}
console.log(tableAll(200,200,"aqua", 1));

function nat(n) {
    let x = [];
    for (let i = 1; i <= n; i++) {
        x.push(i);
    }
    document.write(x);
}
console.log(nat(10));

function tup(m, n) {
    if (n > m) {
        for (let i = m; i < n; i++) {
            document.write("<br>" + i);
        }
    }        
    else {
        for (let i = n; i < m; i++) {
            document.write("<br>" + i);
        }
    } 
}
tup(25, 15);

function tableNewCreate(r, c, w, h, bg, s) {
    var tbl = document.createElement("table");
    tbl.style.width = `${w}px`;
    tbl.style.height = `${h}px`;
    tbl.style.backgroundColor = bg;

    for (var i = 0; i < r; i++) {
      var row = document.createElement("tr");

      for (var j = 0; j < c; j++) {
        var col = document.createElement("td");
        col.style.border = `solid ${s}px`;

        col.textContent = `${i + 1}.${j + 1}`; 
        row.appendChild(col);
      }

      tbl.appendChild(row);
    }

    document.body.appendChild(tbl);
}
tableNewCreate(5,5,200,200,"turquoise",1);
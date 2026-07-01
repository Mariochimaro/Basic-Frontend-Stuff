var photoFolder = "photos/";
var photoFiles = [
    "photo1.png", "photo2.png", "photo3.png", "photo4.png", "photo5.png",
    "photo6.png", "photo7.png", "photo8.png", "photo9.png", "photo10.png",
    "photo11.png", "photo12.png", "photo13.png", "photo14.png", "photo15.png",
    "photo16.png", "photo17.png", "photo18.png", "photo19.png", "photo20.png"
];

function createTable(r, c, photo) {
    var tbl = document.createElement("table");
    if (r>0 && c>0){
      for (var i = 0; i < r; i++) {
      var row = document.createElement("tr");

      for (var j = 0; j < c; j++) {
        var col = document.createElement("td");
        var img = document.createElement("img");
        img.src = photoFolder + photoFiles[Math.floor(Math.random() * photo)];
        
        img.style.width = "100px";
        img.style.height = "100px";
        col.style.border = `solid 1px`;

        col.appendChild(img)
        row.appendChild(col);
      }

      tbl.appendChild(row);
    }

    document.body.appendChild(tbl);
    } else{
      alert("You can't have negative amounts of rows or columns!")
    }
    
}

document.getElementById("create").addEventListener("click", () => {
  var rows = document.getElementById("rows").value;
  var cols = document.getElementById("cols").value;
  var imgs = document.getElementById("imgs").value;

  createTable(rows, cols, imgs);
});
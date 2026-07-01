const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const images = ["1", "2", "3", "4", "5"]

function randomDayOfWeek() {
    console.log(days[Math.floor(Math.random() * days.length)],
    images[Math.floor(Math.random() * 3)]);
}

function randomPhotoFromTen() {
    for (let i = 1; i <= 4; i++) {
        console.log(images[Math.floor(Math.random() * photos.length)]);
    }                    
}

function newTable() {
    var photoFolder = "photos/";
    var photoFiles = [
        "photo1.png", "photo2.png", "photo3.png", "photo4.png", "photo5.png",
        "photo6.png", "photo7.png", "photo8.png", "photo9.png", "photo10.png",
        "photo11.png", "photo12.png", "photo13.png", "photo14.png", "photo15.png",
        "photo16.png", "photo17.png", "photo18.png", "photo19.png", "photo20.png"
    ];

    var tbl = document.createElement("table");

    for (var i = 0; i <= 3; i++) {
        var row = document.createElement("tr");

        for (var j = 0; j <= 4; j++) {
            var col = document.createElement("td");
            var img = document.createElement("img");
            img.src = photoFolder + photoFiles[Math.floor(Math.random() * photoFiles.length)];
            img.style.width = "100px";
            img.style.height = "100px";

            col.appendChild(img)
            row.appendChild(col);

            col.style.border = `solid 1px`;
        }
        tbl.appendChild(row);
    }
    document.body.appendChild(tbl);
}

newTable();
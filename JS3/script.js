function weekday(n) {
    let dayName = "";
    switch (n) {
        case "mon":
            dayName = "ორშაბათი";
            break;
        case "tue":
            dayName = "სამშაბათი";
            break;
        case "wen":
            dayName = "ოთხშაბათი";
            break;
        case "thu":
            dayName = "ხუთშაბათი";
            break;
        case "fri":
            dayName = "პარასკევი";
            break;
        case "sat":
            dayName = "შაბათი";
            break;
        case "sun":
            dayName = "კვირა";
            break;
    }

    document.querySelector("input").value = dayName;
}

document.getElementById("mon").addEventListener("click", function() {
    weekday("mon");
});
document.getElementById("tue").addEventListener("click", function() {
    weekday("tue");
});
document.getElementById("wen").addEventListener("click", function() {
    weekday("wen");
});
document.getElementById("thu").addEventListener("click", function() {
    weekday("thu");
});
document.getElementById("fri").addEventListener("click", function() {
    weekday("fri");
});
document.getElementById("sat").addEventListener("click", function() {
    weekday("sat");
});
document.getElementById("sun").addEventListener("click", function() {
    weekday("sun");
});

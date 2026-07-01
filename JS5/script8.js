const boxes = document.querySelectorAll(".box");
const container = document.querySelector(".boxes");
const trashBin = document.getElementById("trash-bin");

boxes.forEach(box => {
    box.setAttribute("draggable", "true");
    box.addEventListener("dragstart", () => box.classList.add("dragging"));
    box.addEventListener("dragend", () => box.classList.remove("dragging"));
});

/*container.addEventListener("dragover", e => {
    e.preventDefault();
    const draggingBox = document.querySelector(".dragging");
    let afterElement = null;

    for (const child of container.children) {
        if (child !== draggingBox) {
            const boxRect = child.getBoundingClientRect();
            const boxMiddle = boxRect.top + boxRect.height / 2;

            if (e.clientY < boxMiddle) {
                afterElement = child;
                break;
            }
        }
    }

    container.insertBefore(draggingBox, afterElement);
});
*/

trashBin.addEventListener("dragover", e => {
    e.preventDefault(); // Allow dropping into the trash bin
});

trashBin.addEventListener("drop", () => {
    const draggingBox = document.querySelector(".dragging");

    if (draggingBox) {
        draggingBox.remove(); // Remove the box from the DOM
    }
});
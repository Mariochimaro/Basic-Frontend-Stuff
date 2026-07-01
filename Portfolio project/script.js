document.querySelectorAll("nav ul li button").forEach(button => {
    button.addEventListener("click", function() {scroll(button.className);});
  });
  
function scroll(sectionName) {
    const sectionId = document.getElementById(sectionName);
    window.scrollTo({
    top: sectionId.offsetTop,
    behavior: "smooth"
    });
}

const trashBin = document.getElementById("delete");
const emptyDivs = [];

trashBin.addEventListener("dragover", e => {
    e.preventDefault(); //defaultad ar sheidzleba "drop"
    trashBin.classList.add('droppable');
});

trashBin.addEventListener("drop", () => {
    const draggingBox = document.querySelector(".dragging");

    if (draggingBox) {
        const parentDiv = draggingBox.parentElement;  //proeqtis .shelf div
        const parentDivId = parentDiv.id; //am shelfis ID

        emptyDivs.push(parentDivId);
        emptyDivs.sort(); 
    
    draggingBox.remove();
    trashBin.classList.remove('droppable');
    }
});


const emailDiv = document.querySelector('.mail');
const mailbox = document.getElementById('mailbox');

emailDiv.addEventListener('dragstart', () => {
    emailDiv.classList.add('dragging');
});

emailDiv.addEventListener('dragend', () => {
  emailDiv.classList.remove('dragging');
});

mailbox.addEventListener('dragover', e => {
  e.preventDefault(); 
  mailbox.classList.add('droppable');
});

mailbox.addEventListener('drop', () => {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;

  if (!name || !email || !message) {
    alert('Please fill out all fields before sending.');
  } else {
    alert('Your message has been sent!');
  }
  mailbox.classList.remove('droppable');
});

const rightButton = document.getElementById("next");
const leftButton = document.getElementById("prev");
const addSlideButton = document.getElementById("addMore");

const slides = ["s1"];
var index = 0;

function show(){
  document.getElementById(`${slides[index]}`).style.display = "grid";
}
function hide(){
  document.getElementById(`${slides[index]}`).style.display = "none";
}
show();

function slideRight(){
  hide();
  index++;
  if (index > slides.length - 1) {
    index = 0;
  }
  show();
};
function slideLeft(){
  hide();
  index--;
  if (index < 0) {
    index = slides.length - 1;
  }
  show();
};

const slider = document.querySelector(".slider");
function addSlide(){
  var newSlide = document.createElement('div');
  newSlide.className = "slide";
  newSlide.id = `s${slides.length + 1}`;
  for (i = 0; i <= 8; i++) {
    const div = document.createElement('div');
    div.className = "shelf";
    div.id = `${slides.length + 1}${i}`
    newSlide.appendChild(div);
  }
  slides.push(newSlide.id);
  slider.appendChild(newSlide);
}

rightButton.addEventListener('click', function() {slideRight()});
leftButton.addEventListener('click', function() {slideLeft()});
addSlideButton.addEventListener('click', function() {addSlide()});



const addProjectButton = document.getElementById("add-project");
let slideIndex = 0;
let divIndex = 0;

addProjectButton.addEventListener('click', () => {
  const newProject = document.createElement('div');
  newProject.classList.add('project');
  newProject.setAttribute("draggable", "true");
  newProject.addEventListener("dragstart", () => newProject.classList.add("dragging"));
  newProject.addEventListener("dragend", () => newProject.classList.remove("dragging"));

  let divId; 

  if (emptyDivs.length > 0) {
    divId = emptyDivs.shift(); 
    const emptyDiv = document.getElementById(divId);
    emptyDiv.appendChild(newProject);
  } else {
    divId = `${slideIndex}${divIndex}`; 
    const currentSlide = document.getElementById(`${slides[slideIndex]}`);
    const divs = currentSlide.querySelectorAll('.shelf');
    if (divIndex < divs.length) {
      divs[divIndex].appendChild(newProject);
      divIndex++;
    } else {
      slideIndex++;
      divIndex = 0;
      addProjectButton.click(); 
      return;
    }
  }

  const check = document.createElement('input');
  check.type = "checkbox";
  check.id = `ck${divId}`; 

  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
      const title = document.createElement('input');
      title.type = 'text';
      title.className = 'title';
      title.placeholder = 'Enter Project Name';
      const lab = document.createElement('label');
      lab.htmlFor = check.id; 
      const img = document.createElement('img');
      img.src = URL.createObjectURL(file);
      fileInput.style.display = 'none';
      lab.appendChild(img);
      newProject.appendChild(title);
      newProject.appendChild(lab);
    }
  });

  newProject.appendChild(check);
  newProject.appendChild(fileInput);
});

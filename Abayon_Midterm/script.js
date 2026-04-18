// typing effect
const text = "Hello, I'm Jonalyn Abayon";
let i = 0;

function type(){
if(i < text.length){
document.getElementById("typing").innerHTML += text.charAt(i);
i++;
setTimeout(type,100);
}
}
type();

// scroll
function scrollToSection(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

// modal
function openModal(img,title){
document.getElementById("modal").style.display="flex";
document.getElementById("modalImg").src=img;
document.getElementById("modalTitle").innerText=title;
}

function closeModal(){
document.getElementById("modal").style.display="none";
}

// form
document.getElementById("form").addEventListener("submit",e=>{
e.preventDefault();
alert("Message sent successfully!");
});
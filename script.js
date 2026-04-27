// DARK MODE
document.getElementById("darkModeToggle").onclick = () => {
    document.body.classList.toggle("dark-mode");
};

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.innerText = "⏸️"; // changes icon to pause
    } else {
        bgMusic.pause();
        musicBtn.innerText = "🎵"; // changes back to play icon
    }
});



// TYPING EFFECT
const text = "Hi, I'm Yeabsira ✨";
let i = 0;

function typing(){
    if(i < text.length){
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing,80);
    }
}
typing();

// SCROLL ANIMATION
const sections = document.querySelectorAll("section");

window.addEventListener("scroll",()=>{
    let trigger = window.scrollY + window.innerHeight - 100;
    sections.forEach(sec=>{
        if(trigger > sec.offsetTop){
            sec.classList.add("show");
        }
    });
});

// PROGRESS BAR
window.addEventListener("scroll",()=>{
    let scrollTop = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let percent = (scrollTop / height) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
});
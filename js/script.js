const themeBtn = document.getElementById("theme-btn");const text = [
    "Aspiring Web Developer",
    "Frontend Developer",
    "Python Learner",
    "Problem Solver"
];
let index = 0;
function changeText() {
    document.getElementById("typing").textContent = text[index];
    index++;

    if (index >= text.length) {
        index = 0;
    }
}
changeText();
setInterval(changeText, 2000);
themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
};
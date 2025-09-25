let pop = document.getElementById("popup");
let submit = document.getElementById("submit");
let ok = document.getElementById("ok");


submit.onclick = function() {
    popup.classList.add("open");
};

ok.onclick = function() {
    pop.classList.remove("open");
};
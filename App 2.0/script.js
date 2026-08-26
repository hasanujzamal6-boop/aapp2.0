const classesTab = document.getElementById("classesTab");
const updatesTab = document.getElementById("updatesTab");

classesTab.addEventListener("click", function () {

    classesTab.classList.add("active");
    updatesTab.classList.remove("active");

});

updatesTab.addEventListener("click", function () {

    updatesTab.classList.add("active");
    classesTab.classList.remove("active");

});
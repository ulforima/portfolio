window.onload = function () {
    document.body.style.opacity = "1";

    var photoBlock = document.querySelector(".intro-photo");

    if (photoBlock) {
        setTimeout(function () {
            photoBlock.style.opacity = "1";
            photoBlock.style.transform = "translateX(0)";
        }, 500);
    }
};

document.addEventListener("DOMContentLoaded", function () {
    var backToTop = document.getElementById("backToTop");

    if (backToTop) {
        backToTop.onclick = function (event) {
            event.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        };
    }
});

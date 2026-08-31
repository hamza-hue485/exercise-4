function openPopup(){
        popupEle.classList.add("active");
        setTimeout(function() {
            popupEle.classList.add("show");
        }, 1);
};

function closePopup(){
    setTimeout(function() {
        popupEle.classList.remove("active");
    }, 800);
    popupEle.classList.remove("show");
};

function updateIndicators(){
    oldIndicator = popupBox.querySelector("li.active");
    oldIndicator.classList.remove("active");
    console.log(liIndicators)
    liIndicators[currentIndex].classList.add("active"); 
}
function updatePopupImg(index){
    let popupImgSrc = galleryImgs[index].src;
    popupImg.setAttribute("src", popupImgSrc); 
    updateIndicators();
};
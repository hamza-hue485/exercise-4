let galleryPlus = document.querySelectorAll("#Gallery .plus"),
    galleryImgs = document.querySelectorAll("#Gallery img"),
    popupEle = document.querySelector(".popup"),
    popupImg = popupEle.querySelector("img"),
    popupExit = popupEle.querySelector(".exit"),
    popupBox = popupEle.querySelector(".box"),
    popupNext = popupBox.querySelector(".right"),
    popupPrev = popupBox.querySelector(".left"),
    currentIndex = 0,
    ulIndicator = popupBox.querySelector("ul");


galleryImgs.forEach(function(el, i){
    let newTagsIndicators = document.createElement("li"),
      newTextsIndicators = document.createTextNode(i+1);
      newTagsIndicators.appendChild(newTextsIndicators);
      if(i == 0){
            newTagsIndicators.className = "active";
        };
        ulIndicator.append(newTagsIndicators);

    });
    let liIndicators = popupBox.querySelectorAll("li");


galleryPlus.forEach(function(item, i) {
        item.addEventListener("click", function() {
            openPopup();
            updatePopupImg(i);
        });
    });
    
popupEle.addEventListener("click", closePopup);
    popupBox.addEventListener("click", function(e){
        e.stopPropagation();
    });
    
popupExit.addEventListener("click", closePopup);
    
popupNext.addEventListener("click", function(){
    currentIndex = (currentIndex + 1) % galleryImgs.length;
        updatePopupImg(currentIndex); 
    });
    
popupPrev.addEventListener("click", function(){      
        currentIndex = (currentIndex - 1 + galleryImgs.length ) %  galleryImgs.length;
        updatePopupImg(currentIndex);  
    });
    
liIndicators.forEach(function (item, i){
        item.addEventListener("click", function() {
            currentIndex = i;/*perfect*/
            updatePopupImg(i);
    });      
});

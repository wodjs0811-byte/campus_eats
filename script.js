const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark-mode");
});

function filterCards(category){
    const cards = document.querySelectorAll(".card");

    cards.forEach(function(card){
        if(category === "all"){
            card.style.display = "block";
        }
        else if(card.classList.contains(category)){
            card.style.display = "block";
        }
        else{
            card.style.display = "none";
        }
    });
}

const contactForm = document.querySelector("form");

contactForm.addEventListener("submit", function(event){
    event.preventDefault();

    alert("문의가 정상적으로 접수되었습니다!");
});
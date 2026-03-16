const circle = document.getElementById("circle");
const message = document.getElementById("message");

circle.addEventListener("mouseover", function(){
    message.textContent = "Peekaboo!";
});

circle.addEventListener("mouseout", function(){
    message.textContent = "Boo";
});
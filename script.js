function showMessage() {
    alert("Welcome to Travel Explorer! Start planning your next adventure.");
}

document.getElementById("contactForm")
.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you for contacting us. We will get back to you soon!");
    this.reset();
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 300;

        if(top > offset){
            section.classList.add("show");
        }
    });
});
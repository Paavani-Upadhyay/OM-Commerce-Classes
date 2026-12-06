// Open and close the menu on small screens
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");

menuButton.addEventListener("click", function () {
    menu.classList.toggle("open");
});

// Contact page: send the enquiry to WhatsApp
const sendLink = document.getElementById("send-whatsapp");

if (sendLink) {
    sendLink.addEventListener("click", function () {
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const message = document.getElementById("form-message");
        let course = "";

        // Find which course is selected
        if (document.getElementById("course1").checked) {
            course = "Class 11 and 12 Commerce";
        } else if (document.getElementById("course2").checked) {
            course = "CA, CS, CMA";
        } else if (document.getElementById("course3").checked) {
            course = "B.Com and M.Com";
        }

        if (name.length < 2 || phone.length < 10 || course === "") {
            // Details missing: stay on the page and show a note
            message.textContent = "Please enter your name, a 10-digit phone number and choose a course.";
            sendLink.setAttribute("href", "#enquiry");
        } else {
            message.textContent = "";
            const text = `Hello, I am ${name}. I am interested in ${course}. My phone number is ${phone}.`;
            sendLink.setAttribute("href", "https://wa.me/919826132337?text=" + encodeURIComponent(text));
        }
    });
}

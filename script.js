
const form = document.getElementById("enquiryForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("message").textContent =
        "Thank you, " + name + "! Your enquiry was received.";

    form.reset();

});

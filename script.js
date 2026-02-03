document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("myForm");
    const modal = document.getElementById("modal");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        let valid = true;
        document.querySelectorAll(".error").forEach(e => e.innerText = "");

        const name = nameVal();
        const email = emailVal();
        const phone = phoneVal();
        const age = ageVal();
        const gender = genderVal();
        const profession = professionVal();
        const experience = experienceVal();
        const address = addressVal();
        const password = passwordVal();
        const confirmPassword = confirmPasswordVal(password);

        if (valid) {
            modal.style.display = "block";
        }

        function nameVal() {
            const v = nameInput("name","nameError","Name required");
            return v;
        }
        function emailVal() {
            return nameInput("email","emailError","Email required");
        }
        function phoneVal() {
            const v = document.getElementById("phone").value.trim();
            if (v.length !== 10) {
                document.getElementById("phoneError").innerText = "10 digit phone required";
                valid = false;
            }
            return v;
        }
        function ageVal() {
            return nameInput("age","ageError","Age required");
        }
        function genderVal() {
            if (document.getElementById("gender").value === "") {
                document.getElementById("genderError").innerText = "Select gender";
                valid = false;
            }
        }
        function professionVal() {
            return nameInput("profession","professionError","Profession required");
        }
        function experienceVal() {
            return nameInput("experience","experienceError","Experience required");
        }
        function addressVal() {
            return nameInput("address","addressError","Address required");
        }
        function passwordVal() {
            const v = document.getElementById("password").value;
            if (v.length < 6) {
                document.getElementById("passwordError").innerText = "Min 6 characters";
                valid = false;
            }
            return v;
        }
        function confirmPasswordVal(p) {
            const v = document.getElementById("confirmPassword").value;
            if (v !== p) {
                document.getElementById("confirmPasswordError").innerText = "Password not match";
                valid = false;
            }
        }

        function nameInput(id, err, msg) {
            const v = document.getElementById(id).value.trim();
            if (v === "") {
                document.getElementById(err).innerText = msg;
                valid = false;
            }
            return v;
        }
    });
});

function closeModal() {
    document.getElementById("modal").style.display = "none";
    document.getElementById("myForm").reset();
}

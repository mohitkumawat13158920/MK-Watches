 // TOGGLE MENU

        function Change() {

            var navbar = document.getElementById("navbar-menu");
            var line1 = document.getElementById("line1");
            var line2 = document.getElementById("line2");
            var line3 = document.getElementById("line3");

            if (navbar.style.display == "flex") {

                navbar.style.display = "none";

                line1.style.transform = "none";
                line2.style.opacity = "1";
                line3.style.transform = "none";

            } else {

                navbar.style.display = "flex";

                line1.style.transform = "translateY(10px) rotate(45deg)";
                line2.style.opacity = "0";
                line3.style.transform = "translateY(-10px) rotate(-45deg)";

            }

        }

        // BANNER IMAGE CHANGE

        const banner = document.getElementById("banner-img");

        function img1Click() {
            banner.classList.remove("banner-img2", "banner-img3");
            banner.classList.add("banner-img1");
        }

        function img2Click() {
            banner.classList.remove("banner-img1", "banner-img3");
            banner.classList.add("banner-img2");
        }

        function img3Click() {
            banner.classList.remove("banner-img1", "banner-img2");
            banner.classList.add("banner-img3");
        }

        // LOGIN VALIDATION

        function openLogin() {
            const login = document.getElementById("login-section");
            login.style.display = "flex";
        }

        function closeLogin() {
            const login = document.getElementById("login-section");
            login.style.display = "none";
        }

        function LoginSubmit() {

            const email = document.getElementById("login-email").value;
            const password = document.getElementById("login-password").value;
            const errorMsg = document.getElementById("login-error");

            if (email !== "") {

                if (password.length >= 4 && password.length <= 8) {

                    alert("Login Successfully!");

                    errorMsg.innerHTML = "Login Successfully!";
                    errorMsg.style.color = "green";

                    closeLogin();

                } else {

                    errorMsg.innerHTML = "Password must be between 4 to 8 characters";
                    errorMsg.style.color = "red";

                }

            } else {

                errorMsg.innerHTML = "Please enter your email";
                errorMsg.style.color = "red";

            }

        }

        // ENQUIRY FORM VALIDATION

        function Signup() {

            const name = document.getElementById("name").value;
            const mobile = document.getElementById("mobile").value;
            const email = document.getElementById("email").value;
            const address = document.getElementById("address").value;

            const errorMsg = document.getElementById("errormsg");

            console.log({
                name: name,
                mobile: mobile,
                email: email,
                address: address
            });

            if (name !== "") {

                if (mobile.length === 10) {

                    if (email !== "") {

                        if (address !== "") {

                            alert("Enquiry Submitted Successfully!");

                            errorMsg.innerHTML = "Enquiry Submitted Successfully!";
                            errorMsg.style.color = "green";

                        } else {

                            errorMsg.innerHTML = "Please enter your address";
                            errorMsg.style.color = "red";

                        }

                    } else {

                        errorMsg.innerHTML = "Please enter your email";
                        errorMsg.style.color = "red";

                    }

                } else {

                    errorMsg.innerHTML = "Please enter valid mobile number";
                    errorMsg.style.color = "red";

                }

            } else {

                errorMsg.innerHTML = "Please enter your name";
                errorMsg.style.color = "red";

            }

        }

        // RESET FORM

        function Reset() {

            document.getElementById("name").value = "";
            document.getElementById("mobile").value = "";
            document.getElementById("email").value = "";
            document.getElementById("address").value = "";

            document.getElementById("errormsg").innerHTML = "";

        }


        var links = [
    {
        name: "Home",
        link: "#home"
    },
    {
        name: "Shop",
        link: "#products"
    },
    {
        name: "About",
        link: "#about"
    },
    {
        name: "Contact",
        link: "#Contact"
    }
];

const quickLinks = document.getElementById("quick-links");
var output = "";

for (var i = 0; i < links.length; i++) {

    output += `
        <li>
            <a href="${links[i].link}">
                ${links[i].name}
            </a>
        </li>
    `;

}
quickLinks.innerHTML = output;


// ================= NAVBAR SCROLL EFFECT =================
const nav = document.querySelector('nav');
if (nav) {
    window.addEventListener('scroll', () => {
        nav.classList.toggle('window-scroll', window.scrollY > 100);
    });
}

// ================= FAQ TOGGLE =================
const faqs = document.querySelectorAll('.faq');
if (faqs.length > 0) {
    faqs.forEach(faq => {
        faq.addEventListener('click', () => {
            faq.classList.toggle('open');

            const icon = faq.querySelector('.faq__icon i');
            if (icon) {
                icon.className =
                    icon.className === 'uil uil-plus'
                        ? 'uil uil-minus'
                        : 'uil uil-plus';
            }
        });
    });
}

// ================= MOBILE MENU =================
const menu = document.querySelector('.nav__menu');
const menuBtn = document.querySelector('#open-menu-btn');
const closeBtn = document.querySelector('#close-menu-btn');

if (menu && menuBtn && closeBtn) {
    menuBtn.addEventListener('click', () => {
        menu.style.display = "block";
        closeBtn.style.display = "inline-block";
        menuBtn.style.display = "none";
    });

    closeBtn.addEventListener('click', () => {
        menu.style.display = "none";
        closeBtn.style.display = "none";
        menuBtn.style.display = "inline-block";
    });
}

// ================= EMAILJS =================
(function () {
    if (typeof emailjs !== "undefined") {
        emailjs.init("-SUEhj8-PQcf9tWeF");
    }
})();

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs.sendForm(
            "service_u4bwob8",
            "template_pfh3y5n",
            "#contactForm"
        ).then(
            function () {
                alert("✅ Message sent successfully!");
                contactForm.reset();
            },
            function (error) {
                console.log("EmailJS Error:", error.text);
                alert("❌ Failed to send message!");
            }
        );
    });
}



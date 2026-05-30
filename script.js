AOS.init({ duration: 1000, once: true });

        // ===== HAMBURGER MENU =====
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
            navMenu.classList.toggle('nav-open');
        });
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navMenu.classList.remove('nav-open');
            });
        });

        // ===== THEME TOGGLE =====
        const themeBtn = document.getElementById('theme-toggle');
        const icon = themeBtn.querySelector('i');
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'light') {
            document.body.classList.add('light-theme');
            icon.classList.replace('bx-moon', 'bx-sun');
        }
        themeBtn.addEventListener('click', () => {
            const isLight = document.body.classList.toggle('light-theme');
            icon.classList.toggle('bx-moon', !isLight);
            icon.classList.toggle('bx-sun', isLight);
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
        });

        // ===== EMAILJS WITH LOADING STATE =====
        emailjs.init("00N3-4xEnVXHiZp4l");
        const form = document.getElementById("contact-form");
        const submitBtn = document.getElementById("submit-btn");

        form.addEventListener("submit", function(event) {
            event.preventDefault();
            submitBtn.classList.add("btn-loading");
            submitBtn.textContent = "Sending...";

            const params = {
                from_name: document.getElementById("name").value,
                from_email: document.getElementById("email").value,
                message: document.getElementById("message").value
            };

            emailjs.send("service_oqvs5zi", "template_s93hd7r", params)
            .then(function(response) {
                submitBtn.classList.remove("btn-loading");
                submitBtn.textContent = "✓ Message Sent!";
                submitBtn.style.background = "#39ff14";
                console.log("SUCCESS!", response.status, response.text);
                form.reset();
                setTimeout(() => {
                    submitBtn.textContent = "Send Message";
                    submitBtn.style.background = "";
                }, 3000);
            })
            .catch(function(error) {
                submitBtn.classList.remove("btn-loading");
                submitBtn.textContent = "✕ Failed — Try Again";
                submitBtn.style.background = "#ff4444";
                console.log("FAILED...", error);
                setTimeout(() => {
                    submitBtn.textContent = "Send Message";
                    submitBtn.style.background = "";
                }, 3000);
            });
            
            
        });
        

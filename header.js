        const hamburger = document.getElementById("hamburger");
        const menu = document.querySelector(".menu");
        const close = document.getElementById("close");

        if (hamburger && menu) {
            hamburger.addEventListener("click", () => {
                menu.style.display = menu.style.display === "flex" ? "none" : "flex";
            });

            document.querySelectorAll(".menu li a").forEach((link) => {
                link.addEventListener("click", () => {
                    menu.style.display = "none";
                });
            });
        }

        if (close && menu) {
            close.addEventListener("click", () => {
                menu.style.display = "none";
            });
        }

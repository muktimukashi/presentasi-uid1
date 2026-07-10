const slides = [
    {
        title: "1. Apa Itu Antropologi",
        img: "asset/Slide1.JPG"
    },
    {
        title: "2. Mengapa Penting Bagi Pengurus BEM",
        img: "asset/Slide2.JPG"
    },
    {
        title: "3. Ruang Lingkup Antropologi",
        img: "asset/Slide3.JPG"
    },
    {
        title: "4. Unsur Budaya (7 Unsur Universal)",
        img: "asset/Slide4.JPG"
    },
    {
        title: "5. Metode Antropologi",
        img: "asset/Slide5.JPG"
    },
    {
        title: "6. Contoh Penerapan",
        img: "asset/Slide6.JPG"
    },
    {
        title: "7. Peran BEM di Era Global",
        img: "asset/Slide7.JPG"
    },
    {
        title: "8. Pesan Keberagaman",
        img: "asset/Slide8.JPG"
    },
    {
        title: "9. Kesimpulan",
        img: "asset/Slide9.JPG"
    },
    {
        title: "10. Poster Presentasi",
        img: "asset/Slide10.JPG"
    },
    {
        title: "11. Poster Lengkap",
        img: "asset/Slide11.JPG"
    },
    {
        title: "12. Ilustrasi Presentasi",
        img: "asset/Slide12.JPG"
    }
];

let current = 0;

const menu = document.getElementById("menu");
const slideImage = document.getElementById("slideImage");
const title = document.getElementById("title");

slides.forEach((slide, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = slide.title;
    button.addEventListener("click", () => showSlide(index));

    li.appendChild(button);
    menu.appendChild(li);
});

function updateMenu() {
    document.querySelectorAll(".menu button").forEach((button, index) => {
        button.classList.toggle("active", index === current);
    });
}

function showSlide(index) {
    current = index;
    slideImage.src = slides[index].img;
    slideImage.alt = slides[index].title;
    title.innerText = slides[index].title;
    updateMenu();
}

function nextSlide() {
    if (current < slides.length - 1) {
        showSlide(current + 1);
    }
}

function prevSlide() {
    if (current > 0) {
        showSlide(current - 1);
    }
}

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") nextSlide();
    if (event.key === "ArrowLeft") prevSlide();
});

showSlide(0);

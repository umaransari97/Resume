// Smooth Scroll Effect
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href'))
            .scrollIntoView({ behavior: 'smooth' });
    });
});

// Small greeting in console
console.log("Welcome to Umar Ansari's Resume Website");

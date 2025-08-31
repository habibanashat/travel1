const scrollRevealOption = {
    distance:"50px",
    origin: "bottom",
    duration :1000,
};

ScrollReveal().reveal(".header_container h1",{
    ...scrollRevealOption,
});

ScrollReveal().reveal(".header_form",{
    ...scrollRevealOption,
    delay:500,
});

ScrollReveal().reveal(".trending_container",{
    ...scrollRevealOption,
    delay:100,
});

ScrollReveal().reveal(".about_container",{
    ...scrollRevealOption,
    delay:200,
});

ScrollReveal().reveal(".how_container",{
    ...scrollRevealOption,
    delay:300,
});

ScrollReveal().reveal(".client_container",{
    ...scrollRevealOption,
    delay:400,
});

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navLink = document.querySelector('.nav_link');

hamburger.addEventListener('click', () => {
    navLink.classList.toggle('open');
});

console.log('habiba')




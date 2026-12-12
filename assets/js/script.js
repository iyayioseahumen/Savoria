const menuButton = document.querySelector('.menu-button');
const menuLinks = document.querySelector('.menu-links');
menuButton.addEventListener('click', () =>{
    menuButton.classList.toggle('active');
    menuLinks.classList.toggle('active');
})
const sections = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add('show');

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});
const galleryImages = document.querySelectorAll('.gallery-image img');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = document.querySelector('.lightbox-img');
const closeButton = document.querySelector('.lightbox-close');
    galleryImages.forEach((image) =>{
        image.addEventListener('click', () =>{
            lightbox.classList.add('active');
            lightboxImg.src = image.src;
            lightboxImg.alt = image.alt;
        })
    })
    closeButton.addEventListener('click', ()=>{
        lightbox.classList.remove('active');
    })
    lightbox.addEventListener('click', (event) =>{
        if(event.target === lightbox){
            lightbox.classList.remove('active');
        }
    })
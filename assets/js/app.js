document.addEventListener('DOMContentLoaded', ()=>{
    const servicesSlider = new Swiper('.services__slider', {
        slidesPerView: 3, 
        spaceBetween: 20,
        pagination: {
            el: '.services__nav',
        },
        navigation: {
            prevEl: '.ser-btn-prev',
            nextEl: '.ser-btn-next',
        }
    
    });
});
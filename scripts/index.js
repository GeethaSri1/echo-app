const swiper = new Swiper('.swiper', {
    slidesPerView: 3,     // Show 3 cards at a time
    spaceBetween: 15,     // Gap between cards
    loop: true,           // Infinite loop
    slidesPerGroup: 1,    // Move one card at a time
    autoplay: { delay: 10000 },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
});
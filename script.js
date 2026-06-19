const gallery = document.querySelector('.gallery');
const images = document.querySelectorAll('.gallery img');
let angle = 0;
const step = 360 / images.length;
images.forEach((img, i) => {
    const angleStep = i * step;
    img.style.transform = `rotateY(${angleStep}deg) translateZ(300px)`;
});
let autoRotate = 0;
function animateGallery() {
    autoRotate = (autoRotate + 0.25) % 360;
    gallery.style.transform = `rotateY(${autoRotate + angle}deg)`;
    requestAnimationFrame(animateGallery);
}
animateGallery();
document.getElementById('next').addEventListener('click', () => {
    angle -= step;
});
document.getElementById('prev').addEventListener('click', () => {
    angle += step;
});
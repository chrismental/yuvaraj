const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.onclick = () => {
    navLinks.classList.toggle('active');
};

window.addEventListener('scroll', () => {

    const progress = document.querySelector('.progress-bar');
    const scrollTop = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progress.style.width = (scrollTop / height) * 100 + "%";

    const topBtn = document.querySelector('.top-btn');

    if(scrollTop > 300){
        topBtn.style.display = 'block';
    }else{
        topBtn.style.display = 'none';
    }
});

document.querySelector('.top-btn').onclick = () => {
    window.scrollTo({top:0, behavior:'smooth'});
};

const counters = document.querySelectorAll('[data-count]');

counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute('data-count');
        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        }else{
            counter.innerText = target;
        }
    };

    updateCounter();
});

const testimonials = document.querySelectorAll('.testimonial');
let current = 0;

setInterval(() => {
    testimonials[current].classList.remove('active');
    current = (current + 1) % testimonials.length;
    testimonials[current].classList.add('active');
}, 3000);

document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Message Sent Successfully!');
    this.reset();
});

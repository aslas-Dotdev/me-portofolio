// ouverture et fermeture du menu

const navMenu = document.getElementById('nav-menu'),
navToggle = document.getElementById('nav-toggle'),
navClose = document.getElementById('nav-close');

/** ouvrir le menu */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
};

/**fermer le menu */
if(navClose){
    navClose.addEventListener('click', ()=>{
        navClose.classList.remove('show-menu')
    })
};


//retirer le menu mobile

const navLink = document.querySelectorAll('.nav--link, .nav--contact');
const linkAction = () =>{
    const navMenu = document.getElementById('nav-menu');
    //quand on click sur chaque lien du nav, on retire le menu
    navMenu.classList.remove('show-menu');
}
navLink.forEach(n => n.addEventListener('click', linkAction));


//le text circulaire

const homeText = document.getElementById('home-text'),
letters = homeText.textContent.trim().split(''),
angleStep = 360 / letters.length;

homeText.textContent = '';

letters.forEach((char, i) => {
    const span = document.createElement('span');
    span.textContent = char;
    span.style.transform = `rotate(${i * angleStep}deg)`;

    homeText.appendChild(span);
});

//home typed js
const typedHome = new Typed('#home-typed', {
    strings : ['Freelancer', 'Web Developper', 'Data Analyst', 'BI Developper'],
    typeSpeed : 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true,
});


//changer le style du heder

const scrollHeader = ()=>{
    const header = document.getElementById('header');

    this.scrollY >= 50 ? header.classList.add('scroll-header')
                       : header.classList.remove('scroll-header')

}

window.addEventListener('scroll', scrollHeader);

/**partie du swiper */

const swiperWork = new Swiper('.work--swiper', {
    //parametre
    loop: 'true',
    spaceBetween : 24,
    slidesPerview: 'auto',
    grabCursor : true,
    speed: 600,

    //pagination
    pagination:{
        el: '.swiper-pagination',
    },

    autoplay :{
delay: 3000,
disableOnInteraction : false,
    }
})
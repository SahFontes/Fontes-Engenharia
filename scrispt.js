// ==========================
// ANIMAÇÃO DOS NÚMEROS
// ==========================

const counters = document.querySelectorAll('.numero h3');

const animateCounter = (counter) => {

    const targetText = counter.innerText;

    const target = parseInt(targetText.replace(/\D/g, ''));

    let current = 0;

    const increment = target / 100;

    const updateCounter = () => {

        if(current < target){

            current += increment;

            counter.innerText =
                Math.ceil(current) +
                targetText.replace(/[0-9]/g, '');

            requestAnimationFrame(updateCounter);

        } else {

            counter.innerText = targetText;

        }
    };

    updateCounter();
};


// ==========================
// OBSERVER
// ==========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            animateCounter(
                entry.target.querySelector('h3')
            );

        }

    });

},{
    threshold:0.5
});

document
.querySelectorAll('.numero')
.forEach(numero=>{
    observer.observe(numero);
});


// ==========================
// HEADER SCROLL
// ==========================

window.addEventListener('scroll',()=>{

    const header =
    document.querySelector('header');

    if(window.scrollY > 100){

        header.style.background =
        "rgba(5,10,20,0.98)";

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,.3)";

    }

    else{

        header.style.background =
        "rgba(8,17,31,.95)";

        header.style.boxShadow =
        "none";

    }

});


// ==========================
// SCROLL REVEAL
// ==========================

const revealElements =
document.querySelectorAll(
'.card, .numero, .sobre-texto, .cta'
);

const revealObserver =
new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";

            entry.target.style.transform =
            "translateY(0)";

        }

    });

},{
    threshold:0.2
});

revealElements.forEach(el=>{

    el.style.opacity = "0";

    el.style.transform =
    "translateY(40px)";

    el.style.transition =
    "all .8s ease";

    revealObserver.observe(el);

});


// ==========================
// BOTÃO WHATSAPP
// ==========================

const whatsapp =
document.querySelector('.whatsapp');

if(whatsapp){

    whatsapp.addEventListener('mouseenter',()=>{

        whatsapp.style.boxShadow =
        "0 0 25px rgba(37,211,102,.7)";

    });

    whatsapp.addEventListener('mouseleave',()=>{

        whatsapp.style.boxShadow =
        "none";

    });

}


// ==========================
// SCROLL SUAVE MENU
// ==========================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

    anchor.addEventListener('click',function(e){

        e.preventDefault();

        const target =
        document.querySelector(
        this.getAttribute('href')
        );

        if(target){

            target.scrollIntoView({
                behavior:'smooth'
            });

        }

    });

});

// ======================
// DARK / LIGHT MODE
// ======================

const toggle =
document.getElementById('theme-toggle');

const body =
document.body;

if(localStorage.getItem('theme') === 'light'){

    body.classList.add('light-mode');

    toggle.innerHTML = '☀️';
}

toggle.addEventListener('click',()=>{

    body.classList.toggle('light-mode');

    if(body.classList.contains('light-mode')){

        localStorage.setItem('theme','light');

        toggle.innerHTML = '☀️';

    }

    else{

        localStorage.setItem('theme','dark');

        toggle.innerHTML = '🌙';

    }

});
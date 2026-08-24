// pegando o elemento HTML e fazendo o clone direto em uma constante
const cloneSlide = document.querySelector('.logos-slide').cloneNode(true);

// colocando o cloneSlide dentro do logos
document.querySelector('.logos').appendChild(cloneSlide);
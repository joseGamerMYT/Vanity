document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.querySelector('.menu-icon');
    const chatIcon = document.querySelector('.chat-icon');

    menuIcon.addEventListener('click', () => {
        console.log('Menú clicado');
    });

    chatIcon.addEventListener('click', () => {
        console.log('Chat clicado');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.querySelector('.menu-icon');
    const chatIcon = document.querySelector('.chat-icon');
    const profileCard = document.querySelector('.profile-card'); // Selecciona la tarjeta

    menuIcon.addEventListener('click', () => {
        profileCard.classList.toggle('minimized'); // Agrega o elimina la clase minimized
        console.log('Menú clicado, tarjeta minimizada/maximizada');
    });

    chatIcon.addEventListener('click', () => {
        console.log('Chat clicado');
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const toggleBioButton = document.getElementById('toggleBio');
    const bio = document.getElementById('bio');

    toggleBioButton.addEventListener('click', () => {
        bio.classList.toggle('active');
        if (bio.classList.contains('active')) {
            toggleBioButton.textContent = 'Ocultar Bio';
        } else {
            toggleBioButton.textContent = 'Mostrar Bio';
        }
    });
});

// Función para actualizar las estadísticas de Instagram (ejemplo)
async function updateInstagramStats() {
    // Reemplaza con tu lógica para obtener los datos de Instagram
    // (puedes usar una API de Instagram o una API de terceros)
    const instagramFollowers = Math.floor(Math.random() * 15000); // Datos de ejemplo

    document.getElementById('instagram-count').textContent = instagramFollowers;
}

// Función para actualizar las estadísticas de YouTube
async function updateYouTubeStats() {
    const youtubeSubscribers = Math.floor(Math.random() * 10000);

    document.getElementById('youtube-count').textContent = youtubeSubscribers;
}

async function updateTwitterStats() {
    const twitterFollowers = Math.floor(Math.random() * 9000); 

    document.getElementById('twitter-count').textContent = twitterFollowers;
}

async function updateFacebookStats() {

    const facebookFollowers = Math.floor(Math.random() * 13000); 
    document.getElementById('facebook-count').textContent = facebookFollowers;
}

updateInstagramStats();
updateYouTubeStats();
updateTwitterStats();
updateFacebookStats();

setInterval(() => {
    updateInstagramStats();
    updateYouTubeStats();
    updateTwitterStats();
    updateFacebookStats();
}, 300000);
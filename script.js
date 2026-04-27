// Selección de los elementos
const grid = document.getElementById('gallery-grid');
const addBtn = document.getElementById('add-btn');
const totalLikesSpan = document.getElementById('total-likes');

// Estado de la aplicación
let photos = JSON.parse(localStorage.getItem('myPhotos')) || [];

// Renderizado de la tarjeta
function renderGallery() {
    grid.innerHTML = '';
    let totalLikes = 0;

    photos.forEach((photo, index) => {
        totalLikes += photo.likes;
        
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.innerHTML = `
            <img src="${photo.url}" alt="${photo.title}">
            <div class="info"><h3>${photo.title}</h3></div>
            <div class="actions">
                <button onclick="likePhoto(${index})">❤ ${photo.likes}</button>
                <button onclick="deletePhoto(${index})">✖ Eliminar</button>
            </div>
        `;
        grid.appendChild(card);
    });

    totalLikesSpan.innerText = totalLikes;
    localStorage.setItem('myPhotos', JSON.stringify(photos));
}

// Agregar la foto 
addBtn.addEventListener('click', () => {
    const url = document.getElementById('img-url').value;
    const title = document.getElementById('img-title').value;

    if(url && title) {
        photos.push({ url, title, likes: 0 });
        renderGallery();
        document.getElementById('img-url').value = '';
        document.getElementById('img-title').value = '';
    } else {
        alert("Por favor completar ambos campos");
    }
});

// Incremento de los likes
window.likePhoto = (index) => {
    photos[index].likes++;
    renderGallery();
};

// Eliminar foto
window.deletePhoto = (index) => {
    photos.splice(index, 1);
    renderGallery();
};
renderGallery();
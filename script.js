// === ДАННЫЕ МЕНЮ ===
const menuData = [
    { 
        name: "Цезарь с курицей", 
        price: "390 ₽", 
        desc: "Классический салат с курицей, сухариками и соусом", 
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Crown_and_Greyhound%2C_Dulwich%2C_London_%285112135864%29.jpg/960px-Crown_and_Greyhound%2C_Dulwich%2C_London_%285112135864%29.jpg" 
    },
    { 
        name: "Суп-пюре грибной", 
        price: "260 ₽", 
        desc: "Нежный суп с белыми грибами и сливками", 
        img: "https://avatars.mds.yandex.net/i?id=9e9415a4aa7ead49a50d5beb0a088172_l-3986726-images-thumbs&n=13" 
    },
    { 
        name: "Бургер с говядиной", 
        price: "450 ₽", 
        desc: "Сочная котлета, сыр чеддер, соус BBQ, овощи", 
        img: "https://avatars.mds.yandex.net/i?id=7b641348f70e311c9a4282170d19065ca8499b50-5386849-images-thumbs&n=13" 
    },
    { 
        name: "Паста Карбонара", 
        price: "420 ₽", 
        desc: "Спагетти с беконом, пармезаном и яйцом", 
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Espaguetis_carbonara.jpg/1920px-Espaguetis_carbonara.jpg" 
    },
    { 
        name: "Пицца Маргарита", 
        price: "480 ₽", 
        desc: "Томатный соус, моцарелла, базилик", 
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Pizza_Margherita_stu_spivack.jpg/1280px-Pizza_Margherita_stu_spivack.jpg" 
    },
    { 
        name: "Чизкейк", 
        price: "250 ₽", 
        desc: "Нежный десерт с ягодным соусом", 
        img: "https://images.news.ru/2025/10/14/GhxBg56oEXKbY14niYdgO7iYpx1w8k2CaAR81Iac_780.png" 
    }
];

// === ОТРИСОВКА МЕНЮ ===
function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    
    menuData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'menu-card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" loading="lazy">
            <div class="card-content">
                <div class="dish-title">
                    <span>${item.name}</span>
                    <span class="price">${item.price}</span>
                </div>
                <div class="desc">${item.desc}</div>
            </div>
        `;
        menuGrid.appendChild(card);
    });
}

// === ГАЛЕРЕЯ ИНТЕРЬЕРА ===
const galleryImages = [
    "https://i.pinimg.com/originals/67/f9/33/67f93344b2433ae002f84c295c91c974.jpg?nii=t",
    "https://i.pinimg.com/originals/10/85/21/1085216e7d25a4b7656e2d4748ecf668.png?nii=t",
    "https://i.pinimg.com/originals/bc/af/9d/bcaf9d6185ef7d424317f7f98df8a8d2.jpg",
    "https://avatars.mds.yandex.net/i?id=c1b9b0e3168f0ec21957c464fc05a6eb_l-7018221-images-thumbs&n=13"
];

function renderGallery() {
    const galleryContainer = document.getElementById('galleryGrid');
    if (!galleryContainer) return;
    
    galleryImages.forEach(src => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.style.backgroundImage = `url('${src}')`;
        div.setAttribute('aria-label', 'Фото интерьера кафе');
        galleryContainer.appendChild(div);
    });
}

// === БРОНИРОВАНИЕ ===
function initBookingForm() {
    const reserveForm = document.getElementById('reserveForm');
    if (!reserveForm) return;
    
    const messageDiv = document.getElementById('formMessage');
    
    // Устанавливаем минимальную дату (сегодня)
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
    
    reserveForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const guests = document.getElementById('guests').value;
        const notes = document.getElementById('notes').value;
        
        // Валидация
        if (!name || !phone || !date || !time) {
            messageDiv.innerHTML = '<div class="error-msg">❌ Пожалуйста, заполните имя, телефон, дату и время!</div>';
            return;
        }
        
        if (phone.length < 10) {
            messageDiv.innerHTML = '<div class="error-msg">❌ Введите корректный номер телефона</div>';
            return;
        }
        
        // Имитация отправки на сервер
        const bookingData = {
            name: name,
            phone: phone,
            date: date,
            time: time,
            guests: guests,
            notes: notes
        };
        
        console.log('Отправка бронирования:', bookingData);
        
        // Показываем успешное сообщение
        messageDiv.innerHTML = `
            <div class="success">
                ✅ Спасибо, ${name}! Столик на ${guests} гостя(ей) забронирован на ${date} в ${time}.<br>
                Мы свяжемся с вами для подтверждения.
            </div>
        `;
        
        // Очищаем форму
        reserveForm.reset();
        
        // Убираем сообщение через 5 секунд
        setTimeout(() => {
            messageDiv.innerHTML = '';
        }, 5000);
    });
}

// === ПЛАВНЫЙ СКРОЛЛ ===
function initSmoothScroll() {
    // Для ссылок в навигации
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Для кнопки в hero
    const heroBtn = document.querySelector('.hero .btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// === ЗАГРУЗКА ВСЕГО ===
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    renderGallery();
    initBookingForm();
    initSmoothScroll();
});
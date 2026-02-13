// roster-script.js - ТОЛЬКО СВАЙПЫ НА МОБИЛЬНЫХ + ДЕВАЙСЫ

document.addEventListener('DOMContentLoaded', function() {
    // ========== ПРОВЕРКА НА МОБИЛЬНОЕ УСТРОЙСТВО ==========
    function isMobile() {
        return window.innerWidth <= 1000;
    }

    // Данные игроков с настройками и девайсами
    const players = [
        {
            nick: 'wh1testxr',
            name: 'Виталий Столяров',
            role: 'КАПИТАН',
            bio: 'Капитан команды. Тактический лидер и второй AWP.',
            photo: 'images/Whitestar.webp',
            config: 'https://cybershoke.net/ru/wh1testxr/config',
            faceit: 'https://www.faceit.com/ru/players/wh1testxr',
            setup: {
                resolution: '1024x768 stretched',
                sensitivity: '0.925',
                dpi: '800',
                viewmodel: 'fov 68 x 2.5 y -1 z -1.5',
                crosshair: 'Donk',
                mouse: 'Lamzu Maya X',
                keyboard: 'Drunkdeer A75 Pro',
                mousepad: 'SteelSeries QcK Heavy',
                headset: 'HyperX Cloud ll',
                monitor: 'ASUS ROG XG259CMS 24.5"'
            }
        },
        {
            nick: 'malce-',
            name: 'Илья Мальцев',
            role: 'СНАЙПЕР',
            bio: 'Основной AWP\'ер команды. Быстрая реакция и нестандартные позиции.',
            photo: 'images/malce.webp',
            config: 'https://cybershoke.net/ru/profile/76561199072322198/config',
            faceit: 'https://www.faceit.com/ru/players/malce-',
            setup: {
                resolution: '1280x1024',
                sensitivity: '1.4',
                dpi: '800',
                viewmodel: 'viewmodel_presetpos 2',
                crosshair: '-',
                mouse: 'VXE R1 SE+',
                keyboard: 'Ajazz 820k',
                mousepad: 'SteelSeries QcK Heavy',
                headset: 'ARDOR Temple Pro',
                monitor: 'RAZZ 200hz'
            }
        },
        {
            nick: 'oston',
            name: 'Владислав Мезин',
            role: 'ЛЮРКЕР',
            bio: 'Игрок поддержки. Создает пространство для тиммейтов и закрывает важные направления.',
            photo: 'images/Oston.webp',
            config: 'https://cybershoke.net/ru/profile/76561199059924388/config',
            faceit: 'https://www.faceit.com/ru/players/oston',
            setup: {
                resolution: '1280x960',
                sensitivity: '1.5',
                dpi: '400',
                viewmodel: 'viewmodel_presetpos 3',
                crosshair: 'm0NESY',
                mouse: 'Logitech G Pro X',
                keyboard: 'Razer Huntsman',
                mousepad: 'Logitech G640',
                headset: 'Astro A50',
                monitor: 'BenQ XL2540 240Hz'
            }
        },
        {
            nick: 'setqa',
            name: 'Виктор Королев',
            role: 'РИФЛЕР',
            bio: 'Универсал с отличной стрельбой и игровым интеллектом.',
            photo: 'images/Setqa.webp',
            config: 'hhttps://cybershoke.net/ru/profile/76561199858918603/config',
            faceit: 'https://www.faceit.com/ru/players/setqa',
            setup: {
                resolution: '1280x960 stretched',
                sensitivity: '0.6',
                dpi: '800',
                viewmodel: 'viewmodel_presetpos 1',
                crosshair: '-',
                mouse: 'LAMZU & FNATIC Thorn',
                keyboard: 'Dark Project KD83A',
                mousepad: 'Caplag',
                headset: 'HyperX Cloud lll',
                monitor: 'ASUS ROG XG259CMS 300hz 24.5"'
            }
        },
        {
            nick: 'Sip1z',
            name: 'Теодор Карманов',
            role: 'РИФЛЕР',
            bio: 'Ведущий рифлер команды. Известен своей агрессивной игрой на входах и стабильно высоким уроном.',
            photo: 'images/Sip1z.webp',
            config: 'https://cybershoke.net/ru/profile/76561199099722524/config',
            faceit: 'https://www.faceit.com/ru/players/Sip1z',
            setup: {
                resolution: '1280x960',
                sensitivity: '1.7',
                dpi: '400',
                viewmodel: 'viewmodel_presetpos 2',
                crosshair: 'donk',
                mouse: 'Logitech G102',
                keyboard: 'Smartbuy SBK-333U-W',
                mousepad: 'A4TECH X7',
                headset: 'Logitech G435',
                monitor: 'Thunderobot F27H144F 27"'
            }
        }
    ];

    // Элементы DOM
    const playerPhoto = document.getElementById('p-img');
    const playerRole = document.getElementById('p-role');
    const playerNick = document.getElementById('p-nick');
    const playerBio = document.getElementById('p-bio');
    const setupGrid = document.getElementById('setup-grid');
    const peripheralGrid = document.getElementById('peripheral-grid');
    
    // Текущий выбранный игрок
    let currentIndex = 0;
    let startTouchX = 0;
    let endTouchX = 0;
    
    // Функция обновления настроек
    function updateSetup(setup) {
        if (!setupGrid || !peripheralGrid) return;
        
        // Обновляем игровые настройки
        setupGrid.innerHTML = `
            <div class="setup-item">
                <span class="setup-item-label"><i class="fas fa-display"></i> Разрешение</span>
                <span class="setup-item-value resolution">${setup.resolution}</span>
            </div>
            <div class="setup-item">
                <span class="setup-item-label"><i class="fas fa-crosshairs"></i> Чувствительность</span>
                <span class="setup-item-value sensitivity">${setup.sensitivity} / ${setup.dpi} DPI</span>
            </div>
            <div class="setup-item">
                <span class="setup-item-label"><i class="fas fa-eye"></i> Viewmodel</span>
                <span class="setup-item-value">${setup.viewmodel}</span>
            </div>
            <div class="setup-item">
                <span class="setup-item-label"><i class="fas fa-target"></i> Crosshair</span>
                <span class="setup-item-value crosshair">${setup.crosshair}</span>
            </div>
        `;
        
        // Обновляем периферию
        peripheralGrid.innerHTML = `
            <div class="peripheral-item">
                <span class="peripheral-label"><i class="fas fa-mouse"></i> Мышь</span>
                <span class="peripheral-value">${setup.mouse}</span>
            </div>
            <div class="peripheral-item">
                <span class="peripheral-label"><i class="fas fa-keyboard"></i> Клава</span>
                <span class="peripheral-value">${setup.keyboard}</span>
            </div>
            <div class="peripheral-item">
                <span class="peripheral-label"><i class="fas fa-mouse-pointer"></i> Коврик</span>
                <span class="peripheral-value">${setup.mousepad}</span>
            </div>
            <div class="peripheral-item">
                <span class="peripheral-label"><i class="fas fa-headphones"></i> Гарнитура</span>
                <span class="peripheral-value">${setup.headset}</span>
            </div>
            <div class="peripheral-item">
                <span class="peripheral-label"><i class="fas fa-tv"></i> Монитор</span>
                <span class="peripheral-value">${setup.monitor}</span>
            </div>
        `;
    }
    
    // Функция обновления контента
    function updatePlayerContent(index) {
        const player = players[index];
        
        // Обновляем фото
        if (playerPhoto) {
            playerPhoto.src = player.photo;
            playerPhoto.alt = `Фото ${player.nick}`;
        }
        
        // Обновляем текстовую информацию
        if (playerRole) playerRole.textContent = player.role;
        
        if (playerNick) {
            // Получаем текущие ссылки
            const configLink = document.querySelector('.config-download');
            const faceitLink = document.querySelector('.faceit-link');
            
            // Сохраняем HTML иконок
            const configHTML = configLink ? configLink.outerHTML : '';
            const faceitHTML = faceitLink ? faceitLink.outerHTML : '';
            
            // Обновляем ник с иконками
            playerNick.innerHTML = `${player.nick} ${configHTML} ${faceitHTML}`;
        }
        
        if (playerBio) playerBio.textContent = player.bio;
        
        // Обновляем ссылки
        const configLink = document.querySelector('.config-download');
        const faceitLink = document.querySelector('.faceit-link');
        
        if (configLink) {
            configLink.href = player.config;
            configLink.removeAttribute('download');
            configLink.setAttribute('target', '_blank');
            configLink.setAttribute('rel', 'noopener noreferrer');
        }
        
        if (faceitLink) {
            faceitLink.href = player.faceit;
        }
        
        // Обновляем настройки и девайсы
        if (player.setup) {
            updateSetup(player.setup);
        }
        
        // Обновляем активный класс в списке (только для десктопа)
        if (!isMobile()) {
            const playerNavItems = document.querySelectorAll('.player-nav-item');
            playerNavItems.forEach((item, i) => {
                if (i === index) {
                    item.classList.add('active');
                } else {
                    item.classList.remove('active');
                }
            });
        }
    }
    
    // ========== СВАЙПЫ ДЛЯ МОБИЛЬНЫХ ==========
    const detailsColumn = document.querySelector('.player-details-column');
    
    if (detailsColumn) {
        
        // Начало касания
        detailsColumn.addEventListener('touchstart', function(e) {
            if (!isMobile()) return;
            startTouchX = e.changedTouches[0].screenX;
        }, { passive: true });
        
        // Конец касания
        detailsColumn.addEventListener('touchend', function(e) {
            if (!isMobile()) return;
            endTouchX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
        
        // Обработка свайпа
        function handleSwipe() {
            const minSwipeDistance = 50;
            const swipeDistance = endTouchX - startTouchX;
            
            if (Math.abs(swipeDistance) < minSwipeDistance) return;
            
            if (swipeDistance > 0) {
                // Свайп вправо - предыдущий игрок
                currentIndex = (currentIndex - 1 + players.length) % players.length;
                updatePlayerContent(currentIndex);
                showSwipeFeedback('right');
            } else {
                // Свайп влево - следующий игрок
                currentIndex = (currentIndex + 1) % players.length;
                updatePlayerContent(currentIndex);
                showSwipeFeedback('left');
            }
        }
        
        // Визуальная обратная связь
        function showSwipeFeedback(direction) {
            const feedback = document.createElement('div');
            feedback.className = 'swipe-feedback';
            feedback.textContent = direction === 'left' ? '→' : '←';
            feedback.style.cssText = `
                position: absolute;
                top: 50%;
                ${direction === 'left' ? 'right: 20px;' : 'left: 20px;'}
                transform: translateY(-50%);
                background: rgba(118, 255, 3, 0.25);
                color: #76ff03;
                font-size: 2.2rem;
                width: 60px;
                height: 60px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                border: 2px solid #76ff03;
                animation: swipeFade 0.4s ease forwards;
                z-index: 100;
                pointer-events: none;
                backdrop-filter: blur(2px);
                font-weight: bold;
                box-shadow: 0 0 20px rgba(118, 255, 3, 0.3);
            `;
            
            detailsColumn.appendChild(feedback);
            
            setTimeout(() => {
                if (feedback.parentNode) {
                    feedback.parentNode.removeChild(feedback);
                }
            }, 400);
        }
    }
    
    // Добавляем анимацию для свайпа
    const style = document.createElement('style');
    style.textContent = `
        @keyframes swipeFade {
            0% { opacity: 0; transform: translateY(-50%) scale(0.5); }
            50% { opacity: 1; transform: translateY(-50%) scale(1.1); }
            100% { opacity: 0; transform: translateY(-50%) scale(1.5); }
        }
    `;
    document.head.appendChild(style);
    
    // На десктопе оставляем клики по списку
    if (!isMobile()) {
        const playerNavItems = document.querySelectorAll('.player-nav-item');
        playerNavItems.forEach((item, index) => {
            item.addEventListener('click', function() {
                currentIndex = index;
                updatePlayerContent(currentIndex);
            });
        });
    }
    
    // Инициализация
    const initialConfigLink = document.querySelector('.config-download');
    if (initialConfigLink) {
        initialConfigLink.removeAttribute('download');
        initialConfigLink.setAttribute('target', '_blank');
        initialConfigLink.setAttribute('rel', 'noopener noreferrer');
    }
    
    // Начальное обновление контента
    updatePlayerContent(0);

});



// =========================================================================
// 1. НОВОГОДНИЙ СНЕГ НА САЙТЕ
// =========================================================================
(function() {
    function initSnow() {
        const snowContainer = document.createElement('div');
        snowContainer.id = 'new-year-snow';
        snowContainer.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999;overflow:hidden;';
        document.body.appendChild(snowContainer);

        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes snowfall {
                0% { transform: translateY(-10vh) translateX(0) rotate(0deg); opacity: 1; }
                50% { transform: translateY(50vh) translateX(15px) rotate(180deg); }
                100% { transform: translateY(105vh) translateX(-15px) rotate(360deg); opacity: 0.3; }
            }
            .snowflake-item {
                position: absolute;
                top: -30px;
                color: #ffffff;
                user-select: none;
                text-shadow: 0 0 5px rgba(52, 152, 219, 0.8), 0 0 2px rgba(0, 0, 0, 0.5);
                animation-name: snowfall;
                animation-timing-function: linear;
                animation-iteration-count: infinite;
            }
        `;
        document.head.appendChild(style);

        const flakesCount = window.innerWidth < 768 ? 25 : 45;
        const symbols = ['❄', '❅', '❆', '•'];

        for (let i = 0; i < flakesCount; i++) {
            const flake = document.createElement('div');
            flake.className = 'snowflake-item';
            flake.innerText = symbols[Math.floor(Math.random() * symbols.length)];

            const size = Math.random() * 14 + 10;
            const left = Math.random() * 100;
            const duration = Math.random() * 7 + 6;
            const delay = Math.random() * 10;

            flake.style.left = left + 'vw';
            flake.style.fontSize = size + 'px';
            flake.style.opacity = (Math.random() * 0.6 + 0.4).toFixed(2);
            flake.style.animationDuration = duration + 's';
            flake.style.animationDelay = '-' + delay + 's';

            snowContainer.appendChild(flake);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initSnow);
    } else {
        initSnow();
    }
})();

// =========================================================================
// 2. НОВОГОДНИЙ ДИЗАЙН: ШАПКА САНТЫ НА ЛОГОТИП И ХВОЙНО-ЗОЛОТЫЕ КНОПКИ
// =========================================================================
(function() {
    function applyNewYearStyle() {
        const nyStyle = document.createElement('style');
        nyStyle.innerHTML = `
            .ny-logo-wrapper {
                position: relative;
                display: inline-flex;
                align-items: center;
            }
            .ny-santa-hat {
                position: absolute;
                top: -11px;
                left: -9px;
                width: 28px;
                height: 28px;
                transform: rotate(-18deg);
                pointer-events: none;
                z-index: 5;
                filter: drop-shadow(0 2px 3px rgba(0,0,0,0.45));
            }
            .btn-buy,
            .modal-content .btn {
                background: linear-gradient(135deg, #0b3d20 0%, #166534 55%, #0f5132 100%) !important;
                border: 1.5px solid #f1c40f !important;
                color: #ffffff !important;
                box-shadow: 0 3px 8px rgba(11, 61, 32, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.2) !important;
                transition: all 0.2s ease !important;
            }
            .btn-buy:hover,
            .modal-content .btn:hover {
                background: linear-gradient(135deg, #14532d 0%, #15803d 55%, #166534 100%) !important;
                border-color: #ffe066 !important;
                box-shadow: 0 4px 12px rgba(241, 196, 15, 0.45) !important;
                transform: translateY(-1px);
            }
            .btn-buy:active,
            .modal-content .btn:active {
                transform: scale(0.98);
            }
        `;
        document.head.appendChild(nyStyle);

        const logoIcon = document.querySelector('.logo-icon');
        if (logoIcon && !logoIcon.parentElement.classList.contains('ny-logo-wrapper')) {
            const wrapper = document.createElement('span');
            wrapper.className = 'ny-logo-wrapper';
            logoIcon.parentNode.insertBefore(wrapper, logoIcon);
            wrapper.appendChild(logoIcon);

            const hatSvg = document.createElement('span');
            hatSvg.className = 'ny-santa-hat';
            hatSvg.innerHTML = `
                <svg viewBox="0 0 64 64" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 44 C14 22, 34 10, 52 16 C46 22, 44 30, 48 44 Z" fill="#d62828" stroke="#9b1b1b" stroke-width="1.5"/>
                    <path d="M48 15 C55 16, 59 22, 56 28 C53 26, 49 23, 47 21 Z" fill="#b91c1c"/>
                    <circle cx="56" cy="29" r="5.5" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>
                    <rect x="8" y="41" width="44" height="10" rx="5" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
                </svg>
            `;
            wrapper.appendChild(hatSvg);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyNewYearStyle);
    } else {
        applyNewYearStyle();
    }
})();

// =========================================================================
// 3. ОБНОВЛЕНИЕ ЦЕН, ЯЧЕЕК ЭКРАНОВ И УМНОГО ПЕРЕСЧЕТА ОПТА В КОРЗИНЕ
// =========================================================================
(function() {
    const NEW_PRICES = {
        ekranSmallMesh: 190,           // Экран 1х1м: ячейки 14, 16, 18 мм (розница)
        ekranSmallMeshWholesale: 120,  // Экран 1х1м: ячейки 14, 16, 18 мм (опт от 20 шт)
        ekranStandardMesh: 150,        // Экран 1х1м: ячейки 20 - 45 мм (розница)
        ekranStandardWholesale: 90,    // Экран 1х1м: ячейки 20 - 45 мм (опт от 20 шт)
        ekranWholesaleQty: 20,

        donkaPrice: 120,               // Снасть донная "Гума" / "Резинка" (id: 8)
        donkaWholesale: 80,            // Опт на донную снасть от 20 шт

        dorojkaProfiPrice: 150,        // Сеть дорожка "Профі" / "Профи" (id: 5)
        dorojkaProfiWholesale: 90      // Опт на дорожку "Профи" от 20 шт
    };

    const SMALL_MESHES = ['14мм', '16мм', '18мм'];

    function isSmallMesh(mesh) {
        return SMALL_MESHES.includes(mesh);
    }

    function getEkranPriceByMesh(mesh) {
        return isSmallMesh(mesh)
            ? NEW_PRICES.ekranSmallMesh
            : NEW_PRICES.ekranStandardMesh;
    }

    function getEkranWholesaleByMesh(mesh) {
        return isSmallMesh(mesh)
            ? NEW_PRICES.ekranSmallMeshWholesale
            : NEW_PRICES.ekranStandardWholesale;
    }

    function applyCatalogUpdates() {
        const isRu = document.documentElement.lang === 'ru';

        // 1. Обновляем данные товаров в productsData
        if (typeof productsData !== 'undefined') {
            if (productsData[3]) {
                productsData[3].price = NEW_PRICES.ekranStandardMesh;
                productsData[3].wholesalePrice = NEW_PRICES.ekranStandardWholesale;
                productsData[3].wholesaleQty = NEW_PRICES.ekranWholesaleQty;
            }
            if (productsData[5]) {
                productsData[5].price = NEW_PRICES.dorojkaProfiPrice;
                productsData[5].wholesalePrice = NEW_PRICES.dorojkaProfiWholesale;
            }
            if (productsData[8]) {
                productsData[8].price = NEW_PRICES.donkaPrice;
                productsData[8].wholesalePrice = NEW_PRICES.donkaWholesale;
            }
        }

        // 2. Экран (id: 3) — убираем ячейку 50мм, гарантируем наличие 45мм, обновляем подпись и живую цену
        const ekranCard = document.querySelector('.product-card[data-id="3"]');
        const ekranSelect = document.getElementById('mesh-select-3');
        const defaultWholesaleText = isRu
            ? `(опт: ${NEW_PRICES.ekranStandardWholesale} / ${NEW_PRICES.ekranSmallMeshWholesale} грн от 20шт)`
            : `(опт: ${NEW_PRICES.ekranStandardWholesale} / ${NEW_PRICES.ekranSmallMeshWholesale} грн від 20шт)`;

        if (ekranSelect) {
            let has45 = false;
            Array.from(ekranSelect.options).forEach(opt => {
                if (opt.value.includes('50')) opt.remove();
                if (opt.value.includes('45')) has45 = true;
            });

            if (!has45) {
                const opt45 = document.createElement('option');
                opt45.value = '45мм';
                opt45.textContent = '45 мм';
                ekranSelect.appendChild(opt45);
            }

            ekranSelect.addEventListener('change', function() {
                if (!ekranCard) return;
                const priceEl = ekranCard.querySelector('.price');

                if (isSmallMesh(this.value)) {
                    const wt = isRu
                        ? `(опт: ${NEW_PRICES.ekranSmallMeshWholesale} грн от 20шт)`
                        : `(опт: ${NEW_PRICES.ekranSmallMeshWholesale} грн від 20шт)`;
                    priceEl.innerHTML = `${NEW_PRICES.ekranSmallMesh} грн <span class="wholesale-info">${wt}</span>`;
                    ekranCard.setAttribute('data-price', NEW_PRICES.ekranSmallMesh);
                } else if (
                    this.value !== 'Не обрано' &&
                    this.value !== 'Не обрана' &&
                    this.value !== 'Не выбрано' &&
                    this.value !== 'Не выбрана'
                ) {
                    const wt = isRu
                        ? `(опт: ${NEW_PRICES.ekranStandardWholesale} грн от 20шт)`
                        : `(опт: ${NEW_PRICES.ekranStandardWholesale} грн від 20шт)`;
                    priceEl.innerHTML = `${NEW_PRICES.ekranStandardMesh} грн <span class="wholesale-info">${wt}</span>`;
                    ekranCard.setAttribute('data-price', NEW_PRICES.ekranStandardMesh);
                } else {
                    priceEl.innerHTML = `${NEW_PRICES.ekranStandardMesh}–${NEW_PRICES.ekranSmallMesh} грн <span class="wholesale-info">${defaultWholesaleText}</span>`;
                }
            });
        }

        if (ekranCard) {
            const specsEl = ekranCard.querySelector('.specs');
            if (specsEl) {
                specsEl.innerText = isRu
                    ? 'Леска: 0.18 мм | Ячейка: 14 мм - 45 мм'
                    : 'Волосінь: 0.18 мм | Вічко: 14 мм - 45 мм';
            }
            const priceEl = ekranCard.querySelector('.price');
            if (priceEl) {
                priceEl.innerHTML = `${NEW_PRICES.ekranStandardMesh}–${NEW_PRICES.ekranSmallMesh} грн <span class="wholesale-info">${defaultWholesaleText}</span>`;
            }
            ekranCard.setAttribute('data-price', NEW_PRICES.ekranStandardMesh);
        }

        // Обновляем описание в модалке экрана (details-modal-3)
        const ekranModal = document.getElementById('details-modal-3');
        if (ekranModal) {
            ekranModal.innerHTML = ekranModal.innerHTML
                .replace(/50\s*мм/g, '45 мм')
                .replace(
                    /130\s*грн/g,
                    isRu
                        ? `${NEW_PRICES.ekranStandardMesh} грн (ячейка 20–45 мм) / ${NEW_PRICES.ekranSmallMesh} грн (ячейка 14–18 мм)`
                        : `${NEW_PRICES.ekranStandardMesh} грн (вічко 20–45 мм) / ${NEW_PRICES.ekranSmallMesh} грн (вічко 14–18 мм)`
                )
                .replace(
                    /90\s*грн/g,
                    isRu
                        ? `${NEW_PRICES.ekranStandardWholesale} грн (ячейка 20–45 мм) / ${NEW_PRICES.ekranSmallMeshWholesale} грн (ячейка 14–18 мм)`
                        : `${NEW_PRICES.ekranStandardWholesale} грн (вічко 20–45 мм) / ${NEW_PRICES.ekranSmallMeshWholesale} грн (вічко 14–18 мм)`
                );
        }

        // 3. Сеть дорожка «Профи» (id: 5) — 150 грн
        const dorojkaCard = document.querySelector('.product-card[data-id="5"]');
        if (dorojkaCard) {
            const priceEl = dorojkaCard.querySelector('.price');
            const wholesaleText = isRu
                ? `(опт: ${NEW_PRICES.dorojkaProfiWholesale} грн от 20шт)`
                : `(опт: ${NEW_PRICES.dorojkaProfiWholesale} грн від 20шт)`;
            if (priceEl) {
                priceEl.innerHTML = `${NEW_PRICES.dorojkaProfiPrice} грн <span class="wholesale-info">${wholesaleText}</span>`;
            }
            dorojkaCard.setAttribute('data-price', NEW_PRICES.dorojkaProfiPrice);
        }
        const dorojkaModal = document.getElementById('details-modal-5');
        if (dorojkaModal) {
            dorojkaModal.innerHTML = dorojkaModal.innerHTML.replace(/140\s*грн/g, `${NEW_PRICES.dorojkaProfiPrice} грн`);
        }

        // 4. Снасть донная «Гума» / «Резинка» (id: 8) — 120 грн
        const donkaCard = document.querySelector('.product-card[data-id="8"]');
        if (donkaCard) {
            const priceEl = donkaCard.querySelector('.price');
            const wholesaleText = isRu
                ? `(опт: ${NEW_PRICES.donkaWholesale} грн от 20шт)`
                : `(опт: ${NEW_PRICES.donkaWholesale} грн від 20шт)`;
            if (priceEl) {
                priceEl.innerHTML = `${NEW_PRICES.donkaPrice} грн <span class="wholesale-info">${wholesaleText}</span>`;
            }
            donkaCard.setAttribute('data-price', NEW_PRICES.donkaPrice);
        }
        const donkaModal = document.getElementById('details-modal-8');
        if (donkaModal) {
            donkaModal.innerHTML = donkaModal.innerHTML.replace(/110\s*грн/g, `${NEW_PRICES.donkaPrice} грн`);
        }
    }

    // 5. Единая функция расчета актуальной цены позиции (розница / опт)
    function getItemActualPrice(item) {
        const original = productsData[item.id];
        if (item.id === 3 && item.mesh) {
            if (item.quantity >= NEW_PRICES.ekranWholesaleQty) {
                return getEkranWholesaleByMesh(item.mesh);
            }
            return getEkranPriceByMesh(item.mesh);
        }
        if (original && original.isWholesale && item.quantity >= original.wholesaleQty) {
            return original.wholesalePrice;
        }
        return item.price || (original ? original.price : 0);
    }

    // Переопределяем функции корзины для корректного пересчета
    window.addToCart = function(productId) {
        const isRu = document.documentElement.lang === 'ru';
        const product = productsData[productId];
        if (!product) return;

        let selectedMesh = '';
        const meshSelect = document.getElementById(`mesh-select-${productId}`);
        if (meshSelect) {
            selectedMesh = meshSelect.value;
            if (
                selectedMesh === 'Не обрано' ||
                selectedMesh === 'Не обрана' ||
                selectedMesh === 'Не выбрано' ||
                selectedMesh === 'Не выбрана' ||
                selectedMesh === 'Обрати розмір...' ||
                selectedMesh === 'Выбрать размер...'
            ) {
                showAlertModal(
                    isRu ? 'Пожалуйста, выберите размер ячейки!' : 'Будь ласка, оберіть розмір вічка!',
                    isRu ? 'Внимание' : 'Увага',
                    '⚠️',
                    true
                );
                return;
            }
        }

        const itemPrice = (productId === 3 && selectedMesh)
            ? getEkranPriceByMesh(selectedMesh)
            : product.price;

        const existingItem = cart.find(item => item.id === productId && item.mesh === selectedMesh);
        if (existingItem) {
            existingItem.quantity += 1;
            existingItem.price = itemPrice;
        } else {
            cart.push({
                id: productId,
                name: product.name,
                price: itemPrice,
                mesh: selectedMesh,
                quantity: 1
            });
        }

        updateCartCount();
        showAlertModal(
            isRu ? 'Товар добавлен в корзину' : 'Товар додано в кошик',
            isRu ? 'Корзина' : 'Кошик',
            '🛒'
        );
    };

    window.getCartTotal = function() {
        return cart.reduce((sum, item) => sum + getItemActualPrice(item) * item.quantity, 0);
    };

    window.updateCartUI = function() {
        const isRu = document.documentElement.lang === 'ru';
        const container = document.getElementById('cart-items');
        const totalContainer = document.getElementById('cart-total-price');

        if (cart.length === 0) {
            container.innerHTML = `<p>${isRu ? 'Корзина пока пуста' : 'Кошик поки порожній'}</p>`;
            totalContainer.innerText = '0';
            return;
        }

        container.innerHTML = '';
        let totalSum = 0;

        cart.forEach((item, index) => {
            const currentPrice = getItemActualPrice(item);
            const sum = currentPrice * item.quantity;
            totalSum += sum;

            const meshLabel = isRu ? 'Ячейка' : 'Вічко';
            const nameText = item.mesh ? `${item.name} (${meshLabel}: ${item.mesh})` : item.name;
            const original = productsData[item.id];
            const isOptApplied = original && original.isWholesale && item.quantity >= original.wholesaleQty;

            container.innerHTML += `
                <div class="cart-item-row">
                    <div>
                        <strong>${nameText}</strong><br>
                        <div class="cart-qty-controls">
                            <button type="button" class="qty-btn" onclick="changeQuantity(${index}, -1)">-</button>
                            <span class="qty-val">${item.quantity}</span>
                            <button type="button" class="qty-btn" onclick="changeQuantity(${index}, 1)">+</button>
                        </div>
                        <small>${currentPrice} грн${isOptApplied ? ' (опт)' : ''}</small>
                    </div>
                    <div style="text-align: right;">
                        <span style="font-weight: bold; display: block;">${sum} грн</span>
                        <button type="button" style="color:red; background:none; border:none; cursor:pointer;" onclick="removeFromCart(${index})">&times;</button>
                    </div>
                </div>
            `;
        });

        totalContainer.innerText = totalSum;
    };

    window.sendOrder = function(event) {
        event.preventDefault();
        if (cart.length === 0) return;
        const isRu = document.documentElement.lang === 'ru';

        const totalSumVal = getCartTotal();
        if (totalSumVal < 500) {
            const diff = 500 - totalSumVal;
            showAlertModal(
                isRu
                    ? `Минимальная сумма заказа составляет 500 грн. Добавьте товаров еще на ${diff} грн.`
                    : `Мінімальна сума замовлення становить 500 грн. Додайте товарів ще на ${diff} грн.`,
                isRu ? 'Минимальный заказ' : 'Мінімальне замовлення',
                '⚠️',
                true
            );
            return;
        }

        const submitBtn = document.getElementById('submit-order-btn');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = isRu ? 'Отправка...' : 'Відправка...';
        submitBtn.disabled = true;

        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        const delivery = document.getElementById('customer-delivery').value;

        let itemsList = '';
        let totalSum = 0;

        cart.forEach(item => {
            const currentPrice = getItemActualPrice(item);
            const sum = currentPrice * item.quantity;
            totalSum += sum;
            const meshInfo = item.mesh ? ` (${item.mesh})` : '';
            itemsList += `• ${item.name}${meshInfo} — ${item.quantity} шт. х ${currentPrice} грн = ${sum} грн\n`;
        });

        const templateParams = {
            customer_name: name,
            customer_phone: phone,
            customer_delivery: delivery,
            order_items: itemsList,
            total_price: totalSum + ' грн'
        };

        emailjs.send('service_4tsjk8e', 'template_fka3fum', templateParams)
            .then(function() {
                cart = [];
                updateCartCount();
                toggleCart();
                document.getElementById('order-form').reset();
                showAlertModal(
                    isRu
                        ? 'Заказ успешно оформлен! Мы свяжемся с вами в ближайшее время.'
                        : "Замовлення успішно оформлено! Ми зв'яжемося з вами найближчим часом.",
                    isRu ? 'Заказ принят' : 'Замовлення прийнято',
                    '🎉'
                );
            }, function(error) {
                showAlertModal(
                    isRu
                        ? 'Ошибка при отправке заказа. Попробуйте еще раз или позвоните нам по номеру +38 (050) 043-05-96.'
                        : 'Помилка при відправці замовлення. Спробуйте ще раз або зателефонуйте нам за номером +38 (050) 043-05-96.',
                    isRu ? 'Ошибка' : 'Помилка',
                    '❌',
                    true
                );
                console.error('EmailJS Error:', error);
            })
            .finally(function() {
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', applyCatalogUpdates);
    } else {
        applyCatalogUpdates();
    }
})();

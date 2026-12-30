document.addEventListener('DOMContentLoaded', async () => {
    let data = {};
    try {
        const response = await fetch('product.json');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        data = await response.json();
    } catch (e) {
        data = {
        baseTypes: [
            { id: 'landing', title: 'Лендинг', desc: 'Одностраничный сайт для презентации продукта или услуги', price: 30000 },
            { id: 'corporate', title: 'Корпоративный сайт', desc: 'Многостраничный сайт для компании с каталогом услуг', price: 80000 },
            { id: 'shop', title: 'Интернет-магазин', desc: 'Каталог товаров, корзина, оплата и личный кабинет', price: 150000 }
        ],
        extras: [
            { id: 'seo', title: 'SEO-продвижение', desc: 'Оптимизация под поисковые системы', price: 25000 },
            { id: 'crm', title: 'Интеграция с CRM', desc: 'Подключение к вашей системе управления', price: 20000 },
            { id: 'design', title: 'Индивидуальный дизайн', desc: 'Уникальный макет под ваш бренд', price: 40000 },
            { id: 'support', title: 'Техподдержка 3 мес.', desc: 'Обновления, правки и консультации', price: 15000 }
        ]
        };
    }

let selectedBase = null;
let selectedExtras = new Set();
let currentStep = 1;

const track = document.getElementById('stepsTrack');
const btnBack = document.getElementById('btnBack');
const btnNext = document.getElementById('btnNext');
const btnTelegram = document.getElementById('btnTelegram');
const btnCall = document.getElementById('btnCall');
const bottomBar = document.querySelector('.bottom-bar');
const step2 = document.querySelector('.step[data-step="2"]');
let helpModal = null;

function renderCards(containerId, items, isBase = false) {
    const container = document.getElementById(containerId);
    if (!container) return;
        container.innerHTML = '';

        items.forEach(item => {
            const card = document.createElement('div');
            card.className = 'card';
            card.dataset.id = item.id;
            card.innerHTML = `
            <div class="flexxs">
                <div class="btnHelper">
                    <div class="card-title">${item.title}</div>
                    <button class="card-help" type="button" aria-label="Описание услуги">?</button>
                </div>
                <div class="card-desc">${item.desc}</div>
                <div class="card-price">${item.price.toLocaleString()}₽</div>
            </div>
            `;

            card.addEventListener('click', () => toggleItem(card, item, isBase));

            const helpBtn = card.querySelector('.card-help');
            helpBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            openHelpModal(item);
            });

            container.appendChild(card);
    });
}

function toggleItem(card, item, isBase) {
    if (isBase) {
        document.querySelectorAll('#base-types .card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        selectedBase = item;
    } else {
        if (selectedExtras.has(item)) {
        selectedExtras.delete(item);
        card.classList.remove('active');
        } else {
        selectedExtras.add(item);
        card.classList.add('active');
        }
    }
    updateTotal();
    updateButtons();
}

function updateTotal() {
    let total = 0;
    if (selectedBase) total += selectedBase.price;
    selectedExtras.forEach(extra => total += extra.price);
    const totalEl = document.getElementById('cena');
    if (totalEl) totalEl.textContent = total.toLocaleString();
}

function updateButtons() {
    if (currentStep === 1) {
        btnNext.disabled = !selectedBase;
        btnBack.disabled = true;
    } else {
        btnNext.disabled = true;
        btnBack.disabled = false;
    }
}

function goToStep(step) {
    currentStep = step;
    track.style.transform = step === 2 ? 'translateX(-50%)' : 'translateX(0)';

    if (step === 2) {
    bottomBar.classList.add('step-2-active');
    step2.classList.add('visible');
    } else {
    bottomBar.classList.remove('step-2-active');
    }

    updateButtons();
}

btnNext.addEventListener('click', () => {
    if (currentStep === 1 && selectedBase) {
    goToStep(2);
    }
});

btnBack.addEventListener('click', () => {
    if (currentStep === 2) {
    goToStep(1);
    }
});

btnTelegram.addEventListener('click', () => {
    const total = document.getElementById('cena').textContent;
    const text = encodeURIComponent(
    `Здравствуйте! Хочу заказать сайт.\nТип: ${selectedBase ? selectedBase.title : '—'}\n` +
    `Дополнительно: ${selectedExtras.size ? [...selectedExtras].map(e => e.title).join(', ') : 'нет'}\n` +
    `Примерная стоимость: ${total} ₽`
    );
    window.open(`https://t.me/your_username?text=${text}`, '_blank');
});

btnCall.addEventListener('click', () => {
    window.location.href = 'tel:+7(988)-189-28-38';
});

renderCards('base-types', data.baseTypes, true);
renderCards('extras', data.extras, false);
updateTotal();
updateButtons();

const observer = new MutationObserver(() => {
    if (step2.classList.contains('visible')) {
    step2.querySelectorAll('.card').forEach(card => {
        card.style.animation = 'none';
        card.offsetHeight;
        card.style.animation = '';
    });
    observer.disconnect();
    }
});
observer.observe(step2, { attributes: true, attributeFilter: ['class'] });


function createHelpModal() {
    if (helpModal) return helpModal;

    helpModal = document.createElement('div');
    helpModal.className = 'help-modal';
    helpModal.innerHTML = `
        <div class="help-modal__overlay"></div>
        <div class="help-modal__box" role="dialog" aria-modal="true">
        <button class="help-modal__close" type="button" aria-label="Закрыть">×</button>
        <h3 class="help-modal__title"></h3>
        <img src="" class="htlpIMAGA"></img>
        <div class="modalkaDes"><p class="help-modal__desc"></p></div>
        </div>
    `;
    document.body.appendChild(helpModal);

    helpModal.querySelector('.help-modal__overlay').addEventListener('click', closeHelpModal);
    helpModal.querySelector('.help-modal__close').addEventListener('click', closeHelpModal);

    return helpModal;
}

function openHelpModal(item) {
    const modal = createHelpModal();
    modal.querySelector('.help-modal__title').textContent = item.title;
    modal.querySelector('.help-modal__desc').textContent = item.desPhone;
    const img = modal.querySelector('.htlpIMAGA');
    if (item.imgPatch) {
        img.src = item.imgPatch;
    } else {
        img.src = 'mamka/uslug/inetShopping.webp';
    }

    modal.classList.remove('closing');
    modal.classList.add('open');
    document.body.classList.add('help-modal-open');
}

function closeHelpModal() {
    if (!helpModal) return;
    helpModal.classList.remove('open');
    helpModal.classList.add('closing');

    const onEnd = () => {
        helpModal.classList.remove('closing');
        document.body.classList.remove('help-modal-open');
        helpModal.removeEventListener('animationend', onEnd);
    };
    const box = helpModal.querySelector('.help-modal__box');
    box.addEventListener('animationend', onEnd, { once: true });
}
});
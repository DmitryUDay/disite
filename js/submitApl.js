// Управление основной модалкой
function openLeadModal() {
    const modal = document.getElementById('sasLeadModalOverlay');
    if (!modal) return;
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('sas-lead-active');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeLeadModal() {
    const modal = document.getElementById('sasLeadModalOverlay');
    if (!modal) return;
    modal.classList.remove('sas-lead-active');
    setTimeout(() => {
        modal.style.display = 'none';
        if (!document.getElementById('sasStatusModalOverlay').classList.contains('sas-lead-active')) {
            document.body.style.overflow = '';
        }
    }, 300);
}

// Управление модалкой статуса
function openStatusModal(type, title, desc) {
    const modal = document.getElementById('sasStatusModalOverlay');
    const iconSuccess = document.getElementById('statusIconSuccess');
    const iconError = document.getElementById('statusIconError');
    const iconNetwork = document.getElementById('statusIconNetwork');
    const titleEl = document.getElementById('statusTitle');
    const descEl = document.getElementById('statusDesc');

    // Прячем все иконки
    iconSuccess.style.display = 'none';
    iconError.style.display = 'none';
    iconNetwork.style.display = 'none';

    // Включаем нужную иконку
    if (type === 'success') iconSuccess.style.display = 'block';
    if (type === 'error') iconError.style.display = 'block';
    if (type === 'network') iconNetwork.style.display = 'block';

    titleEl.innerText = title;
    descEl.innerText = desc;

    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('sas-lead-active');
    }, 10);
    document.body.style.overflow = 'hidden';
}

function closeStatusModal() {
    const modal = document.getElementById('sasStatusModalOverlay');
    if (!modal) return;
    modal.classList.remove('sas-lead-active');
    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }, 300);
}

// Закрытие по клику на оверлей и ESC
window.addEventListener('click', function(e) {
    const leadModal = document.getElementById('sasLeadModalOverlay');
    const statusModal = document.getElementById('sasStatusModalOverlay');
    if (e.target === leadModal) closeLeadModal();
    if (e.target === statusModal) closeStatusModal();
});

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLeadModal();
        closeStatusModal();
    }
});

// Логика отправки формы
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('sasLeadForm');
    const submitBtn = document.getElementById('sasLeadSubmitBtn');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Включаем состояниe загрузки (блокируем кнопку + крутим бублик)
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');

            const formData = new FormData(form);
            const object = Object.fromEntries(formData);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(object)
            })
            .then(async (response) => {
                // Закрываем модалку с формой
                closeLeadModal();

                setTimeout(() => {
                    if (response.status === 200) {
                        form.reset();
                        openStatusModal(
                            'success', 
                            'Заявка успешно отправлена!', 
                            'Спасибо! Мы свяжемся с вами в ближайшее время.'
                        );
                    } else {
                        openStatusModal(
                            'error', 
                            'Ошибка отправки', 
                            'Не удалось отправить форму. Попробуйте позже.'
                        );
                    }
                }, 300);
            })
            .catch(() => {
                closeLeadModal();
                setTimeout(() => {
                    openStatusModal(
                        'network', 
                        'Сбой сети', 
                        'Проверьте подключение к интернету и повторите попытку.'
                    );
                }, 300);
            })
            .finally(() => {
                // Снимаем блокировку с кнопки
                submitBtn.disabled = false;
                submitBtn.classList.remove('loading');
            });
        });
    }
});
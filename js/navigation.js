document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.naviBar#hide')) return;

    const html = `
        <div class="naviBar" id="hide">
            <div class="contentishe">
                <a id="decorateNONE" class="touch" onclick="toggleSnow()">
                    <div class="disiteNavi">
                        <img src="mamka/3dLOGO.webp" alt="">
                        <p>Disite</p>
                    </div>
                </a>
                <div class="mainMenu" id="decorateNONE">
                    <a href="#uslug">Услуги</a>
                    <a href="#woks">Работы</a>
                    <a href="#process">Процесс</a>
                    <a href="#aboutus">О студии</a>
                </div>

                <a href="" class="btnSasi skyButton">Обсудить проект</a>
            </div>
        </div>

        <div class="toptapNavi" id="mobileNavi">
            <div class="naviBar">
                <p class="logoSlogan">Disite</p>
                <button class="burger" id="burger">
                    <span></span><span></span>
                </button>
            </div>
        </div>

        <nav class="menu" id="menu">
            <a href="#uslug">Услуги</a>
            <hr>
            <a href="#woks">Работы</a>
            <hr>
            <a href="#process">Процесс</a>
            <hr>
            <a href="#aboutus">О студии</a>
            <hr>
        </nav>

        <div class="overlay" id="overlay"></div>
    `;

    document.body.insertAdjacentHTML('afterbegin', html);

    const burger = document.getElementById('burger');
    const menu = document.getElementById('menu');
    const overlay = document.getElementById('overlay');

    if (burger && menu && overlay) {
        const toggle = () => {
            menu.classList.toggle('open');
            overlay.classList.toggle('active');
        };

        burger.addEventListener('click', toggle);
        overlay.addEventListener('click', toggle);
    }
});
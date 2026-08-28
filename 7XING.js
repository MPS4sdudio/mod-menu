(function() {
    'use strict';

    // Menyunu yaradırıq
    const menu = document.createElement('div');
    menu.id = 'xing-mod-menu';
    menu.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 8px; color: #00ffcc; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 4px;">7XING VIP MENU</div>
        <div style="font-size: 11px; color: #ccc; margin-bottom: 6px;">Status: <span style="color: #00ff00;">Aktiv</span></div>
        <button id="xing-btn-1" style="width: 100%; padding: 5px; background: rgba(0, 255, 204, 0.2); border: 1px solid #00ffcc; color: #fff; cursor: pointer; border-radius: 4px; font-size: 11px; margin-bottom: 4px;">Funksiya 1 (Tezliklə)</button>
        <button id="xing-btn-2" style="width: 100%; padding: 5px; background: rgba(0, 255, 204, 0.2); border: 1px solid #00ffcc; color: #fff; cursor: pointer; border-radius: 4px; font-size: 11px;">Funksiya 2 (Tezliklə)</button>
    `;

    // Menyunun dizaynı (Şəffaf arxa fon, kiçik ölçü)
    menu.style.cssText = `
        position: fixed;
        top: 50px;
        left: 50px;
        width: 160px;
        background: rgba(15, 15, 15, 0.65);
        backdrop-filter: blur(5px);
        border: 1px solid rgba(0, 255, 204, 0.4);
        border-radius: 6px;
        padding: 8px;
        z-index: 999999;
        color: white;
        font-family: monospace;
        display: none;
        user-select: none;
        box-shadow: 0 4px 10px rgba(0,0,0,0.5);
    `;

    document.body.appendChild(menu);

    // H hərfi ilə menyunu açmaq/bağlamaq
    let isOpen = false;
    window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'h') {
            isOpen = !isOpen;
            menu.style.display = isOpen ? 'block' : 'none';
        }
    });

    // Düymələrə klik effekti
    document.getElementById('xing-btn-1').addEventListener('click', () => {
        alert('7XING: Funksiya 1 aktivdir!');
    });

    console.log("7XING VIP Menyu uğurla yükləndi! [H] hərfi ilə aça bilərsən.");
})();

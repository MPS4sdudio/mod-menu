(function() {
    'use strict';

    // 7XING Ultra Zoom & Wide Screen Engine for Devast.io
    const XING_ZOOM_SCALE = 0.60; // Bu rəqəmi kiçitdikcə ekran daha çox genişlənəcək (məsələn: 0.5 və ya 0.6)

    function applyDeepZoom() {
        try {
            let success = false;

            // 1. Oyunun qlobal kamera mühərriki
            if (window.game && window.game.camera) {
                window.game.camera.scale.set(XING_ZOOM_SCALE);
                success = true;
            }

            // 2. PixiJS render səhnəsi
            if (window.app && window.app.stage) {
                window.app.stage.scale.set(XING_ZOOM_SCALE);
                success = true;
            }

            // 3. Digər qlobal kamera obyektləri
            if (window.camera) {
                if (typeof window.camera.zoom === 'number') window.camera.zoom = XING_ZOOM_SCALE;
                if (window.camera.scale && typeof window.camera.scale.set === 'function') window.camera.scale.set(XING_ZOOM_SCALE);
                success = true;
            }

            // 4. Canvas elementinin transform miqyası (əgər yuxarıdakılar birbaşa tutmasa)
            const canvas = document.querySelector('canvas');
            if (canvas && !success) {
                canvas.style.transform = `scale(${XING_ZOOM_SCALE + 0.15})`;
                canvas.style.transformOrigin = 'center center';
                success = true;
            }

            if (success) {
                console.log("7XING: Geniş ekran / Zoom-out uğurla tətbiq olundu!");
            }
        } catch (e) {
            console.error("7XING Zoom xətası:", e);
        }
    }

    // Oyun yüklənən kimi və hər dövrədə kameranı tənzimləyirik
    const interval = setInterval(() => {
        applyDeepZoom();
    }, 1000);

    // Menyunu yaradırıq ki, [H] hərfi ilə idarə edə biləsən
    const menu = document.createElement('div');
    menu.id = 'xing-mod-menu';
    menu.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 8px; color: #00ffcc; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 4px;">7XING VIP MENU</div>
        <div style="font-size: 11px; color: #ccc; margin-bottom: 6px;">Status: <span style="color: #00ff00;">Aktiv (Ultra Wide)</span></div>
        <div style="font-size: 10px; color: #aaa;">Görüş sahəsi avtomatik genişləndirildi.</div>
    `;

    menu.style.cssText = `
        position: fixed;
        top: 50px;
        left: 50px;
        width: 190px;
        background: rgba(15, 15, 15, 0.75);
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
        pointer-events: auto;
    `;

    menu.addEventListener('click', (e) => e.stopPropagation());
    menu.addEventListener('mousedown', (e) => e.stopPropagation());
    document.body.appendChild(menu);

    let isOpen = false;
    window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'h') {
            isOpen = !isOpen;
            menu.style.display = isOpen ? 'block' : 'none';
        }
    });

    console.log("7XING Mod Başladı!");
})();

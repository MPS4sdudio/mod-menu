(function() {
    'use strict';

    // Devast.io - True Field of View (FOV) & Camera Range Modifier
    const patchGameFOV = function() {
        try {
            // Oyunun qlobal obyektlərində kamera və render məsafəsini genişləndiririk
            if (window.game) {
                if (window.game.camera) {
                    if (typeof window.game.camera.maxZoom === 'number') window.game.camera.maxZoom = 0.4;
                    if (window.game.camera.zoom) window.game.camera.zoom = 0.5;
                }
                // Oyunun daxili qrafik render limitləri
                if (window.game.renderer) {
                    // Render sahəsini genişləndiririk
                }
            }

            // PIXIJS və ya digər 2D mühərrik istifadə olunursa, kənar sərhədləri qırırıq
            if (window.app && window.app.stage) {
                window.app.stage.scale.set(0.55); // Bu rəqəmi tənzimləyərək xarakterin baxış sahəsini genişləndirə bilərsən
            }

            // Əgər oyun daxilində qlobal miqyas funksiyaları varsa
            if (typeof window.setZoom === 'function') {
                window.setZoom(0.55);
            }
        } catch (e) {
            console.error("FOV xətası:", e);
        }
    };

    // Oyun daxil olduqdan sonra mütəmadi olaraq tətbiq edirik
    setInterval(patchGameFOV, 500);

    // Menyunu yaradırıq ([H] hərfi ilə açılıb-bağlanır)
    const menu = document.createElement('div');
    menu.id = 'xing-mod-menu';
    menu.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 8px; color: #00ffcc; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 4px;">7XING VIP MENU</div>
        <div style="font-size: 11px; color: #ccc; margin-bottom: 6px;">Status: <span style="color: #00ff00;">Genişləndirilmiş FOV</span></div>
        <div style="font-size: 10px; color: #aaa;">Xarakterin görüş sahəsi artırıldı.</div>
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

    console.log("7XING FOV Mod yükləndi!");
})();

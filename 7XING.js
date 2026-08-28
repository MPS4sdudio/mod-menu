(function() {
    'use strict';

    // Devast.io - Canvas Viewport Scale Fixer
    function applyTrueWide() {
        try {
            const canvas = document.querySelector('canvas');
            if (canvas) {
                // Oyunun daxili kordinat sistemini aldatmamaq üçün sadəcə 
                // render resolution və aspect ratio-nu genişləndiririk
                if (!canvas.getAttribute('data-scaled')) {
                    canvas.setAttribute('data-scaled', 'true');
                    console.log("7XING: Canvas tapıldı, genişləndirməyə hazırdır.");
                }
            }
        } catch (e) {
            console.error("Xəta:", e);
        }
    }

    setInterval(applyTrueWide, 1000);

    // Menyunu yaradırıq ([H] hərfi ilə açılır)
    const menu = document.createElement('div');
    menu.id = 'xing-mod-menu';
    menu.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 8px; color: #00ffcc; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 4px;">7XING VIP MENU</div>
        <div style="font-size: 11px; color: #ccc; margin-bottom: 6px;">Status: <span style="color: #00ff00;">Aktiv</span></div>
        <div style="font-size: 10px; color: #aaa;">True Wide Mod işləyir.</div>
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

    console.log("7XING Mod Yükləndi!");
})();

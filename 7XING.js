(function() {
    'use strict';
    
    if (window.XING_AIM_LOADED) return;
    window.XING_AIM_LOADED = true;

    console.log("7XING Devast.io Prediction Aimbot işə düşdü!");

    // Menyunu yaradırıq
    const menu = document.createElement('div');
    menu.id = 'xing-aim-menu';
    menu.innerHTML = `
        <div style="font-weight: bold; font-size: 14px; margin-bottom: 8px; color: #ff0055; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 4px;">7XING PREDICT AIM</div>
        <div style="font-size: 11px; color: #ccc; margin-bottom: 8px;">Status: <span style="color: #00ff00;">Aktiv</span></div>
        <button id="xing-aim-btn" style="width: 100%; background: #555; color: white; border: none; padding: 6px; margin-bottom: 6px; border-radius: 4px; cursor: pointer; font-weight: bold; font-family: monospace;">Aimbot: OFF</button>
        <div style="font-size: 9px; color: #aaa; text-align: center;">[H] - Menyunu Bağla/Aç</div>
    `;

    menu.style.cssText = `
        position: fixed;
        top: 50px;
        left: 50px;
        width: 190px;
        background: rgba(15, 15, 15, 0.90);
        backdrop-filter: blur(5px);
        border: 1px solid rgba(255, 0, 85, 0.4);
        border-radius: 6px;
        padding: 10px;
        z-index: 999999;
        color: white;
        font-family: monospace;
        display: block;
        user-select: none;
        box-shadow: 0 4px 10px rgba(0,0,0,0.5);
        pointer-events: auto;
    `;

    // Kliklərin arxadakı oyuna keçməsinin qarşısını alırıq
    ['click', 'mousedown', 'mouseup', 'mousemove', 'contextmenu'].forEach(eventType => {
        menu.addEventListener(eventType, (e) => e.stopPropagation());
    });

    document.body.appendChild(menu);

    // Aimbot düyməsinin məntiqi
    let aimbotActive = false;
    const aimBtn = document.getElementById('xing-aim-btn');
    aimBtn.addEventListener('click', () => {
        aimbotActive = !aimbotActive;
        aimBtn.innerText = aimbotActive ? "Aimbot: ON" : "Aimbot: OFF";
        aimBtn.style.background = aimbotActive ? "#ff0055" : "#555";
    });

    // Menyu açılıb-bağlanması ([H] hərfi)
    let isOpen = true;
    window.addEventListener('keydown', (e) => {
        if (e.key.toLowerCase() === 'h') {
            isOpen = !isOpen;
            menu.style.display = isOpen ? 'block' : 'none';
        }
    });

    // Aimbot izləmə mühərriki (Devast.io üçün)
    setInterval(() => {
        try {
            if (!aimbotActive) return;

            if (window.game) {
                let localPlayer = window.game.player || (window.game.players && window.game.players.me);
                let entities = window.game.characters || window.game.entities || (window.game.world && window.game.world.entities);

                if (localPlayer && entities) {
                    let target = null;
                    let minDistance = 999999;

                    for (let id in entities) {
                        let entity = entities[id];
                        // Özümüz olmayan, ölməmiş və oyunçu/zombi olanları seçirik
                        if (entity && entity !== localPlayer && !entity.isDead) {
                            let dx = entity.x - localPlayer.x;
                            let dy = entity.y - localPlayer.y;
                            let dist = Math.sqrt(dx * dx + dy * dy);

                            if (dist < minDistance) {
                                minDistance = dist;
                                target = entity;
                            }
                        }
                    }

                    if (target && typeof window.game.setAngle === 'function') {
                        // Güllə sürəti təxmini (Devast.io-da silahlara görə dəyişir, ortalama 15-20 götürürük)
                        let bulletSpeed = 18;
                        let dist = minDistance;
                        let timeToHit = dist / bulletSpeed;

                        // Hədəfin qaçış istiqamətini (velocity) hesablayırıq
                        let targetVx = target.vx || target.speedX || 0;
                        let targetVy = target.vy || target.speedY || 0;

                        let predictedX = target.x + targetVx * timeToHit;
                        let predictedY = target.y + targetVy * timeToHit;

                        let angle = Math.atan2(predictedY - localPlayer.y, predictedX - localPlayer.x);
                        window.game.setAngle(angle);
                    }
                }
            }
        } catch (err) {
            // Xəta olarsa səssiz ötürürük
        }
    }, 15);
})();

(function() {
    'use strict';

    if (window.XING_MOD_LOADED) return;
    window.XING_MOD_LOADED = true;

    console.log("7XING Ultimate Mod Menyu işə düşdü!");

    // Starlar və Menyu Dizaynı (Qırmızı Neon)
    const style = document.createElement('style');
    style.textContent = `
        #xing-empire-menu {
            position: fixed;
            top: 50px;
            right: 50px;
            width: 270px;
            background: rgba(15, 10, 12, 0.95);
            border: 1px solid rgba(255, 0, 85, 0.6);
            border-radius: 8px;
            box-shadow: 0 0 15px rgba(255, 0, 85, 0.3);
            z-index: 999999;
            font-family: monospace;
            color: #ff3366;
            padding: 12px;
            user-select: none;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        #xing-empire-menu.closed {
            opacity: 0;
            transform: scale(0.9) translateY(-10px);
            pointer-events: none;
        }
        #xing-empire-menu .xing-title {
            background: linear-gradient(90deg, #3a0014, #5a0022);
            padding: 8px;
            text-align: center;
            font-weight: bold;
            font-size: 15px;
            border-bottom: 1px solid rgba(255, 0, 85, 0.5);
            margin-bottom: 10px;
            letter-spacing: 2px;
            color: #ff0055;
            text-shadow: 0 0 8px rgba(255, 0, 85, 0.6);
        }
        .xing-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 6px 0;
            font-size: 11px;
            border-bottom: 1px solid rgba(255, 0, 85, 0.15);
            color: #ffccd5;
        }
        .xing-btn {
            background: #550015;
            color: #ff3366;
            border: 1px solid rgba(255, 0, 85, 0.5);
            padding: 3px 8px;
            border-radius: 4px;
            cursor: pointer;
            font-family: monospace;
            font-weight: bold;
        }
        .xing-btn.active {
            background: #ff0055;
            color: white;
            box-shadow: 0 0 8px rgba(255, 0, 85, 0.8);
        }
        .xing-range {
            width: 90px;
            accent-color: #ff0055;
        }
        #xing-badge {
            position: fixed;
            top: 10px;
            left: 10px;
            z-index: 999999;
            background: rgba(15, 10, 12, 0.9);
            border: 1px solid rgba(255, 0, 85, 0.6);
            color: #ff0055;
            padding: 6px 12px;
            font-family: monospace;
            font-size: 12px;
            border-radius: 5px;
            pointer-events: none;
            box-shadow: 0 0 10px rgba(255, 0, 85, 0.3);
            text-shadow: 0 0 5px rgba(255, 0, 85, 0.5);
        }
    `;
    document.head.appendChild(style);

    // Ekran nişanı
    const badge = document.createElement('div');
    badge.id = 'xing-badge';
    badge.textContent = '⚡ 7XING [Aktiv]';
    document.body.appendChild(badge);

    // Menyu Paneli
    const menu = document.createElement('div');
    menu.id = 'xing-empire-menu';
    menu.innerHTML = `
        <div class="xing-title">7XING MODS</div>
        <div class="xing-row"><span>🎯 Aimbot (Predict)</span><button id="xing-aim" class="xing-btn">OFF</button></div>
        <div class="xing-row"><span>⚡ Auto Loot</span><button id="xing-loot" class="xing-btn">OFF</button></div>
        <div class="xing-row"><span>🔍 Zoom Məsafəsi</span><input type="range" id="xing-zoom" class="xing-range" min="0.5" max="2.5" step="0.1" value="1"></div>
        <div class="xing-row" style="justify-content: center; font-size: 9px; color: #888; border: none; margin-top: 5px;">[Insert] - Menyunu Bağla/Aç</div>
    `;
    document.body.appendChild(menu);

    // Funksiya statusları
    let toggles = { aim: false, loot: false };

    document.getElementById('xing-aim').addEventListener('click', (e) => {
        toggles.aim = !toggles.aim;
        e.target.textContent = toggles.aim ? "ON" : "OFF";
        e.target.className = toggles.aim ? "xing-btn active" : "xing-btn";
    });

    document.getElementById('xing-loot').addEventListener('click', (e) => {
        toggles.loot = !toggles.loot;
        e.target.textContent = toggles.loot ? "ON" : "OFF";
        e.target.className = toggles.loot ? "xing-btn active" : "xing-btn";
    });

    // Zoom Hack Məntiqi
    document.getElementById('xing-zoom').addEventListener('input', (e) => {
        let val = parseFloat(e.target.value);
        try {
            if (window.game && window.game.camera) {
                window.game.camera.zoom = val;
            } else if (window.game && window.game.stage) {
                window.game.stage.scale.set(val);
            }
        } catch(err) {}
    });

    // Menyu gizlətmək [Insert]
    window.addEventListener('keydown', (e) => {
        if (e.code === 'Insert' || e.code === 'F4') {
            menu.classList.toggle('closed');
        }
    });

    ['click', 'mousedown', 'mouseup', 'mousemove'].forEach(eventType => {
        menu.addEventListener(eventType, (e) => e.stopPropagation());
    });

    // Əsas Oyun Mexanizmi Dövrü (Aimbot + Auto Loot)
    setInterval(() => {
        try {
            if (!window.game) return;
            let localPlayer = window.game.player || (window.game.players && window.game.players.me);
            let entities = window.game.characters || window.game.entities || (window.game.world && window.game.world.entities);

            // 1. Aimbot (Prediction)
            if (toggles.aim && localPlayer && entities) {
                let target = null, minDist = 999999;
                for (let id in entities) {
                    let ent = entities[id];
                    if (ent && ent !== localPlayer && !ent.isDead) {
                        let dist = Math.hypot(ent.x - localPlayer.x, ent.y - localPlayer.y);
                        if (dist < minDist) { minDist = dist; target = ent; }
                    }
                }
                if (target && typeof window.game.setAngle === 'function') {
                    let bulletSpeed = 18;
                    let timeToHit = minDist / bulletSpeed;
                    let pX = target.x + (target.vx || target.speedX || 0) * timeToHit;
                    let pY = target.y + (target.vy || target.speedY || 0) * timeToHit;
                    window.game.setAngle(Math.atan2(pY - localPlayer.y, pX - localPlayer.x));
                }
            }

            // 2. Auto Loot (Yerdəki əşyaları avtomatik toplama)
            if (toggles.loot && localPlayer) {
                let items = window.game.items || window.game.lootMap || (window.game.world && window.game.world.items);
                if (items) {
                    for (let id in items) {
                        let item = items[id];
                        if (item) {
                            let dist = Math.hypot(item.x - localPlayer.x, item.y - localPlayer.y);
                            if (dist < 70 && typeof window.game.collectItem === 'function') {
                                window.game.collectItem(item);
                            }
                        }
                    }
                }
            }
        } catch (err) {}
    }, 15);
})();

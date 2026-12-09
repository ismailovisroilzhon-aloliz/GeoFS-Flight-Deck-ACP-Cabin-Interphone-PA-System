// ==UserScript==
// @name         GeoFS Flight Deck ACP — Cabin Interphone & PA System
// @namespace    https://github.com/ismailovisroilzhon-aloliz/GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System
// @version      1.4.0
// @description  Compact Cockpit Audio Control Panel (ACP) & Cabin PA Interphone with 17 Studio Neural Announcements, Seatbelt Sign Chime, Go-Around Auto-Detect & Fuselage Reverb for GeoFS. Press / to toggle.
// @author       ismailovisroilzhon-aloliz
// @match        https://www.geo-fs.com/geofs.php*
// @match        https://geo-fs.com/geofs.php*
// @match        https://beta.geo-fs.com/geofs.php*
// @grant        GM_xmlhttpRequest
// @connect      raw.githubusercontent.com
// @run-at       document-idle
// ==/UserScript==

(function () {
    "use strict";

    // =========================================================================
    // REPOSITORY & AUDIO ENDPOINT SETTINGS
    // =========================================================================
    const REPO_RAW_BASE = "https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System/main/audio";

    const SETTINGS = {
        chimeFile: "chime.mp3",
        useHostedMp3s: true,
        cabinEqEnabled: true,
        cabinReverbEnabled: true,
        pttClickEnabled: true,
        autoTriggersEnabled: true,
        seatbeltSignOn: true,
        customRole: "CAPT",
        masterVolume: 0.90,
        toggleKey: "/"
    };

    const ANNOUNCEMENTS = [
        {
            id: "boarding",
            code: "BRD",
            label: "BOARDING",
            role: "CREW",
            file: "01_boarding.mp3",
            text: "Ladies and gentlemen, welcome aboard. Please place your carry-on luggage in the overhead bins or beneath the seat in front of you, and fasten your seatbelts securely."
        },
        {
            id: "doors_closed",
            code: "ARM",
            label: "DOORS ARM",
            role: "CREW",
            file: "02_doors_closed.mp3",
            text: "Boarding is now complete. Cabin crew, please arm all doors and cross-check."
        },
        {
            id: "ground_delay",
            code: "DLY",
            label: "ATC DELAY",
            role: "CAPT",
            file: "14_ground_delay.mp3",
            text: "Ladies and gentlemen, from the flight deck, air traffic control has placed us in a brief ground hold due to airspace congestion. We expect to be underway shortly, and we thank you for your patience."
        },
        {
            id: "taxi_out",
            code: "TXO",
            label: "TAXI OUT",
            role: "CAPT",
            file: "12_taxi_out.mp3",
            text: "Ladies and gentlemen, from the flight deck, we have been cleared for pushback and taxi to the active runway. Please ensure your seatbelts are securely fastened and all carry-on items are stowed."
        },
        {
            id: "safety_brief",
            code: "SAF",
            label: "SAFETY",
            role: "CREW",
            file: "03_safety_brief.mp3",
            text: "Ladies and gentlemen, please direct your attention to the cabin crew as we demonstrate the safety features of this aircraft. Fasten your seatbelt by inserting the metal tip into the buckle, and tighten by pulling the strap. In the event of a loss of cabin pressure, oxygen masks will drop automatically from the panel above you. Pull a mask firmly toward you, place it over your nose and mouth, and breathe normally before assisting others."
        },
        {
            id: "takeoff_prep",
            code: "T/O",
            label: "TAKEOFF",
            role: "CREW",
            file: "04_takeoff_prep.mp3",
            text: "Cabin crew, please be seated for takeoff. Ladies and gentlemen, please ensure your seatbelts are fastened, seatbacks are upright, and tray tables are stowed."
        },
        {
            id: "climb_10k",
            code: "10K",
            label: "10,000 FT",
            role: "CREW",
            file: "05_climb_10k.mp3",
            text: "Ladies and gentlemen, we have passed ten thousand feet. Approved portable electronic devices may now be used in airplane mode."
        },
        {
            id: "seatbelt_off",
            code: "SBT",
            label: "BELTS OFF",
            role: "CREW",
            file: "16_seatbelt_off.mp3",
            text: "Ladies and gentlemen, the captain has turned off the fasten seatbelt sign. However, for your safety, we recommend keeping your seatbelt fastened whenever you are seated."
        },
        {
            id: "cruise_service",
            code: "CRZ",
            label: "CRUISE",
            role: "CAPT",
            file: "06_cruise_service.mp3",
            text: "Ladies and gentlemen, from the flight deck, we have leveled off at our cruising altitude. Our cabin crew will shortly begin complimentary beverage and snack service. While seated, please keep your seatbelt fastened in case of unexpected turbulence."
        },
        {
            id: "turbulence",
            code: "TRB",
            label: "TURB ALERT",
            role: "CREW",
            file: "07_turbulence.mp3",
            text: "Ladies and gentlemen, the captain has illuminated the fasten seatbelt sign due to air turbulence. Please return to your seats immediately and fasten your seatbelts securely. Cabin crew, please be seated."
        },
        {
            id: "holding_pattern",
            code: "HLD",
            label: "HOLDING",
            role: "CAPT",
            file: "15_holding_pattern.mp3",
            text: "Ladies and gentlemen, from the flight deck, due to heavy arrival traffic at our destination, air traffic control has placed us in a brief holding pattern. We expect to begin our final approach shortly."
        },
        {
            id: "top_of_descent",
            code: "TOD",
            label: "DESCENT",
            role: "CAPT",
            file: "08_top_of_descent.mp3",
            text: "Ladies and gentlemen, from the flight deck, we have begun our initial descent toward our destination. Please return to your seats, fasten your seatbelts, and ensure all tray tables and carry-on items are stowed."
        },
        {
            id: "approach_final",
            code: "LND",
            label: "APPROACH",
            role: "CREW",
            file: "09_approach_final.mp3",
            text: "Cabin crew, please prepare the cabin and take your seats for landing."
        },
        {
            id: "go_around",
            code: "G/A",
            label: "GO-AROUND",
            role: "CAPT",
            file: "17_go_around.mp3",
            text: "Ladies and gentlemen, from the flight deck, we have initiated a standard go-around maneuver to maintain safe spacing. Please remain seated with your seatbelts fastened while we circle back for our landing."
        },
        {
            id: "landing_welcome",
            code: "TDN",
            label: "TOUCHDOWN",
            role: "CREW",
            file: "10_landing_welcome.mp3",
            text: "Ladies and gentlemen, welcome to your destination. For your safety, please remain seated with your seatbelt securely fastened until the aircraft comes to a complete stop at the gate and the fasten seatbelt sign has been turned off."
        },
        {
            id: "taxi_in",
            code: "TXI",
            label: "TAXI IN",
            role: "CAPT",
            file: "13_taxi_in.mp3",
            text: "Ladies and gentlemen, we are now taxiing to the terminal gate. Please remain seated with your seatbelts fastened and keep the aisles clear until the aircraft has parked and the seatbelt sign is switched off."
        },
        {
            id: "disarm_doors",
            code: "DSM",
            label: "DISARM",
            role: "CREW",
            file: "11_disarm_doors.mp3",
            text: "Cabin crew, please disarm all doors and cross-check. Ladies and gentlemen, thank you for flying with us today, and we wish you a pleasant onward journey."
        }
    ];

    // =========================================================================
    // WEB AUDIO ENGINE (CHIME + SEATBELT DING + PTT CLICK + CABIN DSP)
    // =========================================================================
    let audioCtx = null;
    let activeAudio = null;
    let customChimeDataUrl = null;
    let isTransmitting = false;
    let panelVisible = false;

    function getAudioCtx() {
        if (!audioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) audioCtx = new Ctx();
        }
        if (audioCtx && audioCtx.state === "suspended") {
            audioCtx.resume().catch(() => {});
        }
        return audioCtx;
    }

    function createCabinImpulse(ctx, duration = 0.22, decay = 3.2) {
        const rate = ctx.sampleRate;
        const length = Math.floor(rate * duration);
        const impulse = ctx.createBuffer(2, length, rate);
        for (let ch = 0; ch < 2; ch++) {
            const data = impulse.getChannelData(ch);
            for (let i = 0; i < length; i++) {
                const env = Math.pow(1 - i / length, decay);
                data[i] = (Math.random() * 2 - 1) * env;
            }
        }
        return impulse;
    }

    function playSingleSeatbeltDing(isOn = true) {
        try {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(isOn ? 523.25 : 440.0, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.24 * SETTINGS.masterVolume, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.65);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.7);
        } catch (_) {}
    }

    function playPttClick(isPress = true) {
        if (!SETTINGS.pttClickEnabled) return;
        try {
            const ctx = getAudioCtx();
            if (!ctx) return;
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(isPress ? 1150 : 820, now);
            osc.frequency.exponentialRampToValueAtTime(isPress ? 380 : 260, now + 0.035);
            gain.gain.setValueAtTime(0.14 * SETTINGS.masterVolume, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.045);
        } catch (_) {}
    }

    function playSynthChime() {
        return new Promise((resolve) => {
            try {
                const ctx = getAudioCtx();
                if (!ctx) return resolve();
                const now = ctx.currentTime;
                const notes = [
                    { freq: 587.33, start: 0.0, dur: 0.55 },
                    { freq: 493.88, start: 0.45, dur: 0.75 }
                ];
                notes.forEach((n) => {
                    const osc = ctx.createOscillator();
                    const gain = ctx.createGain();
                    osc.type = "sine";
                    osc.frequency.setValueAtTime(n.freq, now + n.start);
                    gain.gain.setValueAtTime(0.001, now + n.start);
                    gain.gain.linearRampToValueAtTime(0.24 * SETTINGS.masterVolume, now + n.start + 0.02);
                    gain.gain.exponentialRampToValueAtTime(0.0008, now + n.start + n.dur);
                    osc.connect(gain);
                    gain.connect(ctx.destination);
                    osc.start(now + n.start);
                    osc.stop(now + n.start + n.dur + 0.05);
                });
                setTimeout(resolve, 1150);
            } catch (_) {
                resolve();
            }
        });
    }

    function playAudioUrl(url, applyCabinDsp = false) {
        return new Promise((resolve, reject) => {
            try {
                const audio = new Audio();
                audio.crossOrigin = "anonymous";
                audio.src = url;
                audio.volume = SETTINGS.masterVolume;
                activeAudio = audio;

                if (applyCabinDsp && (SETTINGS.cabinEqEnabled || SETTINGS.cabinReverbEnabled)) {
                    const ctx = getAudioCtx();
                    if (ctx) {
                        const source = ctx.createMediaElementSource(audio);
                        let lastNode = source;

                        if (SETTINGS.cabinEqEnabled) {
                            const hp = ctx.createBiquadFilter();
                            hp.type = "highpass";
                            hp.frequency.value = 340;

                            const lp = ctx.createBiquadFilter();
                            lp.type = "lowpass";
                            lp.frequency.value = 3300;

                            const presence = ctx.createBiquadFilter();
                            presence.type = "peaking";
                            presence.frequency.value = 1750;
                            presence.gain.value = 5.0;

                            const comp = ctx.createDynamicsCompressor();
                            comp.threshold.value = -20;
                            comp.ratio.value = 4.5;

                            lastNode.connect(hp);
                            hp.connect(lp);
                            lp.connect(presence);
                            presence.connect(comp);
                            lastNode = comp;
                        }

                        if (SETTINGS.cabinReverbEnabled) {
                            const convolver = ctx.createConvolver();
                            convolver.buffer = createCabinImpulse(ctx, 0.22, 3.4);

                            const wetGain = ctx.createGain();
                            wetGain.gain.value = 0.24;

                            const dryGain = ctx.createGain();
                            dryGain.gain.value = 0.92;

                            lastNode.connect(dryGain);
                            lastNode.connect(convolver);
                            convolver.connect(wetGain);

                            dryGain.connect(ctx.destination);
                            wetGain.connect(ctx.destination);
                        } else {
                            lastNode.connect(ctx.destination);
                        }
                    }
                }

                audio.onended = () => {
                    activeAudio = null;
                    resolve();
                };
                audio.onerror = () => {
                    activeAudio = null;
                    reject(new Error("Audio load error"));
                };
                audio.play().catch((err) => {
                    activeAudio = null;
                    reject(err);
                });
            } catch (err) {
                reject(err);
            }
        });
    }

    async function triggerChime() {
        if (customChimeDataUrl) {
            try {
                await playAudioUrl(customChimeDataUrl, false);
                return;
            } catch (_) {}
        }
        const remoteChime = `${REPO_RAW_BASE}/${SETTINGS.chimeFile}`;
        try {
            await playAudioUrl(remoteChime, false);
            return;
        } catch (_) {}
        await playSynthChime();
    }

    function speakBrowserFallback(text, role = "CREW") {
        return new Promise((resolve) => {
            if (!("speechSynthesis" in window)) return resolve();
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            const voices = window.speechSynthesis.getVoices();
            const preferred =
                role === "CAPT"
                    ? voices.find((v) => /Andrew|Guy|Daniel|Brian|David|Male/i.test(v.name) && /en/i.test(v.lang))
                    : voices.find((v) => /Sonia|Aria|Libby|Hazel|Jenny|Female/i.test(v.name) && /en/i.test(v.lang));
            const fallbackVoice = preferred || voices.find((v) => /en-GB|en-US/i.test(v.lang)) || voices[0];
            if (fallbackVoice) utter.voice = fallbackVoice;
            utter.rate = 0.95;
            utter.volume = SETTINGS.masterVolume;
            utter.onend = () => resolve();
            utter.onerror = () => resolve();
            window.speechSynthesis.speak(utter);
        });
    }

    function stopAllAudio() {
        if (activeAudio) {
            try {
                activeAudio.pause();
                activeAudio.currentTime = 0;
            } catch (_) {}
            activeAudio = null;
        }
        if ("speechSynthesis" in window) {
            window.speechSynthesis.cancel();
        }
        isTransmitting = false;
        updateStatusDisplay("PA READY // STBY", false);
    }

    async function broadcastAnnouncement(item) {
        stopAllAudio();
        isTransmitting = true;
        updateStatusDisplay(`TX ${item.role}: ${item.label}`, true);

        playPttClick(true);
        await new Promise((r) => setTimeout(r, 90));
        await triggerChime();

        let played = false;
        if (SETTINGS.useHostedMp3s && item.file) {
            try {
                await playAudioUrl(`${REPO_RAW_BASE}/${item.file}`, true);
                played = true;
            } catch (_) {}
        }

        if (!played) {
            await speakBrowserFallback(item.text, item.role);
        }

        playPttClick(false);
        isTransmitting = false;
        updateStatusDisplay("PA READY // STBY", false);
    }

    // =========================================================================
    // AUTOMATED FLIGHT PHASE TELEMETRY MONITOR (10 AUTO TRIGGERS)
    // =========================================================================
    const triggeredPhases = new Set();
    let hasBeenAirborne = false;
    let reachedCruise = false;
    let lastTurbAlert = 0;
    let lastGoAroundAlert = 0;

    function setSeatbeltState(isOn, silent = false) {
        SETTINGS.seatbeltSignOn = Boolean(isOn);
        const swBelt = document.getElementById("sw-belt");
        if (swBelt) {
            swBelt.classList.toggle("active", SETTINGS.seatbeltSignOn);
            swBelt.textContent = SETTINGS.seatbeltSignOn ? "BELTS: ON" : "BELTS: OFF";
        }
        if (!silent) playSingleSeatbeltDing(SETTINGS.seatbeltSignOn);
    }

    function resetFlightState() {
        triggeredPhases.clear();
        hasBeenAirborne = false;
        reachedCruise = false;
        setSeatbeltState(true, true);
        updateStatusDisplay("FLT RESET // STBY", false);
    }

    function monitorTelemetry() {
        if (!SETTINGS.autoTriggersEnabled || isTransmitting) return;
        const g = window.geofs;
        if (!g || !g.aircraft || !g.aircraft.instance) return;

        const inst = g.aircraft.instance;
        const vals = inst.animationValue || {};
        const onGround = Boolean(inst.groundContact);
        const kts = Number(vals.kias || vals.ktas || 0);
        const altFt = Number(vals.altitude || 0);
        const vsFpm = Number(vals.climbrate || 0);
        const throttle = Number(vals.throttle || 0);

        if (!onGround && altFt > 300) {
            hasBeenAirborne = true;
        }

        // 1. Taxi Out
        if (onGround && !hasBeenAirborne && kts >= 4 && kts <= 28 && throttle > 0.08 && throttle <= 0.65 && !triggeredPhases.has("taxi_out")) {
            triggeredPhases.add("taxi_out");
            highlightKorry("taxi_out");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "taxi_out"));
            return;
        }

        // 2. Takeoff Prep
        if (onGround && throttle > 0.72 && kts > 30 && kts < 95 && !hasBeenAirborne && !triggeredPhases.has("takeoff_prep")) {
            triggeredPhases.add("takeoff_prep");
            highlightKorry("takeoff_prep");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "takeoff_prep"));
            return;
        }

        // 3. 10,000 ft Climb
        if (!onGround && altFt >= 10000 && vsFpm > 300 && !triggeredPhases.has("climb_10k")) {
            triggeredPhases.add("climb_10k");
            highlightKorry("climb_10k");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "climb_10k"));
            return;
        }

        // 4. Cruise Service + Seatbelt Sign Off
        if (!onGround && altFt >= 18000 && Math.abs(vsFpm) < 350 && !triggeredPhases.has("cruise_service")) {
            triggeredPhases.add("cruise_service");
            reachedCruise = true;
            setSeatbeltState(false, false);
            highlightKorry("cruise_service");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "cruise_service"));
            return;
        }

        const now = Date.now();

        // 5. Turbulence Alert + Seatbelt Sign On
        if (!onGround && altFt > 4000 && Math.abs(vsFpm) > 2800 && now - lastTurbAlert > 180000) {
            lastTurbAlert = now;
            setSeatbeltState(true, false);
            highlightKorry("turbulence");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "turbulence"));
            return;
        }

        // 6. Top of Descent + Seatbelt Sign On
        if (!onGround && reachedCruise && vsFpm < -650 && altFt < 22000 && !triggeredPhases.has("top_of_descent")) {
            triggeredPhases.add("top_of_descent");
            setSeatbeltState(true, false);
            highlightKorry("top_of_descent");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "top_of_descent"));
            return;
        }

        // 7. Final Approach
        if (!onGround && hasBeenAirborne && altFt < 2600 && vsFpm < -150 && !triggeredPhases.has("approach_final")) {
            triggeredPhases.add("approach_final");
            highlightKorry("approach_final");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "approach_final"));
            return;
        }

        // 8. Go-Around / Missed Approach (rapid climb & high power after approach started)
        if (!onGround && triggeredPhases.has("approach_final") && !triggeredPhases.has("landing_welcome") && altFt < 2200 && vsFpm > 900 && throttle > 0.85 && now - lastGoAroundAlert > 90000) {
            lastGoAroundAlert = now;
            triggeredPhases.delete("approach_final");
            highlightKorry("go_around");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "go_around"));
            return;
        }

        // 9. Touchdown Welcome
        if (onGround && hasBeenAirborne && kts < 65 && !triggeredPhases.has("landing_welcome")) {
            triggeredPhases.add("landing_welcome");
            highlightKorry("landing_welcome");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "landing_welcome"));
            return;
        }

        // 10. Taxi In
        if (onGround && triggeredPhases.has("landing_welcome") && kts >= 4 && kts <= 22 && !triggeredPhases.has("taxi_in")) {
            triggeredPhases.add("taxi_in");
            highlightKorry("taxi_in");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "taxi_in"));
            return;
        }

        // 11. Gate Arrival / Disarm Doors + Seatbelt Sign Off
        if (onGround && triggeredPhases.has("landing_welcome") && kts < 3 && throttle < 0.05 && !triggeredPhases.has("disarm_doors")) {
            triggeredPhases.add("disarm_doors");
            setSeatbeltState(false, false);
            highlightKorry("disarm_doors");
            broadcastAnnouncement(ANNOUNCEMENTS.find((a) => a.id === "disarm_doors"));
        }
    }

    // =========================================================================
    // COMPACT COCKPIT PEDESTAL ACP-2 UI (HIDDEN BY DEFAULT, TOGGLED WITH '/')
    // =========================================================================
    let lcdTextEl = null;
    let txLedEl = null;
    let panelRootEl = null;

    function updateStatusDisplay(text, txActive) {
        if (lcdTextEl) lcdTextEl.textContent = text;
        if (txLedEl) txLedEl.classList.toggle("on", Boolean(txActive));
    }

    function highlightKorry(id) {
        const btn = document.querySelector(`.acp-korry[data-id="${id}"]`);
        if (btn) btn.classList.add("triggered");
    }

    function setPanelVisibility(visible) {
        panelVisible = Boolean(visible);
        if (!panelRootEl) return;
        panelRootEl.style.display = panelVisible ? "block" : "none";
    }

    function buildCockpitPanel() {
        if (document.getElementById("geofs-acp2-panel")) return;

        const style = document.createElement("style");
        style.textContent = `
            #geofs-acp2-panel {
                position: fixed;
                right: 14px;
                bottom: 42px;
                width: 376px;
                display: none;
                background: linear-gradient(180deg, #2d3238 0%, #1d2024 100%);
                border: 2px solid #484f58;
                border-radius: 7px;
                box-shadow: 0 12px 28px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.14);
                font-family: "Consolas", "Courier New", monospace;
                color: #e6edf3;
                z-index: 999999;
                user-select: none;
                padding: 8px 10px 9px;
            }
            .acp-screw {
                position: absolute;
                width: 7px;
                height: 7px;
                border-radius: 50%;
                background: radial-gradient(circle at 30% 30%, #6e7681, #161b22);
                border: 1px solid #0d1117;
            }
            .acp-screw.tl { top: 4px; left: 4px; }
            .acp-screw.tr { top: 4px; right: 4px; }
            .acp-screw.bl { bottom: 4px; left: 4px; }
            .acp-screw.br { bottom: 4px; right: 4px; }
            .acp-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                padding: 0 8px 5px;
                border-bottom: 1px solid #373e47;
                cursor: move;
                font-size: 10px;
                font-weight: 700;
                letter-spacing: 1px;
                color: #adbac7;
            }
            .acp-title-dot {
                display: inline-block;
                width: 6px;
                height: 6px;
                border-radius: 50%;
                background: #3fb950;
                box-shadow: 0 0 6px #3fb950;
                margin-right: 5px;
            }
            .acp-close-btn {
                background: #161b22;
                border: 1px solid #444c56;
                color: #8b949e;
                font-size: 10px;
                font-weight: 700;
                border-radius: 3px;
                padding: 1px 6px;
                cursor: pointer;
            }
            .acp-close-btn:hover { color: #f85149; border-color: #f85149; }
            .acp-lcd {
                margin: 6px 0;
                background: #0a140d;
                border: 1px solid #2b3a30;
                border-radius: 4px;
                padding: 5px 8px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                box-shadow: inset 0 2px 6px rgba(0,0,0,0.85);
            }
            .acp-lcd-text {
                color: #4ae168;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.8px;
                text-shadow: 0 0 6px rgba(74,225,104,0.45);
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
            .acp-tx-badge {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: 9px;
                font-weight: 700;
                color: #768390;
            }
            .acp-tx-led {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #3d2b10;
                border: 1px solid #5c4118;
            }
            .acp-tx-led.on {
                background: #f59e0b;
                box-shadow: 0 0 8px #f59e0b;
            }
            .acp-switches {
                display: grid;
                grid-template-columns: repeat(5, 1fr);
                gap: 3px;
                margin-bottom: 6px;
            }
            .acp-sw {
                background: #161a1e;
                border: 1px solid #3c444d;
                border-radius: 3px;
                color: #768390;
                font-family: inherit;
                font-size: 8.5px;
                font-weight: 700;
                padding: 3px 2px;
                cursor: pointer;
                text-align: center;
                white-space: nowrap;
            }
            .acp-sw.active {
                color: #58a6ff;
                border-color: #388bfd;
                background: #13233a;
                box-shadow: inset 0 0 6px rgba(56,139,253,0.25);
            }
            .acp-grid {
                display: grid;
                grid-template-columns: repeat(3, 1fr);
                gap: 4px;
                margin-bottom: 6px;
            }
            .acp-korry {
                background: linear-gradient(180deg, #252a30 0%, #181b20 100%);
                border: 1px solid #444c56;
                border-radius: 4px;
                padding: 3px 5px;
                cursor: pointer;
                text-align: left;
                display: flex;
                flex-direction: column;
                gap: 1px;
                transition: border-color 0.12s, transform 0.06s;
            }
            .acp-korry:hover { border-color: #768390; }
            .acp-korry:active { transform: translateY(1px); }
            .acp-korry-top {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 9.5px;
                font-weight: 700;
                color: #cdd9e5;
            }
            .acp-korry-bar {
                width: 14px;
                height: 3px;
                border-radius: 1px;
                background: #30363d;
            }
            .acp-korry[data-role="CREW"].triggered .acp-korry-bar {
                background: #39d0d8;
                box-shadow: 0 0 6px #39d0d8;
            }
            .acp-korry[data-role="CAPT"].triggered .acp-korry-bar {
                background: #f59e0b;
                box-shadow: 0 0 6px #f59e0b;
            }
            .acp-korry-sub {
                font-size: 8px;
                color: #8b949e;
                letter-spacing: 0.3px;
            }
            .acp-handset {
                display: flex;
                gap: 4px;
                margin-bottom: 5px;
            }
            .acp-input {
                flex: 1;
                background: #0d1117;
                border: 1px solid #3c444d;
                border-radius: 3px;
                color: #e6edf3;
                font-family: inherit;
                font-size: 10px;
                padding: 4px 6px;
                outline: none;
            }
            .acp-input:focus { border-color: #58a6ff; }
            .acp-btn {
                background: #21262d;
                border: 1px solid #444c56;
                border-radius: 3px;
                color: #cdd9e5;
                font-family: inherit;
                font-size: 9.5px;
                font-weight: 700;
                padding: 4px 6px;
                cursor: pointer;
            }
            .acp-btn.role { color: #f59e0b; border-color: #7c5818; }
            .acp-btn.role.crew { color: #39d0d8; border-color: #1f6feb; }
            .acp-btn.ptt { background: #1f3a29; border-color: #2ea043; color: #56d364; }
            .acp-btn.cut { background: #3b1d20; border-color: #da3633; color: #f85149; }
            .acp-footer {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 6px;
                font-size: 9px;
                color: #8b949e;
            }
            .acp-vol {
                flex: 1;
                accent-color: #3fb950;
                height: 3px;
            }
        `;
        document.head.appendChild(style);

        const panel = document.createElement("div");
        panel.id = "geofs-acp2-panel";
        panel.innerHTML = `
            <div class="acp-screw tl"></div>
            <div class="acp-screw tr"></div>
            <div class="acp-screw bl"></div>
            <div class="acp-screw br"></div>
            <div class="acp-header" id="acp-drag-handle">
                <div><span class="acp-title-dot"></span>ACP-2 CABIN INTERPHONE</div>
                <button class="acp-close-btn" id="acp-hide-btn" title="Hide Panel">✕</button>
            </div>
            <div class="acp-lcd">
                <div class="acp-lcd-text" id="acp-lcd-text">PA READY // STBY</div>
                <div class="acp-tx-badge">TX <span class="acp-tx-led" id="acp-tx-led"></span></div>
            </div>
            <div class="acp-switches">
                <button class="acp-sw active" id="sw-auto">AUTO</button>
                <button class="acp-sw active" id="sw-belt">BELTS: ON</button>
                <button class="acp-sw active" id="sw-dsp">CABIN EQ</button>
                <button class="acp-sw" id="sw-mp3">CHIME</button>
                <button class="acp-sw" id="sw-rst">FLT RST</button>
            </div>
            <div class="acp-grid" id="acp-korry-grid"></div>
            <div class="acp-handset">
                <button class="acp-btn role" id="acp-role-btn" title="Toggle Handset Voice">CAPT</button>
                <input class="acp-input" id="acp-custom-text" type="text" placeholder="Custom PA message..." />
                <button class="acp-btn ptt" id="acp-ptt-btn">PTT</button>
                <button class="acp-btn cut" id="acp-cut-btn">CUT</button>
            </div>
            <div class="acp-footer">
                <span>PA GAIN</span>
                <input class="acp-vol" id="acp-vol-slider" type="range" min="0" max="1" step="0.05" value="${SETTINGS.masterVolume}" />
                <span id="acp-vol-val">${Math.round(SETTINGS.masterVolume * 100)}%</span>
            </div>
            <input type="file" id="acp-file-input" accept=".mp3,audio/*" style="display:none" />
        `;
        document.body.appendChild(panel);
        panelRootEl = panel;
        lcdTextEl = document.getElementById("acp-lcd-text");
        txLedEl = document.getElementById("acp-tx-led");

        const grid = document.getElementById("acp-korry-grid");
        ANNOUNCEMENTS.forEach((item) => {
            const btn = document.createElement("button");
            btn.className = "acp-korry";
            btn.dataset.id = item.id;
            btn.dataset.role = item.role;
            btn.innerHTML = `
                <div class="acp-korry-top">
                    <span>${item.code}</span>
                    <span class="acp-korry-bar"></span>
                </div>
                <div class="acp-korry-sub">${item.label}</div>
            `;
            btn.addEventListener("click", () => {
                btn.classList.add("triggered");
                if (item.id === "seatbelt_off") setSeatbeltState(false, true);
                if (item.id === "turbulence" || item.id === "top_of_descent") setSeatbeltState(true, true);
                broadcastAnnouncement(item);
            });
            grid.appendChild(btn);
        });

        document.getElementById("acp-hide-btn").addEventListener("click", () => setPanelVisibility(false));

        const swAuto = document.getElementById("sw-auto");
        swAuto.addEventListener("click", () => {
            SETTINGS.autoTriggersEnabled = !SETTINGS.autoTriggersEnabled;
            swAuto.classList.toggle("active", SETTINGS.autoTriggersEnabled);
            updateStatusDisplay(SETTINGS.autoTriggersEnabled ? "AUTO TRIG: ON" : "AUTO TRIG: OFF", isTransmitting);
        });

        const swBelt = document.getElementById("sw-belt");
        swBelt.addEventListener("click", () => {
            setSeatbeltState(!SETTINGS.seatbeltSignOn, false);
            updateStatusDisplay(SETTINGS.seatbeltSignOn ? "SEATBELTS: ON" : "SEATBELTS: OFF", isTransmitting);
        });

        const swDsp = document.getElementById("sw-dsp");
        swDsp.addEventListener("click", () => {
            SETTINGS.cabinEqEnabled = !SETTINGS.cabinEqEnabled;
            SETTINGS.cabinReverbEnabled = SETTINGS.cabinEqEnabled;
            swDsp.classList.toggle("active", SETTINGS.cabinEqEnabled);
            updateStatusDisplay(SETTINGS.cabinEqEnabled ? "CABIN DSP: ON" : "CABIN DSP: OFF", isTransmitting);
        });

        const fileInput = document.getElementById("acp-file-input");
        const swMp3 = document.getElementById("sw-mp3");
        swMp3.addEventListener("click", () => fileInput.click());
        fileInput.addEventListener("change", (e) => {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                customChimeDataUrl = reader.result;
                swMp3.classList.add("active");
                swMp3.textContent = "LOCAL";
                updateStatusDisplay("CHIME: LOCAL MP3", false);
            };
            reader.readAsDataURL(file);
        });

        document.getElementById("sw-rst").addEventListener("click", () => {
            document.querySelectorAll(".acp-korry").forEach((b) => b.classList.remove("triggered"));
            resetFlightState();
        });

        const roleBtn = document.getElementById("acp-role-btn");
        roleBtn.addEventListener("click", () => {
            SETTINGS.customRole = SETTINGS.customRole === "CAPT" ? "CREW" : "CAPT";
            roleBtn.textContent = SETTINGS.customRole;
            roleBtn.classList.toggle("crew", SETTINGS.customRole === "CREW");
        });

        const customInput = document.getElementById("acp-custom-text");
        const sendCustom = () => {
            const text = customInput.value.trim();
            if (!text) return;
            broadcastAnnouncement({
                id: "custom",
                code: "PA",
                label: "HANDSET PA",
                role: SETTINGS.customRole,
                file: null,
                text
            });
        };
        document.getElementById("acp-ptt-btn").addEventListener("click", sendCustom);
        customInput.addEventListener("keydown", (e) => {
            e.stopPropagation();
            if (e.key === "Enter") sendCustom();
        });

        document.getElementById("acp-cut-btn").addEventListener("click", stopAllAudio);

        const volSlider = document.getElementById("acp-vol-slider");
        const volVal = document.getElementById("acp-vol-val");
        volSlider.addEventListener("input", () => {
            SETTINGS.masterVolume = parseFloat(volSlider.value);
            volVal.textContent = `${Math.round(SETTINGS.masterVolume * 100)}%`;
            if (activeAudio) activeAudio.volume = SETTINGS.masterVolume;
        });

        // Draggable bezel
        const handle = document.getElementById("acp-drag-handle");
        let dragging = false, offsetX = 0, offsetY = 0;
        handle.addEventListener("mousedown", (e) => {
            if (e.target.id === "acp-hide-btn") return;
            dragging = true;
            const rect = panel.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
        });
        window.addEventListener("mousemove", (e) => {
            if (!dragging) return;
            panel.style.left = `${Math.max(4, Math.min(window.innerWidth - panel.offsetWidth - 4, e.clientX - offsetX))}px`;
            panel.style.top = `${Math.max(4, Math.min(window.innerHeight - panel.offsetHeight - 4, e.clientY - offsetY))}px`;
            panel.style.right = "auto";
            panel.style.bottom = "auto";
        });
        window.addEventListener("mouseup", () => { dragging = false; });
    }

    // Global '/' hotkey listener (ignores typing inside chat/inputs)
    window.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable)) return;
        if (e.key === SETTINGS.toggleKey) {
            e.preventDefault();
            e.stopPropagation();
            buildCockpitPanel();
            setPanelVisibility(!panelVisible);
        }
    }, true);

    setTimeout(() => {
        buildCockpitPanel();
        setInterval(monitorTelemetry, 1500);
    }, 1500);
})();

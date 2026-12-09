<div align="center">

# ✈️ GeoFS Flight Deck ACP — Cabin Interphone & PA System

**A realistic cockpit pedestal Audio Control Panel (ACP-2) and Cabin Public Address (PA) Interphone userscript for GeoFS (Live & 4.0 Beta).**

[![Version](https://img.shields.io/badge/version-1.4.0-3fb950?style=for-the-badge)](https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System/main/geofs-cockpit-acp-pa-v1.5.0.user.js)
[![GeoFS](https://img.shields.io/badge/GeoFS-Live%20%26%204.0%20Beta-388bfd?style=for-the-badge)](https://www.geo-fs.com/geofs.php)
[![Zero Extra Downloads](https://img.shields.io/badge/Audio-Streamed%20Automatically-f59e0b?style=for-the-badge)](#1-click-installation)

<br>

### [👉 CLICK HERE TO INSTALL USERSCRIPT (v1.4.0)](https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System/main/geofs-cockpit-acp-pa-v1.4.0.user.js)
*(Requires Tampermonkey — no extra audio downloads needed!)*

</div>

---

## 📖 Overview

**GeoFS Flight Deck ACP** brings authentic airline cabin crew and flight-deck announcements directly into your browser simulator. Designed to look and behave like an airliner pedestal radio unit, it stays **completely hidden on startup** so your cockpit view remains unobstructed—just press **`/`** whenever you want to bring up the panel.

---

## ✨ Key Features

* **🎙️ 17 Studio-Quality Neural Announcements:** Pre-recorded British Cabin Crew (`en-GB-SoniaNeural`) and Flight Deck Captain (`en-US-AndrewNeural`) voice tracks streamed automatically from this repository.
* **🔊 Real Aircraft Cabin Acoustics:** Routes voice audio through a custom Web Audio DSP chain featuring an overhead speaker bandpass EQ (`340 Hz – 3.3 kHz`), dynamic voice compression, fuselage slapback reverb, and tactile handset PTT relay clicks.
* **🤖 Smart Flight-Phase Telemetry Automation:** Monitors your aircraft's ground contact, airspeed, altitude, vertical speed, and throttle to automatically trigger announcements at the right stage of flight—including **Go-Around / Missed Approach** detection.
* **🔔 Interactive Fasten Seatbelt Sign:** Toggle the cabin seatbelt sign (`BELTS: ON/OFF`) manually or automatically at cruise, turbulence, descent, and gate arrival—complete with a single-tone cockpit chime.
* **🗣️ Live Custom Handset Broadcasts:** Type any custom message into the flight-deck handset, switch between **CAPT** (Captain) and **CREW** (Flight Attendant) voices, and press **PTT** to broadcast live.
* **🖥️ Uncluttered Cockpit Footprint:** Starts hidden when GeoFS loads. Toggle visibility anytime with **`/`**, drag the bezel anywhere on screen, and adjust volume with the **PA GAIN** slider.

---

## 🖥️ Cockpit Panel Preview

```text
+-------------------------------------------------------------------+
| ● ACP-2 CABIN INTERPHONE                                      [✕] |
+-------------------------------------------------------------------+
|  PA READY // STBY                                        TX (●)   |
+-------------------------------------------------------------------+
| [ AUTO ]  [ BELTS: ON ]  [ CABIN EQ ]  [ CHIME ]  [ FLT RST ]     |
+-------------------------------------------------------------------+
| [ BRD | ▬▬ ]        [ ARM | ▬▬ ]        [ DLY | ▬▬ ]              |
|   BOARDING            DOORS ARM           ATC DELAY               |
|                                                                   |
| [ TXO | ▬▬ ]        [ SAF | ▬▬ ]        [ T/O | ▬▬ ]              |
|   TAXI OUT            SAFETY              TAKEOFF                 |
|                                                                   |
| [ 10K | ▬▬ ]        [ SBT | ▬▬ ]        [ CRZ | ▬▬ ]              |
|   10,000 FT           BELTS OFF           CRUISE                  |
|                                                                   |
| [ TRB | ▬▬ ]        [ HLD | ▬▬ ]        [ TOD | ▬▬ ]              |
|   TURB ALERT          HOLDING             DESCENT                 |
|                                                                   |
| [ LND | ▬▬ ]        [ G/A | ▬▬ ]        [ TDN | ▬▬ ]              |
|   APPROACH            GO-AROUND           TOUCHDOWN               |
|                                                                   |
| [ TXI | ▬▬ ]        [ DSM | ▬▬ ]                                  |
|   TAXI IN             DISARM                                      |
+-------------------------------------------------------------------+
| [ CAPT ] [ Custom PA message...                   ] [ PTT ] [CUT] |
+-------------------------------------------------------------------+
| PA GAIN  [===================●===]  90%                           |
+-------------------------------------------------------------------+
```

> **💡 Tip:** You can replace this diagram with a real in-game screenshot anytime by uploading a screenshot (e.g., `preview.png`) to your repository and adding `![ACP-2 Preview](preview.png)`.

---

## 🚀 1-Click Installation

You do **not** need to download any `.mp3` files manually—everything streams automatically once the script is installed:

1. **Install a Userscript Manager:**
   * Chrome / Edge / Brave / Opera: **[Tampermonkey](https://www.tampermonkey.net/)**
   * Firefox: **[Tampermonkey for Firefox](https://addons.mozilla.org/firefox/addon/tampermonkey/)**
2. **Install the Script:**
   * Click **[👉 Install GeoFS Flight Deck ACP v1.4.0](https://raw.githubusercontent.com/ismailovisroilzhon-aloliz/GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System/main/geofs-cockpit-acp-pa-v1.4.0.user.js)**.
   * Tampermonkey will open an installation screen—click **Install**.
3. **Launch GeoFS:**
   * Open **[GeoFS Live](https://www.geo-fs.com/geofs.php)** or **[GeoFS 4.0 Beta](https://beta.geo-fs.com/geofs.php)**.
   * Click **Fly!**, then press **`/`** (forward slash) on your keyboard to open the ACP-2 panel.

---

## 🎛️ Panel Controls & Shortcuts

| Control / Key | Description |
| :--- | :--- |
| **`/`** *(Forward Slash)* | **Show / Hide** the ACP-2 cockpit panel (ignored while typing in chat or text boxes). |
| **Drag Top Header** | Click and drag `ACP-2 CABIN INTERPHONE` to move the panel anywhere on screen. |
| **`AUTO`** | Enables or disables automatic flight-phase announcements. |
| **`BELTS: ON / OFF`** | Toggles the cabin fasten-seatbelt sign with a single-tone cockpit chime. |
| **`CABIN EQ`** | Toggles the overhead speaker bandpass EQ and fuselage cabin reverb. |
| **`CHIME`** | *(Optional)* Upload your own `.mp3` chime file from your computer to override the default chime. |
| **`FLT RST`** | Resets all triggered flight phases and illuminated Korry indicators for your next flight leg. |
| **`CAPT / CREW`** | Switches the voice role used when broadcasting custom text from the handset. |
| **`PTT`** | Plays the chime and broadcasts whatever custom text you typed into the handset input. |
| **`CUT`** | Immediately aborts and silences any active PA transmission. |
| **`PA GAIN`** | Adjusts master announcement and chime volume (`0% – 100%`). |

---

## 📋 Complete Announcement & Auto-Trigger Reference

* **Cyan Korry Indicator (`▬▬`)** = Cabin Crew (`en-GB-SoniaNeural`)
* **Amber Korry Indicator (`▬▬`)** = Flight Deck Captain (`en-US-AndrewNeural`)

| Code | Announcement | Crew Role | Automatic Flight Trigger Condition |
| :--- | :--- | :---: | :--- |
| **`BRD`** | **Boarding** | Cabin Crew | Manual button |
| **`ARM`** | **Doors Arm & Cross-Check** | Cabin Crew | Manual button |
| **`DLY`** | **ATC Ground Delay** | Captain | Manual button |
| **`TXO`** | **Taxi Out** | Captain | Rolling on ground before takeoff (`4–28 kts`, moderate throttle) |
| **`SAF`** | **Safety Briefing** | Cabin Crew | Manual button |
| **`T/O`** | **Takeoff Preparation** | Cabin Crew | High throttle takeoff roll (`> 72%` throttle, `30–95 kts`) |
| **`10K`** | **10,000 ft Climb** | Cabin Crew | Climbing past `10,000 ft` (`VS > +300 fpm`) |
| **`SBT`** | **Seatbelt Sign Off** | Cabin Crew | Manual button *(auto-triggered during Cruise)* |
| **`CRZ`** | **Cruise & Service** | Captain | Level flight at or above `18,000 ft` (`|VS| < 350 fpm`) |
| **`TRB`** | **Turbulence Alert** | Cabin Crew | Sudden severe vertical speed excursion (`|VS| > 2,800 fpm` above `4,000 ft`) |
| **`HLD`** | **Holding Pattern** | Captain | Manual button |
| **`TOD`** | **Top of Descent** | Captain | Descending below `22,000 ft` after reaching cruise (`VS < -650 fpm`) |
| **`LND`** | **Final Approach** | Cabin Crew | Descending below `2,600 ft` (`VS < -150 fpm`) |
| **`G/A`** | **Go-Around / Missed Approach** | Captain | Rapid climb (`VS > +900 fpm`) with high power (`> 85%`) below `2,200 ft` after approach |
| **`TDN`** | **Touchdown & Welcome** | Cabin Crew | Ground contact after flight below `65 kts` |
| **`TXI`** | **Taxi In to Gate** | Captain | Taxiing after touchdown (`4–22 kts`) |
| **`DSM`** | **Gate Arrival & Disarm Doors** | Cabin Crew | Aircraft stopped at gate after landing (`< 3 kts`, idle throttle) |

---

## 🛠️ Troubleshooting

* **Panel doesn't open when pressing `/`:**
  * Make sure Tampermonkey is enabled in your browser extensions bar and the script is toggled **ON**.
  * Click once on the GeoFS simulator canvas (not inside the multiplayer chat box) before pressing **`/`**.
* **No sound plays when clicking a button:**
  * Browsers block audio until you interact with the page—click **Fly!** or click anywhere in GeoFS first, and verify **PA GAIN** is above `0%`.
  * Check that your `audio/` folder on GitHub contains `chime.mp3` and `01_boarding.mp3` through `17_go_around.mp3`.

---

## 📁 Repository Structure

```text
GeoFS-Flight-Deck-ACP-Cabin-Interphone-PA-System/
├── audio/
│   ├── chime.mp3
│   ├── 01_boarding.mp3 ... 11_disarm_doors.mp3
│   └── 12_taxi_out.mp3 ... 17_go_around.mp3
├── geofs-cockpit-acp-pa-v1.4.0.user.js
└── README.md
```

---

<div align="center">
Made for the GeoFS Virtual Aviation Community 🛫
</div>

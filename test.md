# QR-code (Figma Plugin)

Figma plugin focused on generating QR codes for optical data transmission.

## Features

* **Static QR Code (SVG):** Generates QR codes for links, plain text, and Wi-Fi networks (WPA/WPA2/WPA3, WEP, or open/hidden networks) with configurable error correction levels (L, M, Q, H).
* **Direct Figma Insertion:** Inserts the generated QR code directly onto the Figma canvas in crisp vector (`SVG`) format.
* **QR Code Sequences for Optical Transmission (up to 4 MB):** Generates QR code sequences for transmitting text payloads up to 4 MB, designed for prototyping data transfer in extreme, isolated, or wireless-restricted environments (such as underwater settings or areas with high electromagnetic interference), featuring adjustable FPS, bytes per frame, grid layouts from 1×1 to 2×3, display size, fountain codes, and automatic gzip compression.
* **Privacy and Security:** Runs entirely within the local plugin environment with no external network requests (`allowedDomains: ["none"]`).

## Roadmap / Future Improvements

* **Video Export:** Add support for exporting and downloading the animated QR code sequence as a video file.

## Credits and Base Project

This project is a derivative work adapted for the Figma plugin ecosystem from the original project:

* **Original project:** [Decimen-optical-transfer](https://github.com/bashalarmistalt/decimen-optical-transfer/tree/main)
* **Modifications (2026):** UI adaptation for Figma plugins, implementation of a static SVG QR code generator (with Wi-Fi support), and integration with Figma's vector insertion API.

## Installation (Local Development)

1. Clone or download this repository to your computer.
2. Open **Figma Desktop**.
3. Go to **Plugins** > **Development** > **Import plugin from manifest...**
4. Select the `manifest.json` file located in the root directory of this project.

## License

This software is distributed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.

* In compliance with the terms of the AGPL-3.0, the complete source code of this modified version is publicly available in this repository under the same license.
* See the [`LICENSE`](./LICENSE) file in the root directory of this repository for the full license terms.
* **Disclaimer of warranty:** This program is distributed in the hope that it will be useful, but WITHOUT ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE (distributed *as is*).
import * as THREE from "three";

/**
 * Screens, paper and decals are painted on a 2D canvas at runtime instead of being downloaded:
 * no image requests, no font CDN, and the drawings stay in the site's own palette and type.
 */

const C = {
  paper: "#eef3f8",
  sheet: "#f6f8fc",
  ink: "#163457",
  grid: "#bcd0e3",
  accent: "#1f5fd1",
  stamp: "#b4362c",
  blueprint: "#123a6b",
  line: "#cfe0f5",
};

/** The page's own font stack (next/font gives it a generated family name). */
function fontStack(): string {
  if (typeof document === "undefined") return "sans-serif";
  return getComputedStyle(document.body).fontFamily || "sans-serif";
}

export function paint(w: number, h: number, draw: (g: CanvasRenderingContext2D, font: string) => void): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d")!;
  draw(g, fontStack());
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function bar(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  g.fillStyle = color;
  g.beginPath();
  g.roundRect(x, y, w, h, Math.min(h / 2, 10));
  g.fill();
}

/** PrepNova on the monitor: a practice question with answer choices and a progress ring. */
export function prepnovaScreen() {
  return paint(1024, 590, (g, font) => {
    g.fillStyle = "#f4f7fb";
    g.fillRect(0, 0, 1024, 590);
    g.fillStyle = C.accent;
    g.fillRect(0, 0, 1024, 72);
    g.fillStyle = "#fff";
    g.font = `600 38px ${font}`;
    g.fillText("PrepNova", 36, 49);
    g.font = `400 24px ${font}`;
    g.globalAlpha = 0.85;
    g.fillText("prepnova.uz", 850, 47);
    g.globalAlpha = 1;

    bar(g, 36, 104, 640, 452, "#ffffff");
    g.fillStyle = C.ink;
    g.font = `600 26px ${font}`;
    g.fillText("Reading practice", 68, 152);
    for (let i = 0; i < 4; i++) bar(g, 68, 178 + i * 26, i === 3 ? 360 : 570, 12, "#d6e0ec");
    const choices = ["A", "B", "C", "D"];
    choices.forEach((c, i) => {
      const y = 310 + i * 58;
      const right = i === 2;
      bar(g, 68, y, 570, 44, right ? "#dff3e4" : "#f1f5fa");
      g.strokeStyle = right ? "#2f9e5b" : "#c9d6e6";
      g.lineWidth = 2;
      g.beginPath();
      g.roundRect(68, y, 570, 44, 10);
      g.stroke();
      g.fillStyle = right ? "#2f9e5b" : C.ink;
      g.font = `600 22px ${font}`;
      g.fillText(c, 88, y + 30);
      bar(g, 124, y + 17, 220 + ((i * 97) % 180), 10, right ? "#9fd8b2" : "#d6e0ec");
    });

    bar(g, 708, 104, 280, 452, "#ffffff");
    g.lineWidth = 18;
    g.strokeStyle = "#e3eaf3";
    g.beginPath();
    g.arc(848, 250, 80, 0, Math.PI * 2);
    g.stroke();
    g.strokeStyle = C.accent;
    g.beginPath();
    g.arc(848, 250, 80, -Math.PI / 2, Math.PI * 0.95);
    g.stroke();
    g.fillStyle = C.ink;
    g.font = `600 30px ${font}`;
    g.textAlign = "center";
    g.fillText("Band 7", 848, 261);
    g.font = `400 20px ${font}`;
    g.fillText("target", 848, 380);
    g.textAlign = "left";
    for (let i = 0; i < 3; i++) bar(g, 740, 410 + i * 34, 216 - i * 40, 14, "#d6e0ec");
  });
}

/** Reja on the phone: today's plan with ticked tasks and a time strip. */
export function rejaScreen() {
  return paint(360, 720, (g, font) => {
    g.fillStyle = "#f7f8fb";
    g.fillRect(0, 0, 360, 720);
    g.fillStyle = C.ink;
    g.font = `600 40px ${font}`;
    g.fillText("Reja", 28, 78);
    g.font = `400 20px ${font}`;
    g.globalAlpha = 0.7;
    g.fillText("Today", 28, 112);
    g.globalAlpha = 1;
    const tasks = [true, true, false, false, false];
    tasks.forEach((done, i) => {
      const y = 150 + i * 74;
      bar(g, 20, y, 320, 58, "#ffffff");
      g.strokeStyle = done ? "#2f9e5b" : "#9fb2c8";
      g.lineWidth = 3;
      g.strokeRect(40, y + 17, 24, 24);
      if (done) {
        g.beginPath();
        g.moveTo(44, y + 29);
        g.lineTo(51, y + 36);
        g.lineTo(61, y + 21);
        g.stroke();
      }
      bar(g, 82, y + 23, 150 + ((i * 53) % 90), 12, done ? "#c7d3e0" : "#8aa0b8");
    });
    g.fillStyle = C.ink;
    g.font = `600 20px ${font}`;
    g.fillText("Focus time", 28, 548);
    const blocks = [0.3, 0.6, 0.45, 0.9, 0.7, 0.2, 0.5];
    blocks.forEach((b, i) => bar(g, 28 + i * 44, 680 - b * 100, 30, b * 100, i === 3 ? C.accent : "#b9cbe0"));
  });
}

/** Fallback for the till until (or unless) the real Asha screenshot loads. */
export function tillPlaceholder() {
  return paint(640, 400, (g, font) => {
    g.fillStyle = "#f4f7fb";
    g.fillRect(0, 0, 640, 400);
    g.fillStyle = "#0f766e";
    g.fillRect(0, 0, 640, 54);
    g.fillStyle = "#fff";
    g.font = `600 28px ${font}`;
    g.fillText("Asha Market", 24, 37);
    for (let i = 0; i < 6; i++) bar(g, 24, 80 + i * 44, 360, 30, "#ffffff");
    bar(g, 410, 80, 206, 290, "#ffffff");
    bar(g, 430, 300, 166, 50, "#0f766e");
  });
}

/** Chessboard top with a wooden border. */
export function chessTop() {
  return paint(512, 512, (g) => {
    g.fillStyle = "#4a2f1c";
    g.fillRect(0, 0, 512, 512);
    const s = 56;
    const o = (512 - s * 8) / 2;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        g.fillStyle = (r + c) % 2 === 0 ? "#ead9b6" : "#86603e";
        g.fillRect(o + c * s, o + r * s, s, s);
      }
    }
  });
}

/** The cloth-bound sketchbook cover, a nod to the old book. */
export function sketchbookCover() {
  return paint(512, 366, (g, font) => {
    g.fillStyle = "#1c3c66";
    g.fillRect(0, 0, 512, 366);
    g.strokeStyle = "rgba(220,230,245,0.55)";
    g.lineWidth = 3;
    g.strokeRect(24, 24, 464, 318);
    g.fillStyle = "#dfe7f2";
    g.font = `600 44px ${font}`;
    g.fillText("Sketchbook", 52, 96);
    g.font = `400 24px ${font}`;
    g.fillText("Asedu", 54, 132);
    g.strokeStyle = "#dfe7f2";
    g.lineWidth = 2.5;
    g.beginPath();
    g.arc(390, 250, 52, 0, Math.PI * 2);
    g.moveTo(390, 186);
    g.lineTo(390, 314);
    g.moveTo(326, 250);
    g.lineTo(454, 250);
    g.stroke();
  });
}

/** Envelope face: flap lines, address lines and a red postage stamp. */
export function envelopeTop() {
  return paint(512, 334, (g, font) => {
    g.fillStyle = "#efe6d2";
    g.fillRect(0, 0, 512, 334);
    g.strokeStyle = "rgba(90,70,40,0.35)";
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(256, 170);
    g.lineTo(512, 0);
    g.stroke();
    g.fillStyle = C.stamp;
    g.fillRect(410, 26, 74, 88);
    g.strokeStyle = "#f3e9d6";
    g.lineWidth = 3;
    g.setLineDash([6, 5]);
    g.strokeRect(416, 32, 62, 76);
    g.setLineDash([]);
    g.fillStyle = "#f3e9d6";
    g.font = `600 22px ${font}`;
    g.fillText("UZ", 432, 80);
    g.fillStyle = C.ink;
    g.font = `400 24px ${font}`;
    g.fillText("To: Asedu", 180, 238);
    for (let i = 0; i < 2; i++) bar(g, 180, 258 + i * 24, 220 - i * 60, 8, "rgba(22,52,87,0.45)");
  });
}

/** A pinned blueprint sheet for the wall. `kind` picks the drawing. */
export function blueprintSheet(kind: 0 | 1 | 2) {
  return paint(512, 384, (g) => {
    g.fillStyle = C.blueprint;
    g.fillRect(0, 0, 512, 384);
    g.strokeStyle = "rgba(207,224,245,0.18)";
    g.lineWidth = 1;
    for (let x = 0; x <= 512; x += 16) {
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 384);
      g.stroke();
    }
    for (let y = 0; y <= 384; y += 16) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(512, y);
      g.stroke();
    }
    g.strokeStyle = C.line;
    g.lineWidth = 2.5;
    g.strokeRect(14, 14, 484, 356);
    g.beginPath();
    if (kind === 0) {
      g.rect(80, 70, 260, 170);
      g.moveTo(80, 100);
      g.lineTo(340, 100);
      g.moveTo(170, 240);
      g.lineTo(150, 300);
      g.moveTo(250, 240);
      g.lineTo(270, 300);
      g.moveTo(130, 300);
      g.lineTo(290, 300);
      g.moveTo(400, 120);
      g.arc(400, 160, 40, -Math.PI / 2, Math.PI * 1.5);
    } else if (kind === 1) {
      g.arc(256, 192, 110, 0, Math.PI * 2);
      g.moveTo(326, 192);
      g.arc(256, 192, 70, 0, Math.PI * 2);
      g.moveTo(256, 60);
      g.lineTo(256, 324);
      g.moveTo(124, 192);
      g.lineTo(388, 192);
    } else {
      for (let i = 0; i < 4; i++) g.rect(60 + i * 105, 90 + (i % 2) * 40, 80, 120);
      g.moveTo(100, 300);
      g.lineTo(420, 300);
    }
    g.stroke();
    g.strokeRect(370, 310, 128, 60);
  });
}

/** Drafting mat on the desk: blueprint grid with a frame. */
export function draftingMat() {
  return paint(1024, 512, (g) => {
    g.fillStyle = "#17365c";
    g.fillRect(0, 0, 1024, 512);
    for (let x = 0; x <= 1024; x += 16) {
      g.strokeStyle = x % 128 === 0 ? "rgba(207,224,245,0.35)" : "rgba(207,224,245,0.12)";
      g.lineWidth = x % 128 === 0 ? 2 : 1;
      g.beginPath();
      g.moveTo(x, 0);
      g.lineTo(x, 512);
      g.stroke();
    }
    for (let y = 0; y <= 512; y += 16) {
      g.strokeStyle = y % 128 === 0 ? "rgba(207,224,245,0.35)" : "rgba(207,224,245,0.12)";
      g.lineWidth = y % 128 === 0 ? 2 : 1;
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(1024, y);
      g.stroke();
    }
  });
}

/** Faint drafting grid for the wall; repeated across it. */
export function wallGrid() {
  const tex = paint(256, 256, (g) => {
    g.fillStyle = "#14243a";
    g.fillRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(140,184,255,0.10)";
    g.lineWidth = 2;
    g.strokeRect(0, 0, 256, 256);
    g.strokeStyle = "rgba(140,184,255,0.05)";
    g.lineWidth = 1;
    for (let i = 32; i < 256; i += 32) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 256);
      g.moveTo(0, i);
      g.lineTo(256, i);
      g.stroke();
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(10, 4);
  return tex;
}

/** Night sky seen through the window: deep blue fading up, a few stars and a pale moon. */
export function moonSky() {
  return paint(256, 512, (g) => {
    const sky = g.createLinearGradient(0, 0, 0, 512);
    sky.addColorStop(0, "#0e1c33");
    sky.addColorStop(0.65, "#1d3558");
    sky.addColorStop(1, "#2c4a72");
    g.fillStyle = sky;
    g.fillRect(0, 0, 256, 512);
    // Fixed star positions so the sky looks the same on every visit.
    const stars = [
      [28, 40, 1.4], [92, 22, 1], [150, 64, 1.2], [214, 30, 1], [60, 120, 1], [200, 140, 1.5],
      [120, 170, 1], [30, 230, 1.2], [230, 250, 1], [96, 300, 1], [170, 330, 1.2], [44, 380, 1],
    ];
    g.fillStyle = "#e6eef8";
    for (const [x, y, r] of stars) {
      g.globalAlpha = 0.5 + (r - 1) * 0.8;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    // Moon with a soft halo.
    const halo = g.createRadialGradient(176, 110, 14, 176, 110, 70);
    halo.addColorStop(0, "rgba(230,238,248,0.35)");
    halo.addColorStop(1, "rgba(230,238,248,0)");
    g.fillStyle = halo;
    g.fillRect(100, 40, 160, 150);
    g.fillStyle = "#dfe8f5";
    g.beginPath();
    g.arc(176, 110, 22, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "rgba(160,180,210,0.35)";
    for (const [x, y, r] of [[168, 104, 5], [184, 118, 3.5], [172, 121, 2.5]]) {
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    // Distant rooftops along the bottom.
    g.fillStyle = "#0b1524";
    g.beginPath();
    g.moveTo(0, 512);
    for (const [x, y] of [[0, 470], [40, 470], [40, 452], [90, 452], [90, 480], [130, 480], [130, 440], [150, 428], [170, 440], [170, 466], [220, 466], [220, 456], [256, 456]]) g.lineTo(x, y);
    g.lineTo(256, 512);
    g.fill();
    g.fillStyle = "#ffd29a";
    g.globalAlpha = 0.6;
    for (const [x, y] of [[56, 462], [140, 450], [196, 474]]) g.fillRect(x, y, 5, 6);
    g.globalAlpha = 1;
  });
}

/** Dark woven rug under the desk: a muted field with a border stripe. */
export function rugWeave() {
  return paint(512, 320, (g) => {
    g.fillStyle = "#22324a";
    g.fillRect(0, 0, 512, 320);
    g.strokeStyle = "rgba(230,238,248,0.04)";
    g.lineWidth = 1;
    for (let y = 0; y < 320; y += 4) {
      g.beginPath();
      g.moveTo(0, y);
      g.lineTo(512, y);
      g.stroke();
    }
    g.strokeStyle = "#344a6a";
    g.lineWidth = 12;
    g.strokeRect(18, 18, 476, 284);
    g.strokeStyle = "rgba(180,54,44,0.8)";
    g.lineWidth = 3;
    g.strokeRect(34, 34, 444, 252);
  });
}

figma.showUI(__html__, { width: 560, height: 760 });

figma.ui.onmessage = async (msg) => {
  if (!msg || typeof msg.type !== "string") return;

  if (msg.type === "insert-qr-svg") {
    try {
      if (typeof msg.svg !== "string" || !msg.svg.trim()) {
        throw new Error("Conteúdo SVG inválido ou vazio.");
      }

      const node = figma.createNodeFromSvg(msg.svg);
      node.name = "QR Code SVG";
      const { x, y } = figma.viewport.center;
      node.x = Math.round(x - node.width / 2);
      node.y = Math.round(y - node.height / 2);

      figma.currentPage.appendChild(node);
      figma.currentPage.selection = [node];
      figma.viewport.scrollAndZoomIntoView([node]);
      figma.notify("QR code SVG inserido no canvas.");
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : String(err);
      figma.notify(`Erro ao inserir SVG: ${errorMsg}`, { error: true });
    }
    return;
  }

  if (msg.type === "insert-qr-frames") {
    try {
      const frames = Array.isArray(msg.frames) ? msg.frames : [];
      if (frames.length === 0) {
        throw new Error("Nenhum quadro de QR code foi enviado.");
      }

      const gap = 24;
      const columns = Math.min(frames.length, 4);
      const center = figma.viewport.center;
      const created = [];

      const baseW = Number(frames[0].width) || 360;
      const baseH = Number(frames[0].height) || 360;
      const totalGridW = columns * baseW + (columns - 1) * gap;
      const startX = Math.round(center.x - totalGridW / 2);
      const startY = Math.round(center.y - baseH / 2);

      for (let i = 0; i < frames.length; i++) {
        const frame = frames[i];
        const bytes = frame.bytes instanceof Uint8Array
          ? frame.bytes
          : new Uint8Array(frame.bytes);

        const w = Number(frame.width) || baseW;
        const h = Number(frame.height) || baseH;
        const name = typeof frame.name === "string" && frame.name.trim()
          ? frame.name.trim()
          : `QR Frame seq=${i}`;

        const image = figma.createImage(bytes);
        const rect = figma.createRectangle();
        rect.name = name;
        rect.resize(w, h);
        rect.fills = [
          {
            type: "IMAGE",
            scaleMode: "FILL",
            imageHash: image.hash
          }
        ];

        const col = i % columns;
        const row = Math.floor(i / columns);
        rect.x = startX + col * (w + gap);
        rect.y = startY + row * (h + gap);

        figma.currentPage.appendChild(rect);
        created.push(rect);
      }

      figma.currentPage.selection = created;
      figma.scrollAndZoomIntoView(created);

      figma.ui.postMessage({
        type: "insert-qr-frames-result",
        ok: true,
        count: created.length
      });
    } catch (err) {
      figma.ui.postMessage({
        type: "insert-qr-frames-result",
        ok: false,
        error: err instanceof Error ? err.message : String(err)
      });
    }
    return;
  }

  if (msg.type === "close") {
    figma.closePlugin();
  }
};
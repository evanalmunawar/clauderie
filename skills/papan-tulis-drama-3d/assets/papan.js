export function gambarPapan(ctx, t, butir) {
  const {width: W, height: H} = ctx.canvas;
  ctx.fillStyle = '#2e5a45'; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#6b4528'; ctx.lineWidth = H * .05; ctx.strokeRect(0, 0, W, H);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  for (const b of butir) {
    const k = Math.min(1, Math.max(0, (t - b.mulai) / (b.durasi ?? .9)));
    ctx.font = `${Math.round(H * (b.ukuran ?? .072))}px Kalam, "Comic Sans MS", cursive`; ctx.fillStyle = b.warna ?? '#fff';
    ctx.fillText(b.teks.slice(0, Math.floor(b.teks.length * k)), b.x * W, b.y * H);
  }
}

export function gambarTeks(ctx, teks) {
  if (!teks) return;
  const {width: W, height: H} = ctx.canvas, size = Math.round(Math.min(W, H) * .05);
  ctx.font = `bold ${size}px sans-serif`; ctx.textAlign = 'center'; ctx.lineJoin = 'round';
  const baris = [''];
  for (const kata of teks.split(' ')) {
    const coba = (baris.at(-1) + ' ' + kata).trim();
    if (ctx.measureText(coba).width > W * .9 && baris.at(-1)) baris.push(kata); else baris[baris.length - 1] = coba;
  }
  ctx.lineWidth = size * .22; ctx.strokeStyle = '#000b'; ctx.fillStyle = '#fff';
  baris.forEach((s, i) => { const y = H * .94 - (baris.length - 1 - i) * size * 1.25; ctx.strokeText(s, W / 2, y); ctx.fillText(s, W / 2, y); });
}

const lingkar = (n, f) => { for (let i = 0; i < n; i++) f(i/n*Math.PI*2, i); };
// daun memanjang dari (0,y,0) ke arah sudut a, miring ke bawah
const pelepah = (a, warna, y, a0, panjang, lebar, miring) => {
  const r = panjang/2*Math.cos(miring);
  a.bola(warna, Math.cos(a0)*r, y + panjang/2*Math.sin(miring), -Math.sin(a0)*r, panjang, .18, lebar, a0, miring);
};
const ALAM = {
  'Pohon Rindang'(a) {
    a.tab('#7a5233', 0, 1.3, 0, .55, 2.6, .55);
    a.bola('#4f9a45', 0, 3.6, 0, 3.2, 2.8, 3.2); a.bola('#66b355', .7, 4.5, .3, 2, 1.8, 2); a.bola('#438a3c', -.9, 3.2, .4, 1.9, 1.7, 1.9);
  },
  'Kelapa'(a) {
    for (let i = 0; i < 7; i++) a.tab(i % 2 ? '#a57c52' : '#96704a', i*i*.025, .45 + i*.85, 0, .55 - i*.03, .9, .55 - i*.03, 0, -i*.035);
    const geser = (w, x, ...r) => a.bola(w, x + 1.3, ...r);
    lingkar(7, t => pelepah({bola:geser}, '#3f9142', 6.2, t, 3.4, .8, -.28));
    lingkar(3, t => a.bola('#6b8e23', 1.3 + Math.cos(t)*.35, 5.8, Math.sin(t)*.35, .55, .65, .55));
  },
  'Pisang'(a) {
    a.tab('#8aa84a', 0, 1.3, 0, .45, 2.6, .45);
    lingkar(6, (t, i) => pelepah(a, i % 2 ? '#5cb04a' : '#74c35a', 2.5 + (i % 2)*.3, t, 2.6, 1.05, .45));
    for (let i = 0; i < 5; i++) a.bola('#f4d03f', .4, 2.2 - i*.16, .25, .28, .4, .28);
  },
  'Cemara'(a) {
    a.tab('#6e4a2e', 0, .6, 0, .45, 1.2, .45);
    for (let i = 0; i < 4; i++) a.kon(i % 2 ? '#2f6b45' : '#387a4f', 0, 1.8 + i*1.05, 0, 3 - i*.55, 1.8, 3 - i*.55);
  },
  'Semak'(a) { a.bola('#4f9a45', 0, .55, 0, 1.6, 1.2, 1.4); a.bola('#66b355', .75, .4, .2, 1, .85, 1); a.bola('#438a3c', -.7, .4, .1, 1.1, .9, 1); },
  'Bunga'(a) {
    lingkar(7, (t, i) => {
      const x = Math.cos(t)*.7, z = Math.sin(t)*.7, y = .55 + (i % 3)*.15;
      a.tab('#4f8a35', x, y/2, z, .07, y, .07); a.bola(['#f06292', '#ffd54f', '#ffffff', '#e8554e'][i % 4], x, y, z, .38, .26, .38); a.bola('#ffb300', x, y + .14, z, .14, .1, .14);
    });
  },
  'Rumput'(a) { lingkar(11, (t, i) => a.kon(i % 2 ? '#6fa03f' : '#83b84e', Math.cos(t)*(i % 3)*.25, .3 + (i % 3)*.06, Math.sin(t)*(i % 3)*.25, .18, .6 + (i % 3)*.15, .18)); },
  'Batu'(a) { a.bola('#8d8a84', 0, .45, 0, 1.6, 1, 1.2, .4); a.bola('#77746f', .85, .25, .35, .8, .6, .7); a.bola('#a09d96', -.75, .2, .45, .6, .45, .55); },
  'Pot Tanaman'(a) {
    a.tab('#b5603b', 0, .4, 0, .9, .8, .9); a.tab('#c97049', 0, .84, 0, 1.05, .14, 1.05);
    lingkar(6, (t, i) => pelepah(a, i % 2 ? '#3f9142' : '#57a84e', .9, t, 1, .4, .8));
  },
};

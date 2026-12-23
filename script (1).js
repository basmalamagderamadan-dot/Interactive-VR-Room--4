    // الخامات مرسومة بالكود، فمش محتاجين صور خارجية
    AFRAME.registerComponent('tex', {
      schema: { type: {default: 'wood'}, x: {default: 1}, y: {default: 1} },
      init: function () {
        const c = document.createElement('canvas');
        c.width = c.height = 512;
        const g = c.getContext('2d');
        const rect = (color, x, y, w, h) => { g.fillStyle = color; g.fillRect(x, y, w, h); };
        const noise = (n, size) => {
          for (let i = 0; i < n; i++)
            rect(Math.random() < 0.5 ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.08)',
                 Math.random() * 512, Math.random() * 512, size, size);
        };
        const type = this.data.type;

        if (type === 'wood') {
          for (let i = 0; i < 8; i++) {
            rect(['#a8744a', '#98663f', '#b37f52'][i % 3], i * 64, 0, 64, 512);
            for (let j = 0; j < 14; j++)
              rect('rgba(60,30,10,.18)', i * 64 + Math.random() * 60, 0, 1.5, 512);
            rect('#5e3b22', i * 64, 0, 3, 512);
            rect('#5e3b22', i * 64, (i * 190) % 512, 64, 3);
          }
        } else if (type === 'brick') {
          rect('#d8cfc4', 0, 0, 512, 512);
          for (let r = 0; r < 8; r++)
            for (let k = -1; k < 4; k++)
              rect(['#a9523d', '#b8604a', '#9c4935'][(r + k + 3) % 3],
                   k * 128 + (r % 2) * 64 + 4, r * 64 + 4, 120, 56);
          noise(5000, 3);
        } else if (type === 'plaster') {
          rect('#b9c7bd', 0, 0, 512, 512);
          noise(9000, 2);
        } else if (type === 'fabric') {
          rect('#1f6f78', 0, 0, 512, 512);
          for (let i = 0; i < 512; i += 6) {
            rect('rgba(255,255,255,.09)', i, 0, 2, 512);
            rect('rgba(0,0,0,.12)', 0, i, 512, 2);
          }
          noise(4000, 3);
        } else if (type === 'rug') {
          rect('#e8dcc3', 0, 0, 512, 512);
          g.lineWidth = 18;
          ['#24445c', '#c58a3d', '#24445c'].forEach((color, i) => {
            g.strokeStyle = color;
            g.strokeRect(20 + i * 40, 20 + i * 40, 472 - i * 80, 472 - i * 80);
          });
          noise(8000, 3);
        }

        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(this.data.x, this.data.y);
        t.anisotropy = 8;

        const apply = () => {
          const m = this.el.getObject3D('mesh').material;
          m.map = t;
          m.color.set('#ffffff');
          m.needsUpdate = true;
        };
        this.el.getObject3D('mesh') ? apply() : this.el.addEventListener('loaded', apply);
      }
    });

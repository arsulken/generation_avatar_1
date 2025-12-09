// Простая хеш-функция для строки → число
function hashStringToInt(str) {
  let hash = 0;
  if (!str) return Math.floor(Math.random() * 1_000_000_000);

  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0; // 32-bit
  }
  return Math.abs(hash);
}

// Детерминированный генератор случайных чисел по seed
function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Генератор случайного цвета
function randomColor(rnd) {
  const r = Math.floor(rnd() * 256);
  const g = Math.floor(rnd() * 256);
  const b = Math.floor(rnd() * 256);
  return `rgb(${r},${g},${b})`;
}

function generateAvatar(options = {}) {
  const size = options.size || 200;
  const shapesCount = options.shapes || 6;
  const baseColors = options.colors || [];
  const seedNumber = hashStringToInt(options.seed || `${Date.now()}-${Math.random()}`);
  const rnd = mulberry32(seedNumber);

  const shapesSvg = [];

  // Фон
  const bgColor = baseColors[0] || randomColor(rnd);
  shapesSvg.push(
    `<rect x="0" y="0" width="${size}" height="${size}" fill="${bgColor}" />`
  );

  // Слои фигур: круги и прямоугольники
  for (let i = 0; i < shapesCount; i++) {
    const x = Math.floor(rnd() * size);
    const y = Math.floor(rnd() * size);
    const maxRadius = size / 3;
    const radius = Math.floor(rnd() * maxRadius) + 10;

    const color = baseColors[i + 1] || randomColor(rnd);
    const opacity = 0.4 + rnd() * 0.5;

    if (rnd() > 0.5) {
      shapesSvg.push(
        `<circle cx="${x}" cy="${y}" r="${radius}" fill="${color}" fill-opacity="${opacity.toFixed(
          2
        )}" />`
      );
    } else {
      const width = radius + Math.floor(rnd() * maxRadius);
      const height = radius + Math.floor(rnd() * maxRadius);
      shapesSvg.push(
        `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${color}" fill-opacity="${opacity.toFixed(
          2
        )}" rx="${Math.floor(radius / 2)}" />`
      );
    }
  }

  const eyeRadius = size * 0.06;
  const eyeY = size * 0.35;
  const eyeOffsetX = size * 0.18;

  const leftEyeX = size / 2 - eyeOffsetX;
  const rightEyeX = size / 2 + eyeOffsetX;

  shapesSvg.push(
    `<circle cx="${leftEyeX}" cy="${eyeY}" r="${eyeRadius}" fill="white" />`
  );
  shapesSvg.push(
    `<circle cx="${rightEyeX}" cy="${eyeY}" r="${eyeRadius}" fill="white" />`
  );

  shapesSvg.push(
    `<circle cx="${leftEyeX}" cy="${eyeY}" r="${eyeRadius *
      0.4}" fill="black" />`
  );
  shapesSvg.push(
    `<circle cx="${rightEyeX}" cy="${eyeY}" r="${eyeRadius *
      0.4}" fill="black" />`
  );

  const mouthWidth = size * 0.35;
  const mouthHeight = size * 0.2;
  const mouthX = size / 2 - mouthWidth / 2;
  const mouthY = size * 0.5;

  shapesSvg.push(
    `<path d="M ${mouthX} ${mouthY} Q ${size / 2} ${mouthY +
      mouthHeight} ${mouthX + mouthWidth} ${mouthY}" stroke="black" stroke-width="${
      size * 0.03
    }" fill="transparent" stroke-linecap="round" />`
  );

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="${size}" height="${size}"
         viewBox="0 0 ${size} ${size}">
      ${shapesSvg.join('\n')}
    </svg>
  `;

  return svg.trim();
}

module.exports = {
  generateAvatar,
};

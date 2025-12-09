const sizeInput = document.getElementById('size-input');
const seedInput = document.getElementById('seed-input');
const randomBtn = document.getElementById('random-btn');
const byIdBtn = document.getElementById('by-id-btn');
const postBtn = document.getElementById('post-btn');
const avatarImg = document.getElementById('avatar-img');
const responseJson = document.getElementById('response-json');

function loadRandomAvatar() {
  const size = sizeInput.value || 200;
  const seed = seedInput.value.trim();
  const url = new URL('/api/avatars/random', window.location.origin);
  url.searchParams.set('size', size);
  if (seed) url.searchParams.set('seed', seed);
  url.searchParams.set('t', Date.now());

  avatarImg.src = url.toString();
  responseJson.textContent = '';
}

function loadAvatarById() {
  const size = sizeInput.value || 200;
  const url = new URL('/api/avatars/42', window.location.origin);
  url.searchParams.set('size', size);
  url.searchParams.set('t', Date.now());

  avatarImg.src = url.toString();
  responseJson.textContent = '// GET /api/avatars/42?size=' + size;
}

async function createCustomAvatar() {
  const size = parseInt(sizeInput.value, 10) || 200;
  const seed = seedInput.value.trim() || 'custom-seed';

  try {
    const response = await fetch('/api/avatars', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        size,
        seed,
        colors: ['#0f172a', '#22c55e', '#e11d48'],
        shapes: 8,
      }),
    });

    const data = await response.json();
    responseJson.textContent = JSON.stringify(data, null, 2);
    avatarImg.src = data.dataUrl;
  } catch (err) {
    responseJson.textContent = 'Error: ' + err.message;
  }
}

randomBtn.addEventListener('click', loadRandomAvatar);
byIdBtn.addEventListener('click', loadAvatarById);
postBtn.addEventListener('click', createCustomAvatar);

loadRandomAvatar();

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('toggle').onclick = () => {
  document.getElementById('nav').classList.toggle('open');
};

const modal = document.getElementById('detailModal');

document.getElementById('closeDetail').onclick = () => {
  modal.style.display = 'none';
};

modal.onclick = (e) => {
  if (e.target === modal) modal.style.display = 'none';
};

function esc(value) {
  return String(value || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function showDetails(index, posts) {
  const post = posts[index];
  if (!post) return;

  document.getElementById('detailBody').innerHTML = `
    ${post.imageUrl ? `<img src="${esc(post.imageUrl)}" alt="">` : ''}
    <h2>${esc(post.title)}</h2>
    <p>${esc(post.description)}</p>
  `;

  modal.style.display = 'block';
}

function makeCard(post, index, posts, emoji) {
  return `
    <article class="post-card">
      ${post.imageUrl
        ? `<img src="${esc(post.imageUrl)}" alt="${esc(post.title)}">`
        : `<div style="font-size:40px;text-align:center;padding:20px">${emoji}</div>`
      }
      <h3>${esc(post.title)}</h3>
      <p>${esc((post.description || '').slice(0, 90))}${(post.description || '').length > 90 ? '...' : ''}</p>
      <button class="btn detail-button" data-index="${index}">বিস্তারিত দেখুন →</button>
    </article>
  `;
}

(function () {
  const config = window.FIREBASE_CONFIG || {};

  if (!window.firebase || !config.apiKey) return;

  if (!firebase.apps.length) firebase.initializeApp(config);

  const db = firebase.firestore();

  db.collection('siteContent').onSnapshot(snapshot => {
    const posts = snapshot.docs.map(doc => doc.data());

    const education = posts.filter(x => x.category === 'education');
    const market = posts.filter(x => x.category === 'market');
    const gallery = posts.filter(x => x.category === 'gallery');

    const recent = [...posts].reverse().slice(0, 6);

    document.getElementById('homePosts').innerHTML =
      recent.length
        ? recent.map((post, i) =>
            makeCard(post, i, recent, '🌿')
          ).join('')
        : '<p class="empty-post">এখনো কোনো পোস্ট প্রকাশ করা হয়নি।</p>';

    document.getElementById('schoolItems').innerHTML =
      education.length
        ? education.map((post, i) =>
            makeCard(post, i, education, '🏫')
          ).join('')
        : '<p class="empty-post">এখনো কোনো শিক্ষাপ্রতিষ্ঠানের পোস্ট নেই।</p>';

    document.getElementById('marketItems').innerHTML =
      market.length
        ? market.map((post, i) =>
            makeCard(post, i, market, '🛍️')
          ).join('')
        : '<p class="empty-post">এখনো কোনো বাজারের পোস্ট নেই।</p>';

    document.getElementById('galleryItems').innerHTML =
      gallery.length
        ? gallery.map((post, i) =>
            makeCard(post, i, gallery, '🌳')
          ).join('')
        : '<p class="empty-post">এখনো কোনো ছবি যোগ করা হয়নি।</p>';

    document.querySelectorAll('.detail-button').forEach(button => {
      button.onclick = () => {
        const card = button.closest('#homePosts')
          ? recent
          : button.closest('#schoolItems')
          ? education
          : button.closest('#marketItems')
          ? market
          : gallery;

        showDetails(Number(button.dataset.index), card);
      };
    });

  }, error => {
    console.error('Firebase error:', error);
    document.getElementById('homePosts').innerHTML =
      '<p class="empty-post">পোস্ট লোড করা যায়নি। পরে আবার চেষ্টা করুন।</p>';
  });
})();
      

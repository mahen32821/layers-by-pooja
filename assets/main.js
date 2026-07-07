// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? '×' : '≡';
  });
}

// Preselect enquiry type from ?about=buy | classes, and prefill artwork title from ?piece=
const params = new URLSearchParams(window.location.search);
const about = params.get('about');
const select = document.getElementById('enquiry-type');
if (select && about) {
  select.value = about === 'classes' ? 'Joining a class' : 'Buying artwork';
}
const piece = params.get('piece');
const pieceInput = document.getElementById('artwork-title');
if (pieceInput && piece) {
  pieceInput.value = piece;
}

// Preview builds (GitHub Pages) have no form backend: show the thank-you page
// without posting. On Netlify this block never runs and the form posts normally.
const enquiryForm = document.querySelector('form[name="enquiry"]');
if (enquiryForm && location.hostname.endsWith('github.io')) {
  enquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'thank-you.html';
  });
}

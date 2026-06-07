/* ============================================================
   CRAFTIZONEA — App Logic
   ============================================================ */

// ── Screen Navigation ──────────────────────────────────────
function showScreen(targetId) {
  const current = document.querySelector('.screen--active');
  const target  = document.getElementById(targetId);
  if (!target || target === current) return;

  if (current) current.classList.remove('screen--active');
  target.classList.add('screen--active');

  // Scroll to top
  const container = target.querySelector('.page-container');
  if (container) container.scrollTop = 0;
  window.scrollTo(0, 0);
}

// Wire all data-target buttons
document.querySelectorAll('[data-target]').forEach(btn => {
  btn.addEventListener('click', () => {
    const t = btn.dataset.target;
    if (t) showScreen(t);
  });
});

// ── Role Card Selection ────────────────────────────────────
document.querySelectorAll('.role-card').forEach(card => {
  card.addEventListener('click', () => {
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('role-card--selected'));
    card.classList.add('role-card--selected');
  });
});

// ── Password Toggle ────────────────────────────────────────
function togglePw(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isText = input.type === 'text';
  input.type = isText ? 'password' : 'text';
  btn.style.opacity = isText ? '0.5' : '1';
}

// ── Profile Photo Upload Modal ─────────────────────────────
const uploadModal   = document.getElementById('uploadModal');
const openModalBtns = [
  document.getElementById('openUploadModal'),
  document.getElementById('tapToChange')
];

openModalBtns.forEach(btn => {
  btn?.addEventListener('click', () => uploadModal?.classList.add('open'));
});

document.getElementById('closeModal')?.addEventListener('click', () => {
  uploadModal?.classList.remove('open');
});

uploadModal?.addEventListener('click', e => {
  if (e.target === uploadModal) uploadModal.classList.remove('open');
});

// ── Portfolio Photo Modal ──────────────────────────────────
const photoModal = document.getElementById('photoModal');
let   activeTarget = null; // 'before' | 'after'

function openPhotoModal(target) {
  activeTarget = target;
  photoModal?.classList.add('open');
}

document.getElementById('closePhotoModal')?.addEventListener('click', () => {
  photoModal?.classList.remove('open');
  activeTarget = null;
});

photoModal?.addEventListener('click', e => {
  if (e.target === photoModal) {
    photoModal.classList.remove('open');
    activeTarget = null;
  }
});

// ── File input handling ────────────────────────────────────
const fileInputProfile = document.getElementById('fileInputProfile');
const fileInputBefore  = document.getElementById('fileInputBefore');
const fileInputAfter   = document.getElementById('fileInputAfter');

function handleModalOption(option) {
  uploadModal?.classList.remove('open');
  // In a real app, camera would open native camera
  // Here we trigger gallery (file picker) for both Camera and Gallery
  fileInputProfile?.click();
}

fileInputProfile?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  const wrap = document.getElementById('avatarWrap');
  if (!wrap) return;

  // Remove placeholder
  const placeholder = wrap.querySelector('.avatar-placeholder');
  if (placeholder) placeholder.remove();

  // Remove old img if any
  const oldImg = wrap.querySelector('.avatar-preview-img');
  if (oldImg) oldImg.remove();

  const img = document.createElement('img');
  img.src = url;
  img.className = 'avatar-preview-img';
  wrap.prepend(img);
});

function handlePhotoOption(option) {
  photoModal?.classList.remove('open');
  if (activeTarget === 'before') fileInputBefore?.click();
  else if (activeTarget === 'after') fileInputAfter?.click();
}

fileInputBefore?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  setUploadPreview('before', file);
});

fileInputAfter?.addEventListener('change', e => {
  const file = e.target.files?.[0];
  if (!file) return;
  setUploadPreview('after', file);
});

function setUploadPreview(target, file) {
  const url     = URL.createObjectURL(file);
  const cardId  = target === 'before' ? 'uploadBefore' : 'uploadAfter';
  const prevId  = target === 'before' ? 'previewBefore' : 'previewAfter';
  const card    = document.getElementById(cardId);
  const preview = document.getElementById(prevId);
  if (!card || !preview) return;

  card.classList.add('has-image');

  // Replace the SVG with an actual image
  preview.innerHTML = '';
  const img = document.createElement('img');
  img.src = url;
  img.alt = target === 'before' ? 'Before photo' : 'After photo';
  img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:8px 8px 0 0;';
  preview.appendChild(img);

  // Show filename label
  const nameLabel = card.querySelector('.upload-filename');
  if (!nameLabel) {
    const label = document.createElement('span');
    label.className = 'upload-filename';
    label.style.cssText = 'font-size:0.7rem;color:#888;margin-top:2px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%';
    label.textContent = file.name;
    card.appendChild(label);
  } else {
    nameLabel.textContent = file.name;
  }
}

// ── Add Project button ─────────────────────────────────────
document.getElementById('addProjectBtn')?.addEventListener('click', () => {
  showToast('Project added successfully! 🎉');
});

// ── Toast Notification ─────────────────────────────────────
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── Splash Auto-advance ────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    showScreen('screen-onboard-1');
  }, 2000);
});
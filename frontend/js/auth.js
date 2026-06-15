(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────────── */
  const navBtnLogin   = document.getElementById('navBtnLogin');
  const navBtnSignin  = document.getElementById('signinBtn');
  const navBtnProfile = document.getElementById('profileBtn');
  const navBtnBook    = document.getElementById('navBtnBook');
  const navBtnLogout  = document.getElementById('navBtnLogout');
  const navUserPill   = document.getElementById('navUserPill');
  const navUserAvatar = document.getElementById('navUserAvatar');
  const navUserName   = document.getElementById('navUserName');
  const apptOverlay   = document.getElementById('apptOverlay');

  /* ── helpers ─────────────────────────────────────────── */
  function initials(email) {
    return (email || 'U')[0].toUpperCase();
  }

  function displayName(email) {
    return email ? email.split('@')[0] : 'User';
  }

  /* ── apply UI based on session ──────────────────────── */
  function applyLoggedIn(user) {
    if (navBtnLogin)   navBtnLogin.style.display   = 'none';
    if (navBtnSignin)  navBtnSignin.style.display  = 'none';
    if (navBtnBook)    navBtnBook.style.display    = 'inline-flex';
    if (navBtnLogout)  navBtnLogout.style.display  = 'inline-flex';
    if (navBtnProfile) navBtnProfile.style.display = 'grid';

    if (navUserPill) {
      navUserPill.classList.add('is-visible');
      if (navUserAvatar) navUserAvatar.textContent = initials(user.email);
      if (navUserName)   navUserName.textContent   = displayName(user.email);
    }

    // Unlock appointment form
    if (apptOverlay) apptOverlay.classList.remove('is-visible');
  }

  function applyLoggedOut() {
    if (navBtnLogin)   navBtnLogin.style.display   = 'inline-flex';
    if (navBtnSignin)  navBtnSignin.style.display  = 'inline-flex';
    if (navBtnBook)    navBtnBook.style.display    = 'none';
    if (navBtnLogout)  navBtnLogout.style.display  = 'none';
    if (navBtnProfile) navBtnProfile.style.display = 'none';
    if (navUserPill)   navUserPill.classList.remove('is-visible');

    // Lock appointment form with overlay
    if (apptOverlay) apptOverlay.classList.add('is-visible');
  }

  /* ── check auth via protected endpoint ─────────────── */
  async function checkAuth() {
    try {
      const res = await fetch('/api/auth/me', {
        method: 'GET',
        credentials: 'include'   // sends the httpOnly cookie
      });

      if (res.ok) {
        const data = await res.json();
        if (data.success && data.user) {
          applyLoggedIn(data.user);
          return;
        }
      }
    } catch (err) {

    }

    applyLoggedOut();
  }

  /* ── logout ─────────────────────────────────────────── */
  window.pawcareLogout = async function () {
    try {
      await fetch('/api/logout', {
        credentials: 'include'
      });
    } catch (err) {
      // ignore network errors, clear UI anyway
    }

    localStorage.removeItem('role');
    applyLoggedOut();
  };

  /* ── init ───────────────────────────────────────────── */
  checkAuth();

})();
/* ==========================================================================
   DAILY DELIGHT CAFÉ — DIGITAL QR MENU CONTROLLER
   Clean, authentic digital menu matching Cafe_Menu_Design_Selected_Final_261205_092752.pdf
   Includes: 5-Star Smart Search, ScrollSpy, QR Stand Generator, & My Selection
   ========================================================================== */

(function () {
  'use strict';

  const state = {
    searchQuery: '',
    activeSectionId: 'classic-coffee',
    selection: {} // { [dishName]: { name, price, priceNum, qty } }
  };

  const DOM = {
    menuSearchInput: document.getElementById('menuSearchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    categoryNavScroll: document.getElementById('categoryNavScroll'),
    menuSectionsContainer: document.getElementById('menuSectionsContainer'),
    searchFeedback: document.getElementById('searchFeedback'),
    searchCount: document.getElementById('searchCount'),
    resetSearchBtn: document.getElementById('resetSearchBtn'),
    emptyState: document.getElementById('emptyState'),
    emptyClearBtn: document.getElementById('emptyClearBtn'),
    termsList: document.getElementById('termsList'),
    modalTermsList: document.getElementById('modalTermsList'),

    // Modals & Drawer
    menuDrawerBtn: document.getElementById('menuDrawerBtn'),
    menuDrawer: document.getElementById('menuDrawer'),
    closeDrawerBtn: document.getElementById('closeDrawerBtn'),
    drawerSelectionBtn: document.getElementById('drawerSelectionBtn'),
    drawerSelectionBadge: document.getElementById('drawerSelectionBadge'),
    drawerSelectionDesc: document.getElementById('drawerSelectionDesc'),
    drawerInfoBtn: document.getElementById('drawerInfoBtn'),
    drawerQrBtn: document.getElementById('drawerQrBtn'),
    headerSelectionBadge: document.getElementById('headerSelectionBadge'),

    infoModal: document.getElementById('infoModal'),
    closeInfoBtn: document.getElementById('closeInfoBtn'),

    qrModal: document.getElementById('qrModal'),
    closeQrBtn: document.getElementById('closeQrBtn'),
    qrCanvas: document.getElementById('qrCanvas'),
    printStandBtn: document.getElementById('printStandBtn'),
    downloadStandImgBtn: document.getElementById('downloadStandImgBtn'),

    // My Selection
    selectionFloatingBar: document.getElementById('selectionFloatingBar'),
    selectionBadge: document.getElementById('selectionBadge'),
    selectionTotal: document.getElementById('selectionTotal'),
    openSelectionBtn: document.getElementById('openSelectionBtn'),
    selectionModal: document.getElementById('selectionModal'),
    closeSelectionBtn: document.getElementById('closeSelectionBtn'),
    selectionItemsList: document.getElementById('selectionItemsList'),
    selectionEmptyNotice: document.getElementById('selectionEmptyNotice'),
    selectionModalFooter: document.getElementById('selectionModalFooter'),
    selectionFooterTotal: document.getElementById('selectionFooterTotal'),
    clearSelectionBtn: document.getElementById('clearSelectionBtn'),
    closeSelectionFooterBtn: document.getElementById('closeSelectionFooterBtn')
  };

  // Permanent QR link for Daily Delight Café
  const CAFE_PERMANENT_URL = 'https://menu.lafloraclub.com/daily-delight-cafe/';
  let qrInstance = null;

  const SEARCH_SYNONYMS = {
    'coffee': ['classic coffee', 'chilled coffee', 'cappuccino', 'latte', 'espresso', 'mocha', 'americano', 'cold coffee'],
    'coffees': ['classic coffee', 'chilled coffee', 'cappuccino', 'latte', 'espresso', 'mocha', 'americano', 'cold coffee'],
    'tea': ['the art of tea', 'masala tea', 'ginger tea', 'lemon tea', 'green tea', 'elaichi tea', 'plain tea', 'hibiscus', 'peach mint', 'winter magic'],
    'teas': ['the art of tea', 'masala tea', 'ginger tea', 'lemon tea', 'green tea', 'elaichi tea', 'plain tea'],
    'chai': ['masala tea', 'ginger tea', 'elaichi tea', 'plain tea'],
    'juice': ['fresh juice', 'fruit juice', 'vegetable juice', 'hydrating punch', 'berry radiance', 'immuno boost'],
    'juices': ['fresh juice', 'fruit juice', 'vegetable juice', 'hydrating punch', 'berry radiance', 'immuno boost'],
    'salad': ['greek salad', 'caesar salad', 'apple cucumber', 'fruit & nuts salad', 'healthy menu'],
    'salads': ['greek salad', 'caesar salad', 'apple cucumber', 'fruit & nuts salad', 'healthy menu'],
    'shake': ['ice blended drinks', 'chocolate shake', 'vanilla shake', 'strawberry shake', 'oreo shake', 'banana shake'],
    'shakes': ['ice blended drinks', 'chocolate shake', 'vanilla shake', 'strawberry shake', 'oreo shake', 'banana shake'],
    'smoothie': ['protein bowls', 'choco pb smoothie', 'avocado & berries smoothie bowl'],
    'smoothies': ['protein bowls', 'choco pb smoothie', 'avocado & berries smoothie bowl'],
    'shot': ['shot series', 'energy boost shot', 'detox green shot', 'digestion shot'],
    'shots': ['shot series', 'energy boost shot', 'detox green shot', 'digestion shot'],
    'detox': ['detox green shot', 'digestion shot', 'energy boost shot'],
    'healthy': ['healthy menu', 'protein bowls', 'shot series', 'salad', 'sprout', 'brown rice'],
    'protein': ['protein bowls', 'paneer', 'smoothie bowl', 'multigrain'],
    'cold': ['chilled coffee', 'cold coffee', 'ice blended drinks', 'shake'],
    'hot': ['classic coffee', 'the art of tea', 'cappuccino', 'espresso', 'masala tea']
  };

  function init() {
    initSplashScreen();
    renderTerms();
    renderCategoryNav();
    renderMenu();
    setupEventListeners();
    initQrCode();
  }

  function initSplashScreen() {
    const splash = document.getElementById('splashScreen');
    if (!splash) return;

    const dismissSplash = () => {
      if (splash.classList.contains('splash-exit')) return;
      splash.classList.add('splash-exit');
      setTimeout(() => {
        if (splash.parentNode) splash.parentNode.removeChild(splash);
      }, 480);
    };

    const timer = setTimeout(dismissSplash, 2700);
    splash.addEventListener('click', () => {
      clearTimeout(timer);
      dismissSplash();
    });
  }

  function renderTerms() {
    if (!CAFE_INFO || !CAFE_INFO.terms) return;
    const itemsHtml = CAFE_INFO.terms.map(t => `<li>${escapeHtml(t)}</li>`).join('');
    if (DOM.termsList) DOM.termsList.innerHTML = itemsHtml;
    if (DOM.modalTermsList) DOM.modalTermsList.innerHTML = itemsHtml;
  }

  function renderCategoryNav() {
    let html = '';
    CAFE_MENU_SECTIONS.forEach((sec, idx) => {
      const activeClass = idx === 0 ? 'active' : '';
      html += `
        <button class="cat-nav-link ${activeClass}" data-target="${sec.id}" type="button">
          ${escapeHtml(sec.navLabel || sec.title)}
        </button>
      `;
    });
    DOM.categoryNavScroll.innerHTML = html;
  }

  function termMatchesBlob(blob, term) {
    if (term.length <= 3) {
      const reg = new RegExp('\\b' + term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i');
      return reg.test(blob);
    }
    return blob.includes(term);
  }

  function highlightSearchTerms(text, tokens) {
    if (!text) return '';
    let escaped = escapeHtml(text);
    if (!tokens || tokens.length === 0) return escaped;
    tokens.forEach(tok => {
      if (tok.length < 2) return;
      const safeTok = escapeHtml(tok).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const reg = new RegExp(`(${safeTok})`, 'gi');
      escaped = escaped.replace(reg, '<mark class="search-highlight">$1</mark>');
    });
    return escaped;
  }

  function renderMenu() {
    const q = state.searchQuery.toLowerCase().trim();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    let totalMatches = 0;
    let html = '';

    const coverHeroEl = document.querySelector('.cover-hero');
    if (coverHeroEl) {
      coverHeroEl.style.display = q ? 'none' : '';
    }

    CAFE_MENU_SECTIONS.forEach(sec => {
      const matchingItems = sec.items.filter(item => {
        if (!q) return true;

        const searchBlob = [
          item.name,
          item.desc || '',
          item.subheading || '',
          sec.title,
          sec.navLabel || '',
          sec.id
        ].join(' ').toLowerCase();

        return tokens.every(token => {
          if (termMatchesBlob(searchBlob, token)) return true;
          if (token.endsWith('s') && termMatchesBlob(searchBlob, token.slice(0, -1))) return true;
          if (token.endsWith('es') && termMatchesBlob(searchBlob, token.slice(0, -2))) return true;
          const syns = SEARCH_SYNONYMS[token];
          if (syns && syns.some(s => termMatchesBlob(searchBlob, s))) return true;
          return false;
        });
      });

      if (matchingItems.length > 0) {
        totalMatches += matchingItems.length;

        html += `
          <section class="menu-section-block" id="sec-${sec.id}">
            <div class="section-header-frame">
              <div class="section-rule-top">
                <span class="rule-star-left" aria-hidden="true">✦</span>
                <span class="rule-star-right" aria-hidden="true">✦</span>
              </div>
              <h2 class="section-serif-title">${escapeHtml(sec.title)}</h2>
              <div class="section-rule-bottom">
                <span class="rule-star-left" aria-hidden="true">✦</span>
                <span class="rule-star-right" aria-hidden="true">✦</span>
              </div>
            </div>

            <div class="dishes-list">
              ${matchingItems.map(item => `
                ${item.subheading ? `<div class="dishes-subheading">${escapeHtml(item.subheading)}</div>` : ''}
                <article class="dish-item" data-item-name="${escapeHtml(item.name)}">
                  <div class="dish-left">
                    <span class="dish-star-bullet" aria-hidden="true">✦</span>
                    <div class="dish-text-col">
                      <h3 class="dish-title">${highlightSearchTerms(item.name, tokens)}</h3>
                      ${item.desc ? `<p class="dish-description">${highlightSearchTerms(item.desc, tokens)}</p>` : ''}
                    </div>
                  </div>
                  <div class="dish-right">
                    <span class="dish-price">${escapeHtml(item.price)}</span>
                    ${renderDishSelectAction(item)}
                  </div>
                </article>
              `).join('')}
            </div>

            <div class="section-stamp-row">
              <div class="cafe-stamp" aria-hidden="true">
                <span>Daily<br>Delight<br>Café</span>
              </div>
            </div>
          </section>
        `;
      }
    });

    DOM.menuSectionsContainer.innerHTML = html;

    if (q) {
      DOM.searchFeedback.style.display = 'flex';
      DOM.searchCount.innerHTML = `Showing <strong>${totalMatches}</strong> item${totalMatches === 1 ? '' : 's'} matching "<strong>${escapeHtml(q)}</strong>"`;
    } else {
      DOM.searchFeedback.style.display = 'none';
    }

    DOM.emptyState.style.display = totalMatches === 0 ? 'block' : 'none';
    setupScrollSpy();
  }

  /* ========================================================================
     MY SELECTION SHORTLIST LOGIC
     ======================================================================== */
  function parsePrice(priceStr) {
    if (!priceStr) return 0;
    const match = String(priceStr).match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  function renderDishSelectAction(item) {
    const selected = state.selection[item.name];
    if (selected && selected.qty > 0) {
      return `
        <div class="dish-qty-control" data-name="${escapeHtml(item.name)}">
          <button type="button" class="btn-qty-minus" data-action="minus" data-name="${escapeHtml(item.name)}" aria-label="Decrease quantity">−</button>
          <span class="qty-num">${selected.qty}</span>
          <button type="button" class="btn-qty-plus" data-action="plus" data-name="${escapeHtml(item.name)}" aria-label="Increase quantity">+</button>
        </div>
      `;
    }
    return `
      <button type="button" class="btn-add-select" data-action="add" data-name="${escapeHtml(item.name)}" data-price="${escapeHtml(item.price)}" aria-label="Add ${escapeHtml(item.name)} to selection" title="Add to selection">
        <i class="fa-solid fa-plus" aria-hidden="true"></i>
      </button>
    `;
  }

  function addItemToSelection(name, priceStr) {
    const priceNum = parsePrice(priceStr);
    if (!state.selection[name]) {
      state.selection[name] = { name, price: priceStr, priceNum, qty: 1 };
    } else {
      state.selection[name].qty += 1;
    }
    updateSelectionUI(name);
  }

  function updateItemQty(name, delta) {
    if (!state.selection[name]) return;
    state.selection[name].qty += delta;
    if (state.selection[name].qty <= 0) {
      delete state.selection[name];
    }
    updateSelectionUI(name);
  }

  function removeItemFromSelection(name) {
    if (state.selection[name]) {
      delete state.selection[name];
      updateSelectionUI(name);
    }
  }

  function clearAllSelection() {
    state.selection = {};
    renderMenu();
    updateSelectionSummary();
    renderSelectionModal();
  }

  function updateSelectionUI(changedName) {
    if (changedName) {
      const articles = DOM.menuSectionsContainer.querySelectorAll('.dish-item');
      articles.forEach(article => {
        if (article.getAttribute('data-item-name') === changedName) {
          const actionContainer = article.querySelector('.dish-right');
          if (actionContainer) {
            let itemObj = null;
            for (const sec of CAFE_MENU_SECTIONS) {
              const found = sec.items.find(i => i.name === changedName);
              if (found) { itemObj = found; break; }
            }
            if (itemObj) {
              actionContainer.innerHTML = `<span class="dish-price">${escapeHtml(itemObj.price)}</span>${renderDishSelectAction(itemObj)}`;
            }
          }
        }
      });
    }
    updateSelectionSummary();
    if (!DOM.selectionModal.hasAttribute('hidden')) {
      renderSelectionModal();
    }
  }

  function updateSelectionSummary() {
    const items = Object.values(state.selection);
    const totalCount = items.reduce((sum, i) => sum + i.qty, 0);
    const totalAmount = items.reduce((sum, i) => sum + (i.priceNum * i.qty), 0);
    const formattedTotal = `₹${totalAmount.toLocaleString('en-IN')}`;

    if (DOM.headerSelectionBadge) {
      DOM.headerSelectionBadge.textContent = totalCount;
      if (totalCount > 0) DOM.headerSelectionBadge.removeAttribute('hidden');
      else DOM.headerSelectionBadge.setAttribute('hidden', '');
    }

    if (DOM.drawerSelectionBadge) {
      DOM.drawerSelectionBadge.textContent = totalCount;
      if (totalCount > 0) DOM.drawerSelectionBadge.removeAttribute('hidden');
      else DOM.drawerSelectionBadge.setAttribute('hidden', '');
    }

    if (DOM.drawerSelectionDesc) {
      DOM.drawerSelectionDesc.textContent = totalCount > 0
        ? `${totalCount} item${totalCount > 1 ? 's' : ''} • ${formattedTotal}`
        : 'No items selected yet';
    }

    if (DOM.selectionFloatingBar) {
      if (totalCount > 0) {
        DOM.selectionFloatingBar.removeAttribute('hidden');
        DOM.selectionBadge.textContent = totalCount;
        DOM.selectionTotal.textContent = formattedTotal;
      } else {
        DOM.selectionFloatingBar.setAttribute('hidden', '');
      }
    }

    if (DOM.selectionFooterTotal) {
      DOM.selectionFooterTotal.textContent = formattedTotal;
    }
  }

  function renderSelectionModal() {
    const items = Object.values(state.selection);
    if (items.length === 0) {
      DOM.selectionItemsList.innerHTML = '';
      DOM.selectionEmptyNotice.removeAttribute('hidden');
      if (DOM.selectionModalFooter) DOM.selectionModalFooter.style.display = 'none';
      return;
    }

    DOM.selectionEmptyNotice.setAttribute('hidden', '');
    if (DOM.selectionModalFooter) DOM.selectionModalFooter.style.display = 'flex';

    DOM.selectionItemsList.innerHTML = items.map(item => {
      const lineTotal = item.priceNum * item.qty;
      return `
        <div class="selection-item-row">
          <div class="selection-item-info">
            <div class="selection-item-name">${escapeHtml(item.name)}</div>
            <div class="selection-item-rate">${escapeHtml(item.price)} each</div>
          </div>
          <div class="selection-item-right">
            <div class="dish-qty-control">
              <button type="button" class="btn-qty-minus" data-action="minus" data-name="${escapeHtml(item.name)}" aria-label="Decrease quantity">−</button>
              <span class="qty-num">${item.qty}</span>
              <button type="button" class="btn-qty-plus" data-action="plus" data-name="${escapeHtml(item.name)}" aria-label="Increase quantity">+</button>
            </div>
            <span class="selection-item-total">₹${lineTotal.toLocaleString('en-IN')}</span>
            <button type="button" class="btn-remove-item" data-action="remove" data-name="${escapeHtml(item.name)}" title="Remove item" aria-label="Remove ${escapeHtml(item.name)}">
              <i class="fa-solid fa-trash-can"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function openSelectionModal() {
    renderSelectionModal();
    DOM.selectionModal.removeAttribute('hidden');
  }

  function closeSelectionModal() {
    DOM.selectionModal.setAttribute('hidden', '');
  }

  /* ========================================================================
     QR STAND GENERATOR (DAILY DELIGHT CAFÉ BRANDED)
     ======================================================================== */
  function initQrCode() {
    if (!DOM.qrCanvas) return;
    DOM.qrCanvas.innerHTML = '';
    if (window.QRCode) {
      qrInstance = new QRCode(DOM.qrCanvas, {
        text: CAFE_PERMANENT_URL,
        width: 160,
        height: 160,
        colorDark: "#373C3B",
        colorLight: "#FFFFFF",
        correctLevel: QRCode.CorrectLevel.H
      });
    }
  }

  function downloadStandImage() {
    try {
      const qrImg = DOM.qrCanvas.querySelector('img');
      const qrCanvasEl = DOM.qrCanvas.querySelector('canvas');
      let qrSource = qrCanvasEl || qrImg;
      if (!qrSource) {
        window.print();
        return;
      }

      const W = 900;
      const H = 1280;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      // Sage green background matching Cover Page 1
      ctx.fillStyle = '#52684F';
      ctx.fillRect(0, 0, W, H);

      // Subtle inner cream frame
      ctx.strokeStyle = 'rgba(244, 244, 234, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(44, 44, W - 88, H - 88);

      // Brand Header
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F4F4EA';
      ctx.font = 'italic 600 84px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Daily Delight Café', W / 2, 180);

      ctx.font = '600 22px "Quicksand", sans-serif';
      ctx.fillStyle = 'rgba(244, 244, 234, 0.9)';
      ctx.fillText('A  P A U S E  W O R T H  S A V O U R I N G', W / 2, 238);

      // White QR Card
      const qrBoxSize = 460;
      const qrBoxX = (W - qrBoxSize) / 2;
      const qrBoxY = 340;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(qrBoxX, qrBoxY, qrBoxSize, qrBoxSize, 24);
      ctx.fill();

      const qrDrawSize = 390;
      ctx.drawImage(qrSource, (W - qrDrawSize) / 2, qrBoxY + 35, qrDrawSize, qrDrawSize);

      ctx.fillStyle = '#F4F4EA';
      ctx.font = '700 32px "Quicksand", sans-serif';
      ctx.fillText('SCAN TO VIEW CAFÉ MENU', W / 2, 895);

      ctx.font = '500 22px "Quicksand", sans-serif';
      ctx.fillStyle = 'rgba(244, 244, 234, 0.85)';
      ctx.fillText('Daily Delight Cafe • La Flora • Ville Flora', W / 2, 955);

      ctx.font = '600 24px "Quicksand", sans-serif';
      ctx.fillText('97379 82028', W / 2, 1140);

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Daily_Delight_Cafe_QR_Stand.png';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 2000);
      }, 'image/png');
    } catch (err) {
      console.error('Error generating QR stand image:', err);
      window.print();
    }
  }

  /* ========================================================================
     SCROLLSPY & EVENT LISTENERS (JITTER-FREE)
     ======================================================================== */
  let isProgrammaticScroll = false;
  let programmaticScrollTimer = null;
  let scrollSpyBound = false;
  let scrollRafPending = false;

  function setupScrollSpy() {
    if (scrollSpyBound) {
      updateActiveSectionOnScroll();
      return;
    }
    scrollSpyBound = true;

    window.addEventListener('scroll', () => {
      if (isProgrammaticScroll || scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        updateActiveSectionOnScroll();
      });
    }, { passive: true });
  }

  function updateActiveSectionOnScroll() {
    if (isProgrammaticScroll) return;
    const sections = document.querySelectorAll('.menu-section-block');
    if (sections.length === 0) return;

    const headerEl = document.getElementById('appHeader');
    const offset = (headerEl ? headerEl.offsetHeight : 145) + 48;

    // If scrolled to the very bottom, highlight the last section
    const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 24);
    if (atBottom) {
      const lastSec = sections[sections.length - 1];
      setActiveNavTab(lastSec.id.replace('sec-', ''));
      return;
    }

    let currentSec = sections[0];
    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].getBoundingClientRect();
      if (rect.top <= offset) {
        currentSec = sections[i];
      } else {
        break;
      }
    }

    setActiveNavTab(currentSec.id.replace('sec-', ''));
  }

  function setActiveNavTab(secId) {
    if (state.activeSectionId === secId) return;
    state.activeSectionId = secId;

    const nav = DOM.categoryNavScroll;
    const links = nav.querySelectorAll('.cat-nav-link');
    links.forEach(link => {
      if (link.getAttribute('data-target') === secId) {
        link.classList.add('active');
        // Scroll ONLY the horizontal nav bar (never trigger vertical page scrollIntoView)
        const targetScrollLeft = link.offsetLeft - (nav.clientWidth / 2) + (link.offsetWidth / 2);
        nav.scrollTo({ left: Math.max(0, targetScrollLeft), behavior: 'smooth' });
      } else {
        link.classList.remove('active');
      }
    });
  }

  function clearSearch() {
    DOM.menuSearchInput.value = '';
    state.searchQuery = '';
    DOM.clearSearchBtn.style.display = 'none';
    renderMenu();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setupEventListeners() {
    DOM.menuSearchInput.addEventListener('focus', () => {
      if (window.scrollY > 80) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    DOM.menuSearchInput.addEventListener('input', (e) => {
      const prevQuery = state.searchQuery;
      state.searchQuery = e.target.value;
      DOM.clearSearchBtn.style.display = state.searchQuery ? 'block' : 'none';
      renderMenu();
      if (state.searchQuery && (!prevQuery || window.scrollY > 100)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    DOM.clearSearchBtn.addEventListener('click', () => {
      clearSearch();
      DOM.menuSearchInput.focus();
    });

    DOM.resetSearchBtn.addEventListener('click', clearSearch);
    if (DOM.emptyClearBtn) DOM.emptyClearBtn.addEventListener('click', clearSearch);

    DOM.categoryNavScroll.addEventListener('click', (e) => {
      const link = e.target.closest('.cat-nav-link');
      if (!link) return;

      const targetId = link.getAttribute('data-target');
      if (state.searchQuery) clearSearch();

      // Lock ScrollSpy during smooth scroll to prevent intermediate tab flicker
      isProgrammaticScroll = true;
      if (programmaticScrollTimer) clearTimeout(programmaticScrollTimer);
      programmaticScrollTimer = setTimeout(() => {
        isProgrammaticScroll = false;
      }, 950);

      state.activeSectionId = '';
      setActiveNavTab(targetId);

      const targetEl = document.getElementById(`sec-${targetId}`);
      if (targetEl) {
        e.preventDefault();
        const headerEl = document.getElementById('appHeader');
        const headerOffset = (headerEl ? headerEl.offsetHeight : 145) + 14;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    });

    DOM.menuSectionsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const name = btn.getAttribute('data-name');
      const price = btn.getAttribute('data-price');

      if (action === 'add') addItemToSelection(name, price);
      else if (action === 'plus') updateItemQty(name, 1);
      else if (action === 'minus') updateItemQty(name, -1);
    });

    if (DOM.selectionItemsList) {
      DOM.selectionItemsList.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const action = btn.getAttribute('data-action');
        const name = btn.getAttribute('data-name');
        if (action === 'plus') updateItemQty(name, 1);
        else if (action === 'minus') updateItemQty(name, -1);
        else if (action === 'remove') removeItemFromSelection(name);
      });
    }

    if (DOM.openSelectionBtn) DOM.openSelectionBtn.addEventListener('click', openSelectionModal);
    if (DOM.closeSelectionBtn) DOM.closeSelectionBtn.addEventListener('click', closeSelectionModal);
    if (DOM.closeSelectionFooterBtn) DOM.closeSelectionFooterBtn.addEventListener('click', closeSelectionModal);
    if (DOM.clearSelectionBtn) DOM.clearSelectionBtn.addEventListener('click', clearAllSelection);

    if (DOM.selectionModal) {
      DOM.selectionModal.addEventListener('click', (e) => {
        if (e.target === DOM.selectionModal) closeSelectionModal();
      });
    }

    if (DOM.menuDrawerBtn) {
      DOM.menuDrawerBtn.addEventListener('click', () => DOM.menuDrawer.removeAttribute('hidden'));
    }
    if (DOM.closeDrawerBtn) {
      DOM.closeDrawerBtn.addEventListener('click', () => DOM.menuDrawer.setAttribute('hidden', ''));
    }
    if (DOM.menuDrawer) {
      DOM.menuDrawer.addEventListener('click', (e) => {
        if (e.target === DOM.menuDrawer) DOM.menuDrawer.setAttribute('hidden', '');
      });
    }

    if (DOM.drawerSelectionBtn) {
      DOM.drawerSelectionBtn.addEventListener('click', () => {
        DOM.menuDrawer.setAttribute('hidden', '');
        openSelectionModal();
      });
    }
    if (DOM.drawerInfoBtn) {
      DOM.drawerInfoBtn.addEventListener('click', () => {
        DOM.menuDrawer.setAttribute('hidden', '');
        DOM.infoModal.removeAttribute('hidden');
      });
    }
    if (DOM.drawerQrBtn) {
      DOM.drawerQrBtn.addEventListener('click', () => {
        DOM.menuDrawer.setAttribute('hidden', '');
        DOM.qrModal.removeAttribute('hidden');
      });
    }

    if (DOM.closeInfoBtn) DOM.closeInfoBtn.addEventListener('click', () => DOM.infoModal.setAttribute('hidden', ''));
    if (DOM.infoModal) {
      DOM.infoModal.addEventListener('click', (e) => {
        if (e.target === DOM.infoModal) DOM.infoModal.setAttribute('hidden', '');
      });
    }

    if (DOM.closeQrBtn) DOM.closeQrBtn.addEventListener('click', () => DOM.qrModal.setAttribute('hidden', ''));
    if (DOM.qrModal) {
      DOM.qrModal.addEventListener('click', (e) => {
        if (e.target === DOM.qrModal) DOM.qrModal.setAttribute('hidden', '');
      });
    }

    if (DOM.printStandBtn) DOM.printStandBtn.addEventListener('click', () => window.print());
    if (DOM.downloadStandImgBtn) DOM.downloadStandImgBtn.addEventListener('click', downloadStandImage);

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (DOM.infoModal) DOM.infoModal.setAttribute('hidden', '');
        if (DOM.qrModal) DOM.qrModal.setAttribute('hidden', '');
        if (DOM.menuDrawer) DOM.menuDrawer.setAttribute('hidden', '');
        if (DOM.selectionModal) closeSelectionModal();
      }
    });
  }

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

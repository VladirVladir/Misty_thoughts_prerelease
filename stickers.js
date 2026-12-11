window.APP_STICKERS = (function () {
  const BASE_DAY_CATEGORIES = [
    {
      id: 'nature',
      label: 'Природа',
      stickers: [
        { id: 'd_sprout', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 V17" stroke="#6aa374" stroke-width="2.2" stroke-linecap="round"/><path d="M20 20 C13 19, 11 13, 17 11 C20 10, 20 16, 20 20 Z" fill="#8fd19e"/><path d="M20 17 C27 16, 29 10, 23 8 C20 7, 20 13, 20 17 Z" fill="#a8e3b5"/><ellipse cx="20" cy="31" rx="6" ry="2.5" fill="#d4c3ae"/></svg>' },
        { id: 'd_leaf', svg: '<svg viewBox="0 0 40 40"><path d="M28 11 C17 11, 11 18, 12 28 C22 29, 29 23, 28 11 Z" fill="#95d5a2" stroke="#63a372" stroke-width="1.3"/><path d="M12 28 L25 14" stroke="#63a372" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'd_cloud', svg: '<svg viewBox="0 0 40 40"><path d="M11 26 A5.5 5.5 0 0 1 13 15.5 A7 7 0 0 1 26.5 16.5 A5 5 0 0 1 28 26 Z" fill="#dce8f8" stroke="#9bb7de" stroke-width="1.4"/></svg>' },
        { id: 'd_blossom', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="13" r="4.5" fill="#f7bdd0"/><circle cx="26.5" cy="18" r="4.5" fill="#f7bdd0"/><circle cx="24" cy="25.5" r="4.5" fill="#f7bdd0"/><circle cx="16" cy="25.5" r="4.5" fill="#f7bdd0"/><circle cx="13.5" cy="18" r="4.5" fill="#f7bdd0"/><circle cx="20" cy="20" r="3.6" fill="#ffe394"/></svg>' },
        { id: 'd_wave', svg: '<svg viewBox="0 0 40 40"><path d="M8 24 Q14 15 20 22 Q26 29 32 18" fill="none" stroke="#7fb8e6" stroke-width="2.6" stroke-linecap="round"/><path d="M10 17 Q15 11 21 16" fill="none" stroke="#add6f7" stroke-width="1.8" stroke-linecap="round"/></svg>' },
        { id: 'd_mush', svg: '<svg viewBox="0 0 40 40"><path d="M16 22 L15 30 Q20 32 25 30 L24 22 Z" fill="#efe4d3"/><path d="M9 22 C9 12, 31 12, 31 22 Q20 25 9 22 Z" fill="#eb9ab3"/><circle cx="16" cy="17" r="1.7" fill="#fff"/><circle cx="24" cy="16.5" r="2" fill="#fff"/></svg>' },
        { id: 'd_whale', svg: '<svg viewBox="0 0 40 40"><path d="M9 22 C9 15, 22 14, 27 20 L32 16 L31 23 L33 26 L26 24 C22 28, 9 28, 9 22 Z" fill="#9cc3eb"/><circle cx="15" cy="21" r="1.3" fill="#3a5270"/><path d="M19 14 Q18 10 16 10 M20 14 Q21 10 23 10" stroke="#9cc3eb" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>' },
        { id: 'd_acorn', svg: '<svg viewBox="0 0 40 40"><path d="M14 18 H26 V23 A6 6 0 0 1 14 23 Z" fill="#d9a875"/><path d="M12 18 C12 13, 28 13, 28 18 Z" fill="#9c6f47"/><path d="M20 13 V10" stroke="#755233" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_butterfly', svg: '<svg viewBox="0 0 40 40"><ellipse cx="14" cy="17" rx="5.5" ry="7" transform="rotate(-18 14 17)" fill="#b8d8f8"/><ellipse cx="26" cy="17" rx="5.5" ry="7" transform="rotate(18 26 17)" fill="#b8d8f8"/><ellipse cx="15" cy="25" rx="4" ry="4.5" fill="#d4b5f5"/><ellipse cx="25" cy="25" rx="4" ry="4.5" fill="#d4b5f5"/><line x1="20" y1="12" x2="20" y2="28" stroke="#5d728f" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_rainbow', svg: '<svg viewBox="0 0 40 40"><path d="M9 27 A11 11 0 0 1 31 27" fill="none" stroke="#f29bb8" stroke-width="2.6" stroke-linecap="round"/><path d="M12 27 A8 8 0 0 1 28 27" fill="none" stroke="#ffd97d" stroke-width="2.6" stroke-linecap="round"/><path d="M15 27 A5 5 0 0 1 25 27" fill="none" stroke="#8fd1a6" stroke-width="2.6" stroke-linecap="round"/></svg>' }
      ]
    },
    {
      id: 'cosmos',
      label: 'Космос',
      stickers: [
        { id: 'd_star', svg: '<svg viewBox="0 0 40 40"><polygon points="20,7 23.5,15.5 32.5,16.5 25.8,22.4 27.6,31.2 20,26.6 12.4,31.2 14.2,22.4 7.5,16.5 16.5,15.5" fill="#ffd97d" stroke="#e0ad48" stroke-width="1.2"/></svg>' },
        { id: 'd_moon', svg: '<svg viewBox="0 0 40 40"><path d="M24 9 A10.5 10.5 0 1 0 31 26 A8.5 8.5 0 1 1 24 9 Z" fill="#f7d57c" stroke="#cfa546" stroke-width="1.2"/></svg>' },
        { id: 'd_saturn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7.5" fill="#e6be8a"/><ellipse cx="20" cy="20" rx="15" ry="4" transform="rotate(-22 20 20)" fill="none" stroke="#8ca6d6" stroke-width="1.8"/></svg>' },
        { id: 'd_sun', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="7" fill="#ffd166"/><path d="M20 7 V10 M20 30 V33 M7 20 H10 M30 20 H33 M11 11 L13 13 M27 27 L29 29 M29 11 L27 13 M13 27 L11 29" stroke="#e8a838" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_comet', svg: '<svg viewBox="0 0 40 40"><path d="M11 29 L24 16 M15 31 L27 19 M9 25 L21 13" stroke="#9ec5f0" stroke-width="1.8" stroke-linecap="round"/><circle cx="26" cy="14" r="5" fill="#ffe08c"/></svg>' },
        { id: 'd_sparkle', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 L23 17 L33 20 L23 23 L20 33 L17 23 L7 20 L17 17 Z" fill="#c7b5f5"/></svg>' },
        { id: 'd_aurora', svg: '<svg viewBox="0 0 40 40"><path d="M8 26 Q15 11 21 20 T33 13" fill="none" stroke="#84d2c5" stroke-width="3" stroke-linecap="round"/><path d="M9 30 Q16 17 22 25 T32 19" fill="none" stroke="#b8a9f2" stroke-width="2.2" stroke-linecap="round"/></svg>' },
        { id: 'd_rocket', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 C25 13, 26 21, 24 27 H16 C14 21, 15 13, 20 7 Z" fill="#eef4fc" stroke="#7d96bf" stroke-width="1.3"/><polygon points="16,23 11,28 16,27" fill="#f28d9e"/><polygon points="24,23 29,28 24,27" fill="#f28d9e"/><circle cx="20" cy="17" r="2.6" fill="#89b8eb"/><path d="M18 28 L20 33 L22 28" fill="#ffcf6e"/></svg>' }
      ]
    },
    {
      id: 'focus',
      label: 'Фокус',
      stickers: [
        { id: 'd_key', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="16" r="5" fill="none" stroke="#d9a648" stroke-width="2.4"/><path d="M18 19.5 L28 29 M24.5 25.5 L27.5 22.5" stroke="#d9a648" stroke-width="2.4" stroke-linecap="round"/></svg>' },
        { id: 'd_compass', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#edf2fa" stroke="#7d96bf" stroke-width="1.6"/><polygon points="20,12 23,20 20,28 17,20" fill="#e0899b"/></svg>' },
        { id: 'd_hourglass', svg: '<svg viewBox="0 0 40 40"><path d="M13 10 H27 L20 20 L27 30 H13 L20 20 Z" fill="#f5e6cc" stroke="#b59467" stroke-width="1.5" stroke-linejoin="round"/></svg>' },
        { id: 'd_lighthouse', svg: '<svg viewBox="0 0 40 40"><polygon points="17,15 23,15 25,31 15,31" fill="#f299a8"/><rect x="16.5" y="11" width="7" height="4" rx="1" fill="#ffe08c"/><path d="M14 31 H26" stroke="#7d96bf" stroke-width="2" stroke-linecap="round"/></svg>' },
        { id: 'd_target', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="#8aa4cc" stroke-width="2"/><circle cx="20" cy="20" r="6.5" fill="none" stroke="#e894a8" stroke-width="2"/><circle cx="20" cy="20" r="2.5" fill="#8aa4cc"/></svg>' },
        { id: 'd_lamp', svg: '<svg viewBox="0 0 40 40"><path d="M15 22 A6.5 6.5 0 1 1 25 22 L23 26 H17 Z" fill="#ffe28a" stroke="#d6a73e" stroke-width="1.3"/><rect x="17.5" y="27" width="5" height="3" rx="1" fill="#9aa8bd"/></svg>' },
        { id: 'd_bag', svg: '<svg viewBox="0 0 40 40"><rect x="11" y="15" width="18" height="15" rx="3.5" fill="#9bc2b2"/><path d="M16 15 V12 A4 4 0 0 1 24 12 V15" fill="none" stroke="#699684" stroke-width="2"/></svg>' },
        { id: 'd_gem', svg: '<svg viewBox="0 0 40 40"><polygon points="14,11 26,11 31,18 20,30 9,18" fill="#9cd3f5" stroke="#689ec2" stroke-width="1.3" stroke-linejoin="round"/><polyline points="9,18 31,18" fill="none" stroke="#ffffff" stroke-width="1.2"/></svg>' }
      ]
    },
    {
      id: 'cozy',
      label: 'Уют',
      stickers: [
        { id: 'd_matcha', svg: '<svg viewBox="0 0 40 40"><path d="M11 17 H27 V24 A8 8 0 0 1 11 24 Z" fill="#9fd1a8" stroke="#6da377" stroke-width="1.4"/><path d="M27 19 H30 A2.5 2.5 0 0 1 30 24 H27" fill="none" stroke="#6da377" stroke-width="1.4"/></svg>' },
        { id: 'd_heart', svg: '<svg viewBox="0 0 40 40"><path d="M20 31 C11 25, 8 18, 12 13.5 C15 10.5, 18.5 12.5, 20 15 C21.5 12.5, 25 10.5, 28 13.5 C32 18, 29 25, 20 31 Z" fill="#f29bb8"/></svg>' },
        { id: 'd_candle', svg: '<svg viewBox="0 0 40 40"><rect x="14" y="18" width="12" height="13" rx="2.5" fill="#f2e4cf" stroke="#ccb799" stroke-width="1.2"/><path d="M20 8 C17 12, 17 15, 20 16 C23 15, 23 12, 20 8 Z" fill="#ffcf6e"/></svg>' },
        { id: 'd_home', svg: '<svg viewBox="0 0 40 40"><polygon points="20,9 9,19 31,19" fill="#e89ba8"/><rect x="12" y="19" width="16" height="12" rx="2" fill="#f7efe4"/><rect x="18" y="23" width="4" height="8" fill="#c9a581"/></svg>' },
        { id: 'd_book', svg: '<svg viewBox="0 0 40 40"><path d="M10 12 Q15 10 20 13 Q25 10 30 12 V28 Q25 26 20 29 Q15 26 10 28 Z" fill="#a7c4eb" stroke="#6f92c2" stroke-width="1.3"/><line x1="20" y1="13" x2="20" y2="29" stroke="#6f92c2" stroke-width="1.3"/></svg>' },
        { id: 'd_croissant', svg: '<svg viewBox="0 0 40 40"><path d="M10 24 C10 15, 30 15, 30 24 C26 26, 14 26, 10 24 Z" fill="#e6b273" stroke="#bd8646" stroke-width="1.2"/></svg>' },
        { id: 'd_yarn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#d4b5ed"/><path d="M13 16 Q20 22 27 15 M12 22 Q20 17 28 23" fill="none" stroke="#9a74ba" stroke-width="1.5" stroke-linecap="round"/></svg>' },
        { id: 'd_pillow', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="12" width="20" height="16" rx="5" fill="#f7d6e0" stroke="#d99eb0" stroke-width="1.4"/><circle cx="20" cy="20" r="2" fill="#d99eb0"/></svg>' }
      ]
    }
  ];

  const NEW_YEAR_DAY_CATEGORY = {
    id: 'newyear',
    label: '🎄 Новый год',
    stickers: [
      { id: 'ny_tree', svg: '<svg viewBox="0 0 40 40"><polygon points="20,6 10,19 15,19 8,29 32,29 25,19 30,19" fill="#70c48e" stroke="#478f62" stroke-width="1.3" stroke-linejoin="round"/><rect x="18" y="29" width="4" height="5" rx="1" fill="#b88c63"/></svg>' },
      { id: 'ny_snowflake', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 V33 M7 20 H33 M11 11 L29 29 M29 11 L11 29" stroke="#7fb8eb" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#dceeff" stroke="#7fb8eb" stroke-width="1.4"/></svg>' },
      { id: 'ny_candycane', svg: '<svg viewBox="0 0 40 40"><path d="M23 31 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><path d="M23 31 V15 A5 5 0 0 0 13 15 V17" fill="none" stroke="#eb6b82" stroke-width="5" stroke-dasharray="4 4" stroke-linecap="round"/></svg>' },
      { id: 'ny_gift', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="16" width="20" height="16" rx="2.5" fill="#f2859b"/><rect x="9" y="13" width="22" height="4.5" rx="1.5" fill="#fa9eb1"/><rect x="18.5" y="13" width="3" height="19" fill="#ffe07d"/></svg>' },
      { id: 'ny_sparkler', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="30" x2="23" y2="18" stroke="#9aa8bd" stroke-width="2" stroke-linecap="round"/><path d="M23 9 V27 M14 18 H32 M17 12 L29 24 M29 12 L17 24" stroke="#ffcf56" stroke-width="1.8" stroke-linecap="round"/></svg>' },
      { id: 'ny_bell', svg: '<svg viewBox="0 0 40 40"><path d="M12 24 C12 14, 28 14, 28 24 L30 27 H10 Z" fill="#ffd666" stroke="#cfa136" stroke-width="1.3"/><circle cx="20" cy="28.5" r="2.4" fill="#cfa136"/></svg>' }
    ]
  };

  const BRUTAL_DAY_CATEGORY = {
    id: 'brutal',
    label: '💼 Брутал',
    stickers: [
      { id: 'br_chart_up', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="9" width="22" height="22" rx="3" fill="#e6edf5" stroke="#475b75" stroke-width="1.5"/><polyline points="12,25 17,20 21,22 28,13" fill="none" stroke="#2f9e66" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
      { id: 'br_briefcase', svg: '<svg viewBox="0 0 40 40"><rect x="9" y="14" width="22" height="15" rx="3" fill="#475b75"/><path d="M16 14 V11 H24 V14" fill="none" stroke="#2b3747" stroke-width="2"/></svg>' },
      { id: 'br_espresso', svg: '<svg viewBox="0 0 40 40"><polygon points="13,14 27,14 25,31 15,31" fill="#d9c3ad" stroke="#594330" stroke-width="1.4"/><rect x="12" y="11" width="16" height="3" rx="1" fill="#3b2d22"/></svg>' },
      { id: 'br_guitar', svg: '<svg viewBox="0 0 40 40"><line x1="22" y1="18" x2="31" y2="9" stroke="#594330" stroke-width="2.8" stroke-linecap="round"/><polygon points="10,24 17,15 24,22 15,31" fill="#e05666" stroke="#2b3747" stroke-width="1.3"/></svg>' },
      { id: 'br_shades', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="15" width="11" height="8" rx="2" fill="#1e242b"/><rect x="22" y="15" width="11" height="8" rx="2" fill="#1e242b"/><line x1="18" y1="17" x2="22" y2="17" stroke="#1e242b" stroke-width="2.4"/></svg>' },
      { id: 'br_gold_bar', svg: '<svg viewBox="0 0 40 40"><polygon points="12,15 28,15 32,27 8,27" fill="#ffd166" stroke="#c99b42" stroke-width="1.4"/></svg>' }
    ]
  };

  const LAWN_DAY_CATEGORY = {
    id: 'lawn',
    label: '🌿 Газон',
    stickers: [
      { id: 'lw_daisy', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="12" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="27" cy="17" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="25" cy="25" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="15" cy="25" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="13" cy="17" r="4" fill="#fff" stroke="#dce6d9" stroke-width="1"/><circle cx="20" cy="19" r="3.8" fill="#ffd966"/></svg>' },
      { id: 'lw_chanterelle', svg: '<svg viewBox="0 0 40 40"><path d="M11 16 Q20 21 29 16 L23 23 L22 31 H18 L17 23 Z" fill="#ffbe55" stroke="#d99326" stroke-width="1.2" stroke-linejoin="round"/></svg>' },
      { id: 'lw_bunny', svg: '<svg viewBox="0 0 40 40"><ellipse cx="16" cy="12" rx="2.6" ry="7" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/><ellipse cx="24" cy="12" rx="2.6" ry="7" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/><circle cx="20" cy="23" r="8" fill="#ffffff" stroke="#b8c9b4" stroke-width="1.2"/></svg>' },
      { id: 'lw_bird', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="21" rx="9" ry="7.5" fill="#8fd3f5"/><polygon points="28,20 33,21.5 28,23" fill="#ffbe55"/></svg>' },
      { id: 'lw_owl', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="22" rx="8.5" ry="9.5" fill="#9a74ba"/><circle cx="17" cy="18" r="2.8" fill="#ffffff"/><circle cx="23" cy="18" r="2.8" fill="#ffffff"/></svg>' },
      { id: 'lw_firefly', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="23" rx="6" ry="7" fill="#ffe66d"/><circle cx="20" cy="14" r="4" fill="#3b4859"/></svg>' }
    ]
  };

  const GIRLS_DAY_CATEGORY = {
    id: 'girls',
    label: '🌸 For Girls',
    stickers: [
      { id: 'gr_sakura', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="12" r="4.8" fill="#ffb7d5"/><circle cx="27.5" cy="17.5" r="4.8" fill="#ffb7d5"/><circle cx="24.5" cy="26" r="4.8" fill="#ffb7d5"/><circle cx="15.5" cy="26" r="4.8" fill="#ffb7d5"/><circle cx="12.5" cy="17.5" r="4.8" fill="#ffb7d5"/><circle cx="20" cy="19.5" r="3.4" fill="#ff699f"/></svg>' },
      { id: 'gr_bow', svg: '<svg viewBox="0 0 40 40"><polygon points="20,20 9,12 9,28" fill="#ff8ec4" stroke="#d95b96" stroke-width="1.2" stroke-linejoin="round"/><polygon points="20,20 31,12 31,28" fill="#ff8ec4" stroke="#d95b96" stroke-width="1.2" stroke-linejoin="round"/><circle cx="20" cy="20" r="3.5" fill="#ff66b0"/></svg>' },
      { id: 'gr_tiara', svg: '<svg viewBox="0 0 40 40"><path d="M9 26 Q20 10 31 26 Z" fill="#ffe699" stroke="#d9a73b" stroke-width="1.3"/><circle cx="20" cy="17" r="2.2" fill="#ff7eb8"/></svg>' },
      { id: 'gr_macaron', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="14" width="20" height="5" rx="2.5" fill="#ffb7d5"/><rect x="11" y="19" width="18" height="2.5" fill="#ffffff"/><rect x="10" y="21.5" width="20" height="5" rx="2.5" fill="#ffb7d5"/></svg>' },
      { id: 'gr_wand', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="30" x2="24" y2="17" stroke="#ff8ec4" stroke-width="2.4" stroke-linecap="round"/><polygon points="25,9 26.8,13.5 31.5,14 28,17 29,21.5 25,19 21,21.5 22,17 18.5,14 23.2,13.5" fill="#ffd966"/></svg>' },
      { id: 'gr_rose_bouquet', svg: '<svg viewBox="0 0 40 40"><polygon points="13,18 27,18 20,31" fill="#ffd6e8"/><circle cx="17" cy="15" r="3.5" fill="#ff699f"/><circle cx="23" cy="15" r="3.5" fill="#ff8ec4"/><circle cx="20" cy="12" r="3.5" fill="#ff5c9c"/></svg>' }
    ]
  };

  const POSTAL_DAY_CATEGORY = {
    id: 'postal',
    label: '📮 Почта',
    stickers: [
      { id: 'ps_flap_seal', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#fffaf0" stroke="#3f6699" stroke-width="1.7"/><polygon points="7,11 33,11 20,23" fill="#e8dfd1" stroke="#3f6699" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="23" r="4.2" fill="#d94e64" stroke="#ffd97d" stroke-width="1.2"/></svg>' },
      { id: 'ps_wax_envelope', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#f7eedc" stroke="#855d3b" stroke-width="1.6"/><polygon points="7,11 33,11 20,22" fill="#ebd8be" stroke="#855d3b" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4.8" fill="#b91c1c" stroke="#fca5a5" stroke-width="1.1"/></svg>' },
      { id: 'ps_blue_letter', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/><polygon points="7,11 33,11 20,22.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22.5" r="4" fill="#dc2626" stroke="#ffffff" stroke-width="1.1"/></svg>' },
      { id: 'ps_gold_letter', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#fefce8" stroke="#b45309" stroke-width="1.6"/><polygon points="7,11 33,11 20,22" fill="#fde68a" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4.2" fill="#d94e64" stroke="#fef08a" stroke-width="1.2"/></svg>' },
      { id: 'ps_stamp', svg: '<svg viewBox="0 0 40 40"><rect x="10" y="9" width="20" height="22" rx="2" fill="#e8f1fa" stroke="#3f6699" stroke-width="1.6" stroke-dasharray="2.5 2"/><rect x="13" y="12" width="14" height="16" rx="1.5" fill="#7aa6db"/></svg>' },
      { id: 'ps_airmail', svg: '<svg viewBox="0 0 40 40"><rect x="7" y="11" width="26" height="18" rx="3" fill="#ffffff" stroke="#3f6699" stroke-width="1.7"/><polygon points="7,11 33,11 20,22" fill="#f1f5f9" stroke="#3f6699" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="22" r="4" fill="#e05666"/></svg>' }
    ]
  };

  const BIOHAZARD_DAY_CATEGORY = {
    id: 'biohazard',
    label: '☣️ Biohazard',
    stickers: [
      { id: 'bh_symbol', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#181c20" stroke="#a3e635" stroke-width="1.6"/><circle cx="20" cy="15.5" r="4.5" fill="none" stroke="#a3e635" stroke-width="2"/><circle cx="16" cy="22.5" r="4.5" fill="none" stroke="#a3e635" stroke-width="2"/><circle cx="24" cy="22.5" r="4.5" fill="none" stroke="#a3e635" stroke-width="2"/><circle cx="20" cy="20" r="2.2" fill="#181c20"/></svg>' },
      { id: 'bh_gasmask', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="19" r="9.5" fill="#272c33" stroke="#84cc16" stroke-width="1.5"/><circle cx="16.5" cy="17.5" r="2.6" fill="#a3e635"/><circle cx="23.5" cy="17.5" r="2.6" fill="#a3e635"/></svg>' },
      { id: 'bh_barrel', svg: '<svg viewBox="0 0 40 40"><rect x="12" y="9" width="16" height="22" rx="2.5" fill="#272c33" stroke="#a3e635" stroke-width="1.5"/><line x1="12" y1="15" x2="28" y2="15" stroke="#a3e635" stroke-width="1.6"/><line x1="12" y1="25" x2="28" y2="25" stroke="#a3e635" stroke-width="1.6"/></svg>' },
      { id: 'bh_flask', svg: '<svg viewBox="0 0 40 40"><polygon points="17,10 23,10 29,29 11,29" fill="#1c2419" stroke="#a3e635" stroke-width="1.5" stroke-linejoin="round"/><polygon points="14,21 26,21 28,28 12,28" fill="#84cc16"/></svg>' },
      { id: 'bh_radar', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="#141a17" stroke="#65a30d" stroke-width="1.5"/><line x1="20" y1="20" x2="28" y2="13" stroke="#a3e635" stroke-width="2" stroke-linecap="round"/><circle cx="25" cy="16" r="1.6" fill="#a3e635"/></svg>' },
      { id: 'bh_warning', svg: '<svg viewBox="0 0 40 40"><polygon points="20,8 32,30 8,30" fill="#eab308" stroke="#181c20" stroke-width="1.6" stroke-linejoin="round"/><line x1="20" y1="16" x2="20" y2="23" stroke="#181c20" stroke-width="2.4" stroke-linecap="round"/><circle cx="20" cy="26.5" r="1.5" fill="#181c20"/></svg>' }
    ]
  };

  const ROYAL_DAY_CATEGORY = {
    id: 'royal',
    label: '👑 Royal Black',
    stickers: [
      { id: 'ry_crown', svg: '<svg viewBox="0 0 40 40"><polygon points="8,27 10,13 16,19 20,9 24,19 30,13 32,27" fill="#eab308" stroke="#fef08a" stroke-width="1.3" stroke-linejoin="round"/><circle cx="20" cy="21" r="2.2" fill="#111827"/></svg>' },
      { id: 'ry_crest', svg: '<svg viewBox="0 0 40 40"><path d="M20 7 L31 12 V21 C31 28, 25 32, 20 34 C15 32, 9 28, 9 21 V12 Z" fill="#18181b" stroke="#eab308" stroke-width="2"/><polygon points="20,14 22,19 27,20 22,22 20,27 18,22 13,20 18,19" fill="#facc15"/></svg>' },
      { id: 'ry_diamond', svg: '<svg viewBox="0 0 40 40"><polygon points="13,10 27,10 33,18 20,31 7,18" fill="#eab308" stroke="#fef9c3" stroke-width="1.4" stroke-linejoin="round"/></svg>' },
      { id: 'ry_scepter', svg: '<svg viewBox="0 0 40 40"><line x1="11" y1="29" x2="27" y2="13" stroke="#eab308" stroke-width="2.8" stroke-linecap="round"/><circle cx="28" cy="12" r="5" fill="#facc15" stroke="#fef08a" stroke-width="1.2"/></svg>' },
      { id: 'ry_key', svg: '<svg viewBox="0 0 40 40"><circle cx="14" cy="16" r="5.5" fill="none" stroke="#facc15" stroke-width="2.4"/><path d="M18.5 20 L29 30 M25 26 L28 23" stroke="#facc15" stroke-width="2.4" stroke-linecap="round"/></svg>' },
      { id: 'ry_ring', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="8.5" fill="none" stroke="#eab308" stroke-width="2.6"/><polygon points="20,9 23.5,13.5 20,16 16.5,13.5" fill="#fef08a"/></svg>' }
    ]
  };

  const CATS_DAY_CATEGORY = {
    id: 'cats',
    label: '🐱 Котята',
    stickers: [
      { id: 'ct_kitten', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="22" r="9.5" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.4"/><polygon points="11,16 13,7 18,14" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.3"/><polygon points="29,16 27,7 22,14" fill="#ffd6e7" stroke="#e06d9b" stroke-width="1.3"/><circle cx="16.5" cy="21" r="1.5" fill="#3f2230"/><circle cx="23.5" cy="21" r="1.5" fill="#3f2230"/><polygon points="18.8,24 21.2,24 20,25.8" fill="#ff699f"/></svg>' },
      { id: 'ct_paw', svg: '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="24" rx="6.5" ry="5" fill="#ff9ec9"/><circle cx="13" cy="17" r="2.6" fill="#ff9ec9"/><circle cx="18" cy="14" r="2.6" fill="#ff9ec9"/><circle cx="23" cy="14" r="2.6" fill="#ff9ec9"/><circle cx="27.5" cy="17" r="2.6" fill="#ff9ec9"/></svg>' },
      { id: 'ct_yarn', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#f9a8d4" stroke="#db2777" stroke-width="1.3"/><path d="M12 17 Q20 23 28 16 M13 24 Q20 19 27 25" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/></svg>' },
      { id: 'ct_fish', svg: '<svg viewBox="0 0 40 40"><ellipse cx="19" cy="20" rx="9" ry="5.5" fill="#93c5fd"/><polygon points="28,20 34,15 34,25" fill="#60a5fa"/><circle cx="15" cy="19" r="1.3" fill="#1e3a8a"/></svg>' },
      { id: 'ct_bell', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9.5" fill="#fde047" stroke="#ca8a04" stroke-width="1.4"/><line x1="11" y1="20" x2="29" y2="20" stroke="#ca8a04" stroke-width="1.4"/><circle cx="20" cy="24" r="2.2" fill="#854d0e"/></svg>' },
      { id: 'ct_milk', svg: '<svg viewBox="0 0 40 40"><rect x="13" y="13" width="14" height="18" rx="3" fill="#ffffff" stroke="#e06d9b" stroke-width="1.4"/><path d="M15 13 L18 9 H22 L25 13" fill="#fce7f3" stroke="#e06d9b" stroke-width="1.3"/></svg>' }
    ]
  };

  const MARINE_DAY_CATEGORY = {
    id: 'marine',
    label: '🌊 Морской',
    stickers: [
      { id: 'mr_wave', svg: '<svg viewBox="0 0 40 40"><path d="M7 24 Q13 14 20 21 Q27 28 33 17" fill="none" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/><path d="M9 17 Q15 10 21 15" fill="none" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/></svg>' },
      { id: 'mr_shell', svg: '<svg viewBox="0 0 40 40"><path d="M20 10 C11 10, 8 18, 12 28 H28 C32 18, 29 10, 20 10 Z" fill="#fbcfe8" stroke="#0e7490" stroke-width="1.4"/><path d="M20 11 V28 M14 13 L18 28 M26 13 L22 28" stroke="#0e7490" stroke-width="1.2"/></svg>' },
      { id: 'mr_lighthouse', svg: '<svg viewBox="0 0 40 40"><polygon points="16,14 24,14 26,31 14,31" fill="#f43f5e"/><rect x="16" y="10" width="8" height="4" rx="1" fill="#fde047"/><path d="M12 31 H28" stroke="#0e7490" stroke-width="2.2" stroke-linecap="round"/></svg>' },
      { id: 'mr_anchor', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="11" r="2.6" fill="none" stroke="#0e7490" stroke-width="2.2"/><line x1="20" y1="13.5" x2="20" y2="29" stroke="#0e7490" stroke-width="2.4" stroke-linecap="round"/><path d="M11 22 A9 9 0 0 0 29 22" fill="none" stroke="#0e7490" stroke-width="2.4" stroke-linecap="round"/></svg>' },
      { id: 'mr_jellyfish', svg: '<svg viewBox="0 0 40 40"><path d="M11 20 A9 9 0 0 1 29 20 Z" fill="#67e8f9" stroke="#0891b2" stroke-width="1.3"/><path d="M15 20 V29 M20 20 V31 M25 20 V29" stroke="#22d3ee" stroke-width="1.6" stroke-linecap="round"/></svg>' },
      { id: 'mr_starfish', svg: '<svg viewBox="0 0 40 40"><polygon points="20,8 23,16 32,16 25,21 28,30 20,25 12,30 15,21 8,16 17,16" fill="#fb923c" stroke="#ea580c" stroke-width="1.2"/></svg>' }
    ]
  };

  const NIGHT_STICKERS = [
    { id: 'n_spark', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 L23 17 L32 20 L23 23 L20 32 L17 23 L8 20 L17 17 Z" fill="#ffd97d"/></svg>' },
    { id: 'n_flame', svg: '<svg viewBox="0 0 40 40"><path d="M20 8 C26 15, 29 20, 27 26 A8 8 0 0 1 13 26 C11 20, 15 15, 20 8 Z" fill="#ff9671"/></svg>' },
    { id: 'n_moon', svg: '<svg viewBox="0 0 40 40"><path d="M24 9 A10 10 0 1 0 30 26 A8 8 0 1 1 24 9 Z" fill="#e6c473"/></svg>' },
    { id: 'n_bolt', svg: '<svg viewBox="0 0 40 40"><polygon points="22,7 11,22 20,22 18,33 29,18 20,18" fill="#ffe066"/></svg>' },
    { id: 'n_ghost', svg: '<svg viewBox="0 0 40 40"><path d="M12 28 V18 A8 8 0 0 1 28 18 V28 L24.5 25.5 L20 28 L15.5 25.5 Z" fill="#d9e2f5"/><circle cx="17.5" cy="18" r="1.5" fill="#232a3d"/><circle cx="22.5" cy="18" r="1.5" fill="#232a3d"/></svg>' },
    { id: 'n_spiral', svg: '<svg viewBox="0 0 40 40"><path d="M20 20 C20 18, 22 18, 22 20 C22 23, 17 23, 17 19 C17 14, 25 14, 25 20" fill="none" stroke="#c7a4f5" stroke-width="2.2" stroke-linecap="round"/></svg>' },
    { id: 'n_coin', svg: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="10" fill="#ffd166" stroke="#d49e35" stroke-width="1.5"/></svg>' },
    { id: 'n_bat', svg: '<svg viewBox="0 0 40 40"><path d="M7 19 Q12 13 16 18 Q20 14 24 18 Q28 13 33 19 Q28 24 24 22 Q20 26 16 22 Q12 24 7 19 Z" fill="#b99ae6"/></svg>' }
  ];

  const ALL_DAY_STICKERS = [
    ...BASE_DAY_CATEGORIES.flatMap((c) => c.stickers),
    ...NEW_YEAR_DAY_CATEGORY.stickers,
    ...BRUTAL_DAY_CATEGORY.stickers,
    ...LAWN_DAY_CATEGORY.stickers,
    ...GIRLS_DAY_CATEGORY.stickers,
    ...POSTAL_DAY_CATEGORY.stickers,
    ...BIOHAZARD_DAY_CATEGORY.stickers,
    ...ROYAL_DAY_CATEGORY.stickers,
    ...CATS_DAY_CATEGORY.stickers,
    ...MARINE_DAY_CATEGORY.stickers
  ];

  const DAY_STICKER_MAP = new Map(ALL_DAY_STICKERS.map((s) => [s.id, s.svg]));
  const NIGHT_STICKER_MAP = new Map(NIGHT_STICKERS.map((s) => [s.id, s.svg]));

  return {
    BASE_DAY_CATEGORIES,
    NEW_YEAR_DAY_CATEGORY,
    BRUTAL_DAY_CATEGORY,
    LAWN_DAY_CATEGORY,
    GIRLS_DAY_CATEGORY,
    POSTAL_DAY_CATEGORY,
    BIOHAZARD_DAY_CATEGORY,
    ROYAL_DAY_CATEGORY,
    CATS_DAY_CATEGORY,
    MARINE_DAY_CATEGORY,
    ALL_DAY_STICKERS,
    NIGHT_STICKERS,
    DAY_STICKER_MAP,
    NIGHT_STICKER_MAP
  };
})();

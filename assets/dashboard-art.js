// Small, locally rendered illustrations for the dashboard service buttons.
window.dashboardArt = (() => {
  let sequence = 0;
  return name => {
    const id = 'dash-art-' + (++sequence);
    const blue = `url(#${id}-blue)`, red = `url(#${id}-red)`, gold = `url(#${id}-gold)`;
    const art = {
      megaphone: `<path d="M5 19h13L36 7v30L18 27H5z" fill="${blue}"/><path d="M12 27h8l4 13h-8z" fill="#0060d2"/><ellipse cx="36" cy="22" rx="5" ry="15" fill="#74bdff"/><path d="m42 11 5-4m-4 14h5m-6 10 5 4" stroke="#f5a914" stroke-width="3" stroke-linecap="round"/>`,
      home: `<path d="M4 23 24 6l20 17" fill="none" stroke="${blue}" stroke-width="5" stroke-linejoin="round"/><path d="M11 23 24 13l13 10v18H11z" fill="${blue}"/><path d="M20 41V26h9v15" fill="#eaf5ff"/>`,
      users: `<g fill="${blue}"><circle cx="24" cy="14" r="7"/><circle cx="10" cy="20" r="5"/><circle cx="38" cy="20" r="5"/><path d="M12 40v-6c0-9 5-13 12-13s12 4 12 13v6zM2 37v-5c0-6 4-9 9-9 2 0 4 1 5 2-5 3-7 7-7 12zM39 37c0-6-2-10-7-12 2-1 4-2 6-2 5 0 8 4 8 10v4z"/></g>`,
      edit: `<rect x="7" y="5" width="29" height="37" rx="4" fill="${blue}"/><path d="M13 15h16m-16 7h12m-12 7h8" stroke="#b8deff" stroke-width="2.5"/><path d="m23 35 3-9 14-14 5 5-14 14z" fill="#1385f5" stroke="#e3f2ff" stroke-width="1.5"/><path d="m23 35 3-9 5 5z" fill="#ffcf81"/>`,
      wallet: `<path d="m7 14 27-8 5 11H7z" fill="${red}"/><rect x="5" y="14" width="37" height="27" rx="5" fill="${red}"/><path d="M7 19h31" stroke="#ff9ca7" stroke-width="2"/><rect x="29" y="23" width="16" height="11" rx="4" fill="#b91f3c"/><circle cx="35" cy="28.5" r="2" fill="#fff"/>`,
      calendar: `<rect x="5" y="9" width="35" height="32" rx="5" fill="${blue}"/><rect x="9" y="19" width="27" height="18" rx="2" fill="#e2f1ff"/><path d="M13 5v9m18-9v9" stroke="#0056ca" stroke-width="4"/><circle cx="36" cy="35" r="10" fill="#0068e4" stroke="#b5daff" stroke-width="2"/><path d="M36 29v6l4 2" stroke="white" stroke-width="2" fill="none"/>`,
      swap: `<path d="M4 14h28V8l12 11-12 10v-6H4z" fill="${blue}"/><path d="M44 34H16v6L4 29l12-10v6h28z" fill="#19ac65"/>`,
      folder: `<path d="M4 12h15l4 5h20v22H4z" fill="#df8a0b"/><path d="M4 20h40l-4 20H6z" fill="${gold}"/>`,
      report: `<path d="M9 5h22l9 9v28H9z" fill="${blue}"/><path d="M30 5v10h10" fill="#82baff"/><path d="M15 20h15m-15 5h12m-12 9v-4m6 4v-6m6 6v-8" stroke="#d9edff" stroke-width="2.5"/>`,
      chart: `<g fill="${blue}"><rect x="6" y="27" width="9" height="14" rx="2"/><rect x="19" y="18" width="9" height="23" rx="2"/><rect x="32" y="7" width="9" height="34" rx="2"/></g>`,
      settings: `<path d="M19 4h10l2 6 5 2 6-3 5 8-5 5v5l5 5-5 8-6-3-5 2-2 6H19l-2-6-5-2-6 3-5-8 5-5v-5l-5-5 5-8 6 3 5-2z" fill="${blue}"/><circle cx="24" cy="24" r="8" fill="#d7eaff"/>`
    };
    return `<svg aria-hidden="true" viewBox="0 0 48 48"><defs>
      <linearGradient id="${id}-blue" x2=".8" y2="1"><stop stop-color="#36a5ff"/><stop offset=".48" stop-color="#0877f1"/><stop offset="1" stop-color="#0046bd"/></linearGradient>
      <linearGradient id="${id}-red" x2=".7" y2="1"><stop stop-color="#ff7180"/><stop offset="1" stop-color="#d91e3c"/></linearGradient>
      <linearGradient id="${id}-gold" x2=".7" y2="1"><stop stop-color="#ffe16a"/><stop offset="1" stop-color="#f6a313"/></linearGradient>
      </defs>${art[name] || art.report}</svg>`;
  };
})();

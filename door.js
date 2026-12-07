(function () {
  // Butler (管家) door. Shell functions follow GamePal's door.js (same shared kit); the product part
  // is talks (對話) relayed to the home Hermes agent: poll a run snapshot, surface approvals on 確認.
  const hall = document.getElementById("hall");
  const statusEl = document.getElementById("status");
  const invitePanel = document.getElementById("invite-panel");
  const goBtn = document.getElementById("invite-go");
  const nameForm = document.getElementById("invite-name-form");
  const nameInput = document.getElementById("invite-name");
  const nameErr = document.getElementById("invite-name-err");
  const waitEl = document.getElementById("invite-wait");
  const waitBar = document.getElementById("invite-wait-bar");
  const safariNote = document.getElementById("invite-safari");
  const homeInstall = document.getElementById("home-install");
  const feed = document.getElementById("feed");
  const tagBoard = document.getElementById("tag-board");
  const shelfBack = document.getElementById("shelf-back");
  const talkCoverInput = document.getElementById("talk-cover-input");
  const cabHud = document.getElementById("cab-hud");
  const faceImg = document.getElementById("face-img");
  const readerName = document.getElementById("reader-name");
  const coverInput = document.getElementById("cover-input");
  const backdropInput = document.getElementById("backdrop-input");
  const stageBg = document.getElementById("stage-bg");
  const homeHead = document.getElementById("home-head");
  const GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.6 3.8l.6-1.3h3.6l.6 1.3 1.6.7 1.4-.5 2.5 2.5-.5 1.4.7 1.6 1.3.6v3.6l-1.3.6-.7 1.6.5 1.4-2.5 2.5-1.4-.5-1.6.7-.6 1.3h-3.6l-.6-1.3-1.6-.7-1.4.5-2.5-2.5.5-1.4-.7-1.6-1.3-.6v-3.6l1.3-.6.7-1.6-.5-1.4L6.6 4l1.4.5 1.6-.7z" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"/><circle cx="12" cy="11.9" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="8" width="17" height="11.5" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 8l1.4-2.4h5.2L16 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="13.6" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
  const SCENE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M5.5 16.2l4.2-4.6 3 3.2 2.2-2.4 3.6 3.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="9" cy="9.2" r="1.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C10.5 18.4 7.3 15.8 5.4 11.9C4 9.1 5.2 6 8.4 6c1.8 0 3 1.1 3.6 2.2C12.6 7.1 13.8 6 15.6 6c3.2 0 4.4 3.1 3 5.9C16.7 15.8 13.5 18.4 12 20Z"/></svg>';
  const HEART_RAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20C10.5 18.4 7.3 15.8 5.4 11.9C4 9.1 5.2 6 8.4 6c1.8 0 3 1.1 3.6 2.2C12.6 7.1 13.8 6 15.6 6c3.2 0 4.4 3.1 3 5.9C16.7 15.8 13.5 18.4 12 20Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  const PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
  const TRASH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8V6.8A1.8 1.8 0 0 1 9.8 5h4.4A1.8 1.8 0 0 1 16 6.8V8M5 8h14M9 11v7M12 11v7M15 11v7M7 8l.8 12.2A1.6 1.6 0 0 0 9.4 22h5.2a1.6 1.6 0 0 0 1.6-1.8L17 8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const PULSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2.2-5 4 10 2.3-5H21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
  const PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4.2L15.6 5.2a1.9 1.9 0 0 1 2.7 0l.5.5a1.9 1.9 0 0 1 0 2.7L9.2 18 5 19z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  const TOOL_NAMES = {
    terminal: "執行指令",
    read_file: "讀取檔案",
    write_file: "寫入檔案",
    patch: "修改檔案",
    search_files: "搜尋檔案",
    web_search: "搜尋網路",
    web_extract: "讀取網頁",
    todo: "整理待辦",
    memory: "記住事情",
    delegate_task: "分派工作",
    tool_search: "找工具",
  };
  const RUN_LIVE = { running: 1, waiting: 1 };
  const RUN_END = { completed: 1, failed: 1, cancelled: 1, interrupted: 1 };
  let key = "";
  let busy = false;
  let settingsWrap = null;
  let settingsCatch = null;
  let catalog = {};
  let hostTab = "all";
  let openTalk = "";
  let openTitle = "";
  let chatBusy = false;
  let chatGearWrap = null;
  let lookLive = 0;
  let lookSeq = 0;
  let chatStick = true;
  let chatPinning = false;
  let liveBubble = null;
  let approvalShown = "";
  let ready = false;
  let booting = false;
  let bootTimer = 0;
  let holdTimer = 0;
  let holdFired = false;
  let selected = new Set();
  let selectMode = false;
  let askTarget = "";
  let askKind = "";

  function setBoot(on, text) {
    if (!hall) return;
    hall.classList.toggle("is-booting", !!on);
    hall.classList.toggle("with-feed", true);
    if (statusEl && text != null) statusEl.textContent = text;
  }

  function setCabRun(on) {
    const cover = document.querySelector("#cab-hud .cab-cover");
    if (cover) cover.classList.toggle("is-run", !!on);
  }

  function layoutStage() {
    if (!stageBg || !hall || stageBg.hidden) return;
    const hallBox = hall.getBoundingClientRect();
    const tags = document.getElementById("tag-board");
    const startBox = tags && !tags.hidden ? tags.getBoundingClientRect() : (feed ? feed.getBoundingClientRect() : null);
    const endBox = feed ? feed.getBoundingClientRect() : startBox;
    const start = startBox ? Math.max(0, startBox.top - hallBox.top) : 180;
    const end = endBox ? Math.max(start + 24, endBox.top - hallBox.top) : start + 80;
    const fade = "linear-gradient(to bottom, #000 0, #000 " + Math.round(start) + "px, transparent " + Math.round(end) + "px)";
    stageBg.style.height = Math.round(end) + "px";
    stageBg.style.webkitMaskImage = fade;
    stageBg.style.maskImage = fade;
  }

  function paintStage(reader) {
    if (!stageBg || !hall) return;
    if (reader && reader.has_backdrop && reader.id) {
      hall.classList.add("has-backdrop");
      stageBg.style.backgroundImage = "url(" + window.FamiGate.origin() + "/backdrop?person=" + encodeURIComponent(reader.id) + "&k=" + encodeURIComponent(key) + "&r=" + (reader.backdrop_rev || 0) + ")";
      stageBg.hidden = false;
      if (readerName) readerName.classList.add("is-on-dark");
      requestAnimationFrame(layoutStage);
    } else {
      hall.classList.remove("has-backdrop");
      if (readerName) readerName.classList.remove("is-on-light", "is-on-dark");
      stageBg.hidden = true;
      stageBg.style.backgroundImage = "";
    }
  }

  function insButton(className, svg, label) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ins-icon " + className;
    btn.setAttribute("aria-label", label);
    btn.title = label;
    btn.innerHTML = '<span class="ins-ring"></span><span class="ins-face">' + svg + "</span>";
    return btn;
  }

  function jobBadge(svg) {
    const badge = document.createElement("span");
    badge.className = "ins-icon job-icon";
    badge.setAttribute("aria-hidden", "true");
    badge.innerHTML = '<span class="ins-ring"></span><span class="ins-face">' + svg + "</span>";
    return badge;
  }

  function setJobRun(entry, on) {
    if (!entry) return;
    entry.classList.toggle("is-run", !!on);
    entry.disabled = !!on;
  }

  function showWaitCard(title) {
    const mask = document.getElementById("waitMask");
    const head = document.getElementById("waitTitle");
    const pct = document.getElementById("waitPct");
    if (head) head.textContent = title;
    if (pct) pct.textContent = "0%";
    if (mask) mask.hidden = false;
  }

  function hideWaitCard() {
    const mask = document.getElementById("waitMask");
    if (mask) mask.hidden = true;
  }

  function setWaitPct(n) {
    const pct = document.getElementById("waitPct");
    if (pct) pct.textContent = String(n) + "%";
  }

  function postFile(url, body, onPct) {
    return new Promise(function (resolve, reject) {
      const xhr = new XMLHttpRequest();
      xhr.open("POST", url);
      xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) resolve(xhr);
        else reject(new Error("fail"));
      };
      xhr.onerror = function () { reject(new Error("net")); };
      if (xhr.upload) {
        xhr.upload.onprogress = function (ev) {
          if (ev.lengthComputable && ev.total && onPct) onPct(Math.round((ev.loaded / ev.total) * 100));
        };
      }
      xhr.send(body);
    });
  }

  function closeSettings() {
    document.querySelectorAll(".settings-menu").forEach(function (menu) { menu.hidden = true; });
    if (settingsCatch) settingsCatch.hidden = true;
    document.querySelectorAll(".settings-toggle").forEach(function (toggle) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.classList.remove("is-live");
    });
    document.documentElement.classList.remove("settings-open");
  }

  function ensureSettingsCatch() {
    if (settingsCatch && settingsCatch.isConnected) return settingsCatch;
    settingsCatch = document.createElement("div");
    settingsCatch.className = "settings-catch";
    settingsCatch.hidden = true;
    settingsCatch.addEventListener("click", closeSettings);
    document.body.appendChild(settingsCatch);
    return settingsCatch;
  }

  function placeSettingsMenu(toggle, menu) {
    const box = toggle.getBoundingClientRect();
    menu.style.position = "fixed";
    menu.style.right = Math.max(12, window.innerWidth - box.right) + "px";
    menu.style.top = Math.round(box.bottom + 8) + "px";
  }

  function gearRow(svg, label, job, onClick) {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "settings-entry";
    row.dataset.job = job;
    row.appendChild(jobBadge(svg));
    const text = document.createElement("span");
    text.textContent = label;
    row.appendChild(text);
    row.addEventListener("click", function () {
      closeSettings();
      onClick();
    });
    return row;
  }

  function gearToggle(menu) {
    const toggle = insButton("settings-toggle", GEAR, "設定");
    toggle.setAttribute("aria-expanded", "false");
    toggle.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      const open = menu.hidden;
      if (open) {
        const catcher = ensureSettingsCatch();
        catcher.hidden = false;
        document.body.appendChild(menu);
        menu.hidden = false;
        document.documentElement.classList.add("settings-open");
        requestAnimationFrame(function () { placeSettingsMenu(toggle, menu); });
      } else closeSettings();
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.classList.toggle("is-live", open);
    });
    return toggle;
  }

  function ensureSettings() {
    const host = document.querySelector("#cab-hud .cab-wrap");
    const existing = document.getElementById("album-settings");
    if (settingsWrap && settingsWrap.isConnected) return settingsWrap;
    settingsWrap = existing && existing.isConnected ? existing : document.createElement("div");
    const wrap = settingsWrap;
    wrap.id = "album-settings";
    wrap.className = "album-settings";
    wrap.hidden = true;
    wrap.innerHTML = "";
    const menu = document.createElement("div");
    menu.className = "settings-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    menu.appendChild(gearRow(CAMERA, "更換頭像", "cover", function () { if (coverInput) coverInput.click(); }));
    menu.appendChild(gearRow(SCENE, "更換背景", "backdrop", function () { if (backdropInput) backdropInput.click(); }));
    menu.appendChild(gearRow(PULSE, "管家狀態", "status", openStatus));
    wrap.appendChild(gearToggle(menu));
    wrap.appendChild(menu);
    if (host) host.appendChild(wrap);
    return wrap;
  }

  function showInvite() {
    if (!hall) return;
    hall.classList.add("is-invite");
    hall.classList.remove("is-booting");
    if (invitePanel) invitePanel.hidden = false;
    if (window.FamiGate.needsSafari()) {
      if (safariNote) safariNote.hidden = false;
      if (goBtn) goBtn.hidden = true;
    }
  }

  function hideInvite() {
    if (hall) hall.classList.remove("is-invite");
    if (invitePanel) invitePanel.hidden = true;
  }

  function startWait() {
    goBtn.hidden = true;
    nameForm.hidden = true;
    waitEl.hidden = false;
    if (window.PalMark) window.PalMark.mountBar(waitBar);
  }

  function renderMe(reader) {
    if (!reader || !cabHud) return;
    if (readerName) readerName.textContent = reader.display_name || "";
    if (faceImg) {
      faceImg.src = reader.has_cover
        ? window.FamiGate.origin() + "/cover?person=" + encodeURIComponent(reader.id) + "&k=" + encodeURIComponent(key) + "&r=" + (reader.cover_rev || 0)
        : "./face-default.jpg?v=1";
      faceImg.hidden = false;
    }
    cabHud.hidden = false;
    if (homeHead) homeHead.hidden = false;
    const settings = ensureSettings();
    settings.hidden = false;
    paintStage(reader);
  }

  function thumbUrl(item) {
    return window.FamiGate.origin() + "/thumb?id=" + encodeURIComponent(item.id) + "&k=" + encodeURIComponent(key) + "&r=" + (item.cover_rev || 0);
  }

  function paintRailHeart() {
    const rail = document.getElementById("photo-rail");
    const heart = rail && rail.querySelector(".rail-heart");
    if (!heart) return;
    const ids = Array.from(selected);
    const loved = ids.length > 0 && ids.every(function (id) {
      const item = catalog[id];
      return item && item.favorite;
    });
    heart.classList.toggle("is-on", loved);
  }

  function showRail(on) {
    const rail = document.getElementById("photo-rail");
    if (!rail) return;
    rail.hidden = !on;
    document.documentElement.classList.toggle("has-rail", !!on);
    if (on && !rail.dataset.ready) {
      rail.dataset.ready = "1";
      const trash = insButton("rail-trash", TRASH, "丟掉");
      trash.addEventListener("click", askTrashTalks);
      const cover = insButton("rail-cover", CAMERA, "換封面");
      cover.addEventListener("click", function () {
        if (!talkCoverInput || !selected.size) return;
        talkCoverInput.value = "";
        talkCoverInput.click();
      });
      const heart = insButton("rail-heart", HEART_RAIL, "愛心");
      heart.addEventListener("click", heartSelected);
      rail.appendChild(trash);
      rail.appendChild(cover);
      rail.appendChild(heart);
    }
    if (on) paintRailHeart();
    else {
      const heart = rail.querySelector(".rail-heart");
      if (heart) heart.classList.remove("is-on");
    }
  }

  function paintPicks() {
    document.querySelectorAll("#feed .tile").forEach(function (el) {
      el.classList.toggle("is-pick", selected.has(el.dataset.id));
    });
    showRail(selectMode && selected.size > 0);
    document.documentElement.classList.toggle("is-select", selectMode);
  }

  function enterSelect(id) {
    selectMode = true;
    if (id) selected.add(id);
    paintPicks();
  }

  function togglePick(id) {
    if (selected.has(id)) selected.delete(id);
    else selected.add(id);
    selectMode = selected.size > 0;
    paintPicks();
  }

  function clearSelect() {
    selected = new Set();
    selectMode = false;
    paintPicks();
  }

  function postJson(path, body, timeout) {
    return window.FamiGate.api(path, key, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body || {}),
      timeout: timeout || 15000,
    });
  }

  async function heartSelected() {
    const ids = Array.from(selected);
    const allOn = ids.every(function (id) { return catalog[id] && catalog[id].favorite; });
    for (const id of ids) {
      if (!catalog[id]) continue;
      await postJson("/api/fav", { id: id, on: !allOn });
    }
    clearSelect();
    loadShelf();
  }

  function tileEl(item) {
    catalog[item.id] = item;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile" + (item.running ? " is-run" : "");
    btn.dataset.id = item.id;
    if (item.has_cover) {
      const img = document.createElement("img");
      img.alt = item.title || "";
      img.decoding = "async";
      img.src = thumbUrl(item);
      img.addEventListener("load", function () { img.classList.add("is-on"); });
      img.addEventListener("error", function () { img.hidden = true; });
      if (img.complete && img.naturalWidth) img.classList.add("is-on");
      btn.appendChild(img);
    } else {
      const img = document.createElement("img");
      img.alt = "";
      img.decoding = "async";
      img.className = "is-on tile-mark";
      img.src = "./icons/mark-180.png?v=1";
      btn.appendChild(img);
    }
    const shield = document.createElement("span");
    shield.className = "tile-shield";
    btn.appendChild(shield);
    if (item.favorite) {
      const heart = document.createElement("span");
      heart.className = "tile-heart";
      heart.innerHTML = HEART;
      btn.appendChild(heart);
    }
    const name = document.createElement("span");
    name.className = "tile-pct";
    name.textContent = item.title || "";
    btn.appendChild(name);
    btn.addEventListener("pointerdown", function (ev) {
      if (ev.button && ev.button !== 0) return;
      holdTimer = window.setTimeout(function () {
        holdFired = true;
        if (selectMode && selected.has(item.id) && selected.size === 1) {
          clearSelect();
          return;
        }
        enterSelect(item.id);
      }, 480);
    });
    function cancelHold() {
      window.clearTimeout(holdTimer);
      holdTimer = 0;
    }
    btn.addEventListener("pointerup", cancelHold);
    btn.addEventListener("pointercancel", cancelHold);
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      if (holdFired) {
        holdFired = false;
        return;
      }
      if (selectMode) {
        togglePick(item.id);
        return;
      }
      openTalkLayer(item.id, item.title);
    });
    return btn;
  }

  function paintPlus() {
    if (!feed || openTalk) return;
    const old = feed.querySelector(".tile-add");
    if (old) old.remove();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tile tile-add";
    btn.dataset.id = "__plus__";
    btn.setAttribute("aria-label", "新對話");
    const plus = document.createElement("span");
    plus.className = "tile-plus";
    plus.innerHTML = PLUS;
    btn.appendChild(plus);
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      openNewTalk();
    });
    feed.appendChild(btn);
  }

  function paintModes() {
    const bar = document.getElementById("mode-bar");
    if (!bar) return;
    bar.querySelectorAll(".mode-btn").forEach(function (el) {
      el.classList.toggle("is-on", el.dataset.mode === hostTab);
    });
  }

  function paintLayer() {
    const onChat = !!openTalk;
    if (hall) hall.classList.toggle("is-chat", onChat);
    document.documentElement.classList.toggle("is-chat", onChat);
    const pane = document.getElementById("homeChat");
    if (pane) pane.hidden = !onChat;
    if (feed) feed.hidden = onChat;
    if (shelfBack) shelfBack.hidden = !onChat;
    const gear = document.getElementById("chat-settings");
    if (gear) gear.hidden = !onChat;
  }

  function pickTab(tab) {
    hostTab = tab === "fav" ? "fav" : "all";
    clearSelect();
    paintModes();
    paintLayer();
    loadShelf();
  }

  function ensureModes() {
    const bar = document.getElementById("mode-bar");
    if (!bar) return;
    bar.innerHTML = "";
    bar.hidden = false;
    if (tagBoard) tagBoard.hidden = false;
    const buttons = openTalk ? [["chat", openTitle || "對話"]] : [["fav", "最愛"], ["all", "全部"]];
    buttons.forEach(function (pair) {
      const btn = document.createElement("button");
      btn.type = "button";
      const on = openTalk ? true : hostTab === pair[0];
      btn.className = "mode-btn" + (on ? " is-on" : "");
      btn.dataset.mode = pair[0];
      btn.textContent = pair[1];
      if (!openTalk) btn.addEventListener("click", function () { pickTab(pair[0]); });
      bar.appendChild(btn);
    });
    if (shelfBack) shelfBack.hidden = !openTalk;
    ensureChatGear();
  }

  function openTalkLayer(id, title) {
    if (!id) return;
    openTalk = id;
    openTitle = title || (catalog[id] && catalog[id].title) || "對話";
    clearSelect();
    ensureModes();
    paintLayer();
    loadTalk();
  }

  function closeTalkLayer() {
    lookSeq += 1;
    openTalk = "";
    openTitle = "";
    chatBusy = false;
    liveBubble = null;
    approvalShown = "";
    hideLook();
    setLookRun(false);
    ensureModes();
    paintLayer();
    loadShelf();
  }

  function closeAct() {
    const mask = document.getElementById("actMask");
    if (mask) mask.hidden = true;
  }

  function bindMaskClose(maskId, closeFn) {
    const mask = document.getElementById(maskId);
    if (!mask) return;
    if (window.FamiGate && window.FamiGate.lockSheetPage) window.FamiGate.lockSheetPage(mask);
    let down = false;
    mask.addEventListener("pointerdown", function (ev) { down = ev.target === mask; });
    mask.addEventListener("pointerup", function (ev) {
      if (down && ev.target === mask) closeFn();
      down = false;
    });
  }

  function fillTalk(el, text) {
    const parts = String(text || "").split(/(https?:\/\/[^\s<>]+)/g);
    parts.forEach(function (part, i) {
      if (i % 2 === 1) {
        const a = document.createElement("a");
        a.href = part;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = part;
        el.appendChild(a);
      } else if (part) {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  function chatLogEl() {
    return document.getElementById("playLog");
  }

  function chatNearEnd(logEl) {
    return logEl.scrollHeight - logEl.scrollTop - logEl.clientHeight < 96;
  }

  function bindChatLog() {
    const logEl = chatLogEl();
    if (!logEl || logEl.dataset.chatBound) return;
    logEl.dataset.chatBound = "1";
    logEl.addEventListener("scroll", function () {
      if (chatPinning) return;
      chatStick = chatNearEnd(logEl);
    }, { passive: true });
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        if (chatStick && !chatPinning) pinChat(false);
      }).observe(logEl);
    }
  }

  function pinChat(force) {
    const logEl = chatLogEl();
    if (!logEl) return;
    bindChatLog();
    if (force) chatStick = true;
    if (!force && !chatStick) return;
    chatPinning = true;
    function go() {
      const last = logEl.lastElementChild;
      if (last) {
        const view = logEl.getBoundingClientRect();
        const end = last.getBoundingClientRect().bottom;
        const delta = end - (view.bottom - 12);
        if (Math.abs(delta) > 1) logEl.scrollTop += delta;
      } else {
        logEl.scrollTop = logEl.scrollHeight;
      }
    }
    go();
    requestAnimationFrame(function () {
      go();
      requestAnimationFrame(function () {
        go();
        chatPinning = false;
        if (chatNearEnd(logEl)) chatStick = true;
      });
    });
  }

  function chatLine(text, who, kind) {
    const logEl = chatLogEl();
    if (!logEl) return null;
    bindChatLog();
    const wrap = document.createElement("div");
    wrap.className = "play-line is-" + who + (kind ? " is-" + kind : "");
    const bubble = document.createElement("div");
    bubble.className = "play-bubble";
    const p = document.createElement("p");
    fillTalk(p, text);
    bubble.appendChild(p);
    wrap.appendChild(bubble);
    logEl.appendChild(wrap);
    pinChat(who === "me" || lookLive > 0);
    return wrap;
  }

  function setLiveText(text) {
    const clean = String(text || "").replace(/<\/?tool_call>\s*$/, "").trim();
    if (!clean) return;
    if (!liveBubble || !liveBubble.isConnected) liveBubble = chatLine("", "pal", "live");
    const p = liveBubble && liveBubble.querySelector("p");
    if (!p || p.dataset.text === clean) return;
    p.dataset.text = clean;
    p.textContent = "";
    fillTalk(p, clean);
    pinChat(false);
  }

  function endLive(finalText) {
    const text = String(finalText || "").trim();
    if (liveBubble && liveBubble.isConnected) {
      liveBubble.classList.remove("is-live");
      const p = liveBubble.querySelector("p");
      if (p && text) {
        p.textContent = "";
        fillTalk(p, text);
      }
      if (!text && p && !p.textContent) liveBubble.remove();
    } else if (text) {
      chatLine(text, "pal");
    }
    liveBubble = null;
  }

  function stepText(run) {
    if (!run) return "想一下…";
    if (run.state === "waiting") return "等你核准";
    const tools = run.tools || [];
    const last = tools[tools.length - 1];
    if (last && !last.done) {
      const label = TOOL_NAMES[last.tool] || last.tool || "做事";
      return label + "中…";
    }
    if (run.text) return "回覆中…";
    return tools.length ? "整理結果…" : "想一下…";
  }

  function showLook(phase) {
    const waitNode = document.getElementById("playWait");
    const bar = document.getElementById("playWaitBar");
    const jobEl = document.getElementById("playJob");
    if (jobEl) jobEl.textContent = phase;
    if (waitNode) {
      waitNode.hidden = false;
      waitNode.setAttribute("aria-label", phase);
    }
    if (window.PalMark && bar) window.PalMark.mountBar(bar);
    pinChat(false);
  }

  function hideLook() {
    const waitNode = document.getElementById("playWait");
    if (waitNode) waitNode.hidden = true;
    pinChat(false);
  }

  function setLookRun(on) {
    lookLive = on ? 1 : 0;
    setCabRun(!!on);
    setJobRun(document.querySelector('.settings-entry[data-job="stop"]'), false);
  }

  function sleep(ms) {
    return new Promise(function (resolve) { window.setTimeout(resolve, ms); });
  }

  function askApproval(run) {
    const ap = run && run.approval;
    if (!ap || !ap.prompt_id || approvalShown === ap.prompt_id) return;
    approvalShown = ap.prompt_id;
    // Hermes explains in English; only show a reason the reader can read (Chinese), never mixed-in English.
    const why = /[一-鿿]/.test(ap.description || "") ? "（" + ap.description + "）" : "";
    showAsk("approve", openTalk, "管家要執行這個指令" + why + "，要讓它做嗎？\n\n" + ap.command, false);
  }

  function finishRun(run) {
    if (run.state === "completed") {
      endLive(run.output || run.text || "");
      if (!run.output && !run.text) chatLine("做完了。", "pal");
    } else if (run.state === "cancelled") {
      endLive(run.text || "");
      chatLine("已停下來。", "pal");
    } else {
      endLive(run.text || "");
      chatLine(run.error || "這回合沒做完。再說一次。", "pal");
    }
  }

  async function watchRun() {
    const seq = ++lookSeq;
    const talk = openTalk;
    let misses = 0;
    setLookRun(true);
    showLook("想一下…");
    try {
      while (true) {
        if (seq !== lookSeq || talk !== openTalk) return;
        try {
          const x = await window.FamiGate.api("/api/run?talk=" + encodeURIComponent(talk), key, { timeout: 20000 });
          if (seq !== lookSeq || talk !== openTalk) return;
          if (!x.res || !x.res.ok) throw new Error("bad");
          misses = 0;
          const run = x.j && x.j.run;
          if (!run) {
            endLive("");
            return;
          }
          if (run.text) setLiveText(run.text);
          if (RUN_END[run.state]) {
            hideLook();
            finishRun(run);
            return;
          }
          showLook(stepText(run));
          if (run.state === "waiting") askApproval(run);
        } catch (err) {
          misses += 1;
          if (misses >= 12) {
            endLive("");
            chatLine("家裡還沒回。等一下再打開看看。", "pal");
            return;
          }
        }
        await sleep(1200);
      }
    } finally {
      if (seq === lookSeq) {
        hideLook();
        setLookRun(false);
        chatBusy = false;
      }
    }
  }

  async function loadTalk() {
    const logEl = chatLogEl();
    if (!logEl || !openTalk) return;
    logEl.innerHTML = "";
    liveBubble = null;
    approvalShown = "";
    showLook("翻紀錄…");
    const talk = openTalk;
    let x = null;
    try {
      x = await window.FamiGate.api("/api/talk?id=" + encodeURIComponent(talk), key, { timeout: 20000 });
    } catch (e) {}
    if (talk !== openTalk) return;
    hideLook();
    if (!x || !x.res || !x.res.ok || !x.j) {
      chatLine((x && x.j && x.j.error) || "管家還沒醒，等一下再試。", "pal");
      return;
    }
    const turns = x.j.turns || [];
    if (!turns.length) chatLine("我在。要我做什麼？", "pal");
    turns.forEach(function (t) { chatLine(t.text, t.role); });
    const run = x.j.run;
    if (run && RUN_LIVE[run.state]) {
      chatBusy = true;
      watchRun();
    }
    pinChat(true);
  }

  async function sendChat() {
    if (chatBusy || !openTalk) return;
    const input = document.getElementById("playInput");
    const text = ((input && input.value) || "").trim();
    if (!text) return;
    chatBusy = true;
    if (input) input.value = "";
    chatLine(text, "me");
    showLook("交給管家…");
    setLookRun(true);
    try {
      const x = await postJson("/api/chat", { talk: openTalk, text: text }, 45000);
      if (x.res && x.res.ok && x.j && x.j.run) {
        if (x.j.title && x.j.title !== openTitle) {
          openTitle = x.j.title;
          ensureModes();
        }
        watchRun();
        return;
      }
      if (x.res && x.res.status === 409 && x.j && x.j.run) {
        chatLine(x.j.error || "管家還在做上一件事", "pal");
        watchRun();
        return;
      }
      chatLine((x.j && x.j.error) || "管家沒接到，再說一次。", "pal");
    } catch (e) {
      chatLine("家裡還沒回。再試一次。", "pal");
    }
    hideLook();
    setLookRun(false);
    chatBusy = false;
  }

  async function loadShelf() {
    if (openTalk) return;
    let x = null;
    try {
      x = await window.FamiGate.api("/api/shelf?tab=" + encodeURIComponent(hostTab), key, { timeout: 20000 });
    } catch (e) {}
    if (!x || !x.j || !feed || openTalk) return;
    catalog = {};
    feed.innerHTML = "";
    const items = x.j.items || [];
    items.forEach(function (it) { feed.appendChild(tileEl(it)); });
    if (hostTab === "all") paintPlus();
    else if (!items.length) {
      const empty = document.createElement("p");
      empty.className = "todo-empty";
      empty.textContent = "還沒有最愛。長按對話，點愛心。";
      feed.appendChild(empty);
    }
    setCabRun(items.some(function (it) { return it.running; }));
    if (tagBoard) tagBoard.hidden = false;
    paintPicks();
    paintLayer();
    layoutStage();
  }

  function fillAct(title, nodes) {
    const mask = document.getElementById("actMask");
    const head = document.getElementById("actTitle");
    const body = document.getElementById("actBody");
    if (head) head.textContent = title;
    if (body) {
      body.innerHTML = "";
      nodes.forEach(function (n) { body.appendChild(n); });
    }
    if (mask) mask.hidden = false;
  }

  function lineP(text) {
    const p = document.createElement("p");
    p.textContent = text;
    return p;
  }

  async function openStatus() {
    fillAct("管家狀態", [lineP("問一下家裡…")]);
    let s = null;
    try {
      const x = await window.FamiGate.api("/api/status", key, { timeout: 15000 });
      s = x.j;
    } catch (e) {}
    if (!s) {
      fillAct("管家狀態", [lineP("家裡沒回應。")]);
      return;
    }
    const loaded = (s.loaded || []).length ? "已載入（" + s.loaded.join("、") + "）" : "閒置中，下一句會先載入，約需 1–2 分鐘";
    fillAct("管家狀態", [
      lineP("管家：" + (s.hermes ? "醒著" + (s.version ? "（Hermes " + s.version + "）" : "") : "沒回應")),
      lineP("模型：" + (s.model || "未設定")),
      lineP("本地模型服務：" + (s.ollama ? loaded : "沒回應")),
    ]);
  }

  function talkForm(id, placeholder, value, onGo) {
    const form = document.createElement("form");
    form.className = "tag-picker-form";
    const input = document.createElement("input");
    input.className = "tag-search-input";
    input.id = id;
    input.maxLength = 40;
    input.placeholder = placeholder;
    input.value = value || "";
    form.appendChild(input);
    const go = document.createElement("button");
    go.type = "button";
    go.className = "tag-apply";
    go.innerHTML = '<span class="tag-apply-face">確認</span>';
    let sending = false;
    async function run() {
      if (sending) return;
      sending = true;
      go.disabled = true;
      try { await onGo((input.value || "").trim()); } finally {
        sending = false;
        go.disabled = false;
      }
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      run();
    });
    go.addEventListener("click", run);
    return [form, go];
  }

  function openNewTalk() {
    fillAct("新對話", talkForm("talkAdd", "主題（可以不寫）", "", async function (title) {
      const x = await postJson("/api/talk", { op: "add", title: title }, 20000);
      if (!x.res || !x.res.ok || !x.j || !x.j.talk) {
        fillAct("新對話", [lineP((x.j && x.j.error) || "管家沒接到，再試一次。")]);
        return;
      }
      closeAct();
      openTalkLayer(x.j.talk.id, x.j.talk.title);
    }));
  }

  function openRename() {
    if (!openTalk) return;
    fillAct("重新命名", talkForm("talkName", "對話名稱", openTitle, async function (title) {
      if (!title) return;
      const x = await postJson("/api/talk", { op: "rename", id: openTalk, title: title });
      if (x.res && x.res.ok) {
        openTitle = title;
        ensureModes();
      }
      closeAct();
    }));
  }

  async function stopTalk() {
    if (!openTalk || !lookLive) return;
    const entry = document.querySelector('.settings-entry[data-job="stop"]');
    setJobRun(entry, true);
    try { await postJson("/api/stop", { talk: openTalk }); } finally { setJobRun(entry, false); }
  }

  function closeAsk() {
    const mask = document.getElementById("askMask");
    if (mask) mask.hidden = true;
    askTarget = "";
    askKind = "";
  }

  function showAsk(kind, id, message, destroy) {
    askKind = kind;
    askTarget = id;
    const mask = document.getElementById("askMask");
    const text = document.getElementById("askText");
    const yes = document.getElementById("askYes");
    const ok = document.getElementById("askOk");
    if (text) {
      text.textContent = message;
      text.style.whiteSpace = "pre-wrap";
    }
    if (yes) yes.hidden = !destroy;
    if (ok) ok.hidden = !!destroy;
    if (mask) mask.hidden = false;
  }

  function askTrashTalks() {
    if (!selected.size) return;
    showAsk("del-talks", "", "刪掉選取的對話？紀錄會一起刪除。", true);
  }

  function askDeleteTalk() {
    if (!openTalk) return;
    showAsk("del-talk", openTalk, "刪掉這段對話？紀錄會一起刪除。", true);
  }

  function ensureChatGear() {
    const host = document.getElementById("chat-settings");
    if (!host) return;
    if (chatGearWrap && chatGearWrap.isConnected) {
      host.hidden = !openTalk;
      return;
    }
    chatGearWrap = host;
    host.innerHTML = "";
    const menu = document.createElement("div");
    menu.className = "settings-menu";
    menu.setAttribute("role", "menu");
    menu.hidden = true;
    menu.appendChild(gearRow(PEN, "重新命名", "rename", openRename));
    menu.appendChild(gearRow(STOP, "停下來", "stop", stopTalk));
    menu.appendChild(gearRow(TRASH, "刪除", "drop-talk", askDeleteTalk));
    host.appendChild(gearToggle(menu));
    host.appendChild(menu);
    host.hidden = !openTalk;
  }

  async function loadShelfSafe() {
    try { await loadShelf(); } catch (e) {}
  }

  function refreshOrigin() {
    return fetch("./config.js?t=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.text(); })
      .then(function (text) {
        const m = /VAULT_ORIGIN\s*=\s*"(https?:\/\/[^"]+)"/.exec(text);
        if (m) window.VAULT_ORIGIN = m[1];
      })
      .catch(function () {});
  }

  function scheduleReconnect() {
    if (ready || bootTimer) return;
    bootTimer = window.setTimeout(function () {
      bootTimer = 0;
      refreshOrigin().then(boot);
    }, 12000);
  }

  async function boot() {
    if (booting || ready) return;
    booting = true;
    window.FamiGate.blockWebChrome();
    window.FamiGate.bindKeyboard();
    setBoot(true, "正在叫醒管家…");
    key = window.BUTLER_VIEW_KEY || window.FamiGate.currentKey();
    if (window.BUTLER_FORCE_INVITE) key = window.BUTLER_URL_KEY || "";
    try {
      if (!window.FamiGate.origin()) {
        if (statusEl) statusEl.textContent = "維護中,請5分鐘後再試";
        scheduleReconnect();
        return;
      }
      await window.FamiGate.api("/api/public", "", { timeout: 8000 }).catch(function () { return null; });
      if (!key) {
        setBoot(false);
        if (window.BUTLER_FORCE_INVITE || window.BUTLER_URL_KEY) showInvite();
        else if (statusEl) statusEl.textContent = "請用邀請連結打開";
        return;
      }
      const x = await window.FamiGate.api("/api/door", key, { timeout: 20000 });
      if (!x.res || !x.res.ok || !x.j) {
        if (statusEl) statusEl.textContent = x.res && x.res.status === 401 ? "鑰匙不對，請用邀請連結打開" : "維護中,請5分鐘後再試";
        if (!(x.res && x.res.status === 401)) scheduleReconnect();
        return;
      }
      if (x.j.kind === "invite") {
        setBoot(false);
        showInvite();
        if (statusEl) statusEl.textContent = "";
        return;
      }
      hideInvite();
      const blobs = document.querySelector(".blobs");
      if (blobs) blobs.hidden = true;
      window.FamiGate.savePersonal(key);
      window.FamiGate.pinKey(key);
      renderMe(x.j.reader);
      ensureModes();
      setBoot(false, "");
      if (statusEl) statusEl.textContent = "";
      pickTab(hostTab);
      ready = true;
      if (typeof navigator.standalone === "boolean" && !navigator.standalone) {
        const seen = localStorage.getItem("butler.installed");
        if (!seen && homeInstall) homeInstall.hidden = false;
      }
    } catch (e) {
      if (statusEl) statusEl.textContent = "維護中,請5分鐘後再試";
      scheduleReconnect();
    } finally {
      booting = false;
    }
  }

  if (goBtn) goBtn.addEventListener("click", function () {
    if (busy) return;
    if (window.FamiGate.needsSafari()) return;
    goBtn.hidden = true;
    if (!nameForm || !nameInput) return;
    nameForm.hidden = false;
    nameInput.readOnly = true;
    nameInput.addEventListener("touchend", function once(ev) {
      if (Math.hypot(ev.changedTouches[0].clientX - (this._x || 0), ev.changedTouches[0].clientY - (this._y || 0)) > 12) return;
      nameInput.readOnly = false;
      nameInput.focus();
    });
    nameInput.addEventListener("touchstart", function (ev) {
      this._x = ev.touches[0].clientX;
      this._y = ev.touches[0].clientY;
    });
    setTimeout(function () {
      nameInput.readOnly = false;
      nameInput.focus();
    }, 50);
  });

  if (nameForm) nameForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (busy) return;
    const inviteKey = window.BUTLER_URL_KEY || window.FamiGate.currentKey();
    if (!inviteKey) {
      if (nameErr) nameErr.textContent = "請用邀請連結打開";
      return;
    }
    busy = true;
    startWait();
    const name = (nameInput.value || "").trim();
    try {
      const x = await window.FamiGate.api("/api/invite/name", inviteKey, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name }),
        timeout: 20000,
      });
      if (!x.res.ok || !x.j || !x.j.token) {
        nameErr.textContent = (x.j && x.j.error) || "請再試一次";
        waitEl.hidden = true;
        nameForm.hidden = false;
        busy = false;
        return;
      }
      window.FamiGate.savePersonal(x.j.token);
      location.href = "./index.html?k=" + encodeURIComponent(x.j.token) + "#k=" + encodeURIComponent(x.j.token);
    } catch (err) {
      nameErr.textContent = "家裡還沒開";
      waitEl.hidden = true;
      nameForm.hidden = false;
      busy = false;
    }
  });

  const homeInstalled = document.getElementById("home-installed");
  if (homeInstalled) homeInstalled.addEventListener("click", function () {
    try { localStorage.setItem("butler.installed", "1"); } catch (e) {}
    if (homeInstall) homeInstall.hidden = true;
  });

  async function uploadMe(input, field, job, wait) {
    const file = input.files && input.files[0];
    if (!file) return;
    const entry = document.querySelector('.settings-entry[data-job="' + job + '"]');
    setJobRun(entry, true);
    if (wait) showWaitCard(wait);
    else setCabRun(true);
    try {
      const fd = new FormData();
      fd.append(field, file);
      await postFile(window.FamiGate.origin() + "/api/" + field + "?k=" + encodeURIComponent(key), fd, setWaitPct);
      const door = await window.FamiGate.api("/api/door", key, { timeout: 15000 });
      if (door.j && door.j.reader) renderMe(door.j.reader);
    } catch (e) {} finally {
      setJobRun(entry, false);
      if (wait) hideWaitCard();
      else setCabRun(false);
      input.value = "";
    }
  }

  if (coverInput) coverInput.addEventListener("change", function () { uploadMe(coverInput, "cover", "cover", ""); });
  if (backdropInput) backdropInput.addEventListener("change", function () { uploadMe(backdropInput, "backdrop", "backdrop", "更換背景中"); });

  const playForm = document.getElementById("playForm");
  if (playForm) playForm.addEventListener("submit", function (e) {
    e.preventDefault();
    sendChat();
  });
  const actClose = document.getElementById("actClose");
  if (actClose) actClose.addEventListener("click", closeAct);
  bindMaskClose("actMask", closeAct);
  // An approval must be answered with a button: tapping the mask does not count as "no".
  bindMaskClose("askMask", function () { if (askKind !== "approve") closeAsk(); });
  const askNo = document.getElementById("askNo");
  const askYes = document.getElementById("askYes");
  const askOk = document.getElementById("askOk");

  async function answerApproval(approve) {
    const talk = askTarget;
    closeAsk();
    if (!talk) return;
    showLook(approve ? "開始做…" : "已拒絕");
    const x = await postJson("/api/approve", { talk: talk, approve: approve }, 20000).catch(function () { return null; });
    if (!x || !x.res || !x.res.ok) {
      approvalShown = "";
      chatLine((x && x.j && x.j.error) || "這個核准沒送到，等一下會再問一次。", "pal");
    }
  }

  if (askNo) askNo.addEventListener("click", function () {
    if (askKind === "approve") answerApproval(false);
    else closeAsk();
  });

  async function finishAsk() {
    const kind = askKind;
    const target = askTarget;
    const ids = Array.from(selected);
    if (kind === "approve") {
      answerApproval(true);
      return;
    }
    closeAsk();
    if (kind === "del-talk" && target) {
      await postJson("/api/talk", { op: "delete", id: target }, 20000);
      closeTalkLayer();
      return;
    }
    if (kind === "del-talks") {
      for (let i = 0; i < ids.length; i++) {
        await postJson("/api/talk", { op: "delete", id: ids[i] }, 20000);
      }
      clearSelect();
      loadShelfSafe();
    }
  }
  if (askOk) askOk.addEventListener("click", finishAsk);
  if (askYes) askYes.addEventListener("click", finishAsk);
  if (shelfBack) shelfBack.addEventListener("click", function (ev) {
    ev.preventDefault();
    closeTalkLayer();
  });
  if (talkCoverInput) talkCoverInput.addEventListener("change", async function () {
    const file = talkCoverInput.files && talkCoverInput.files[0];
    if (!file || !selected.size) return;
    const btn = document.querySelector(".rail-cover");
    if (btn) btn.classList.add("is-run");
    showWaitCard("更換封面中");
    const ids = Array.from(selected);
    try {
      for (let i = 0; i < ids.length; i++) {
        const fd = new FormData();
        fd.append("cover", file, file.name || "cover.jpg");
        await postFile(
          window.FamiGate.origin() + "/api/talk-cover?id=" + encodeURIComponent(ids[i]) + "&k=" + encodeURIComponent(key),
          fd,
          setWaitPct
        );
      }
      setWaitPct(100);
    } catch (e) {} finally {
      hideWaitCard();
      if (btn) btn.classList.remove("is-run");
      talkCoverInput.value = "";
      clearSelect();
      loadShelfSafe();
    }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState !== "visible" || !ready) return;
    if (openTalk && !lookLive) loadTalk();
    else if (!openTalk) loadShelfSafe();
  });
  window.addEventListener("resize", layoutStage);
  if (feed || goBtn) boot();
})();

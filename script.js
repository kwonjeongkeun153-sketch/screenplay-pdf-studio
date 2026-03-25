const STORAGE_KEY = "scene-current-screenplay";

const SAMPLE_STATE = {
  meta: {
    title: "0.3 SECONDS",
    subtitle: "0.3초",
    draftLabel: "Final Short Screenplay Draft",
    writer: "Jeongkeun Kwon",
    collaboration: "x OpenAI",
    genre: "Drama",
    runningTime: "approx. 12 min",
    cast: "3",
    logline: "우리가 지금이라 부르는 순간은, 이미 지나간 순간이다."
  },
  blocks: [
    { type: "transition", text: "FADE IN:" },
    { type: "scene", text: "INT. 대학교 강의실 - 낮" },
    { type: "action", text: "형광등 아래 빽빽하게 들어찬 학생들. 교수가 스크린을 켠다.\n\"인간의 뇌는 현실보다 0.3초 늦게 세상을 처리한다.\"" },
    { type: "dialogue", speaker: "김 교수", text: "우리가 '지금'이라고 느끼는 순간은... 사실\n이미 지나간 순간입니다." },
    { type: "action", text: "강의실 뒤쪽, 이지수(25)는 노트 대신 핸드폰 화면을 들여다보고 있다. 화면엔 3개월 전 전 남자친구와 함께 찍은 사진이 가득하다." },
    { type: "dialogue", speaker: "김 교수", parenthetical: "계속해서", text: "뇌가 감각을 처리하는 데 0.3초가 걸리니까요.\n따라서 우리는 항상... 과거를 살고 있는 겁니다." },
    { type: "action", text: "지수는 그 말에 멈칫한다. 천천히 핸드폰을 내려놓고, 처음으로 강의실 스크린을 바라본다." },
    { type: "scene", text: "EXT. 대학교 캠퍼스 - 낮" },
    { type: "action", text: "강의가 끝나고. 지수는 이어폰을 꽂은 채 핸드폰을 보며 걷는다. 그때, 카페 앞치마를 두른 강민준과 정면으로 부딪힌다. 커피가 쏟아진다." },
    { type: "dialogue", speaker: "지수", text: "아, 죄송해요... 제가 핸드폰을 보면서..." },
    { type: "dialogue", speaker: "민준", parenthetical: "잠시 그녀를 바라보며", text: "괜찮아요. 저도 안 보고 걸었으니까요." },
    { type: "scene", text: "INT. 작은 카페 - 연속" },
    { type: "action", text: "오래된 나무 가구, 창가에 햇빛이 얹힌 작은 동네 카페. 민준이 새 커피를 내려 지수에게 건넨다." },
    { type: "dialogue", speaker: "지수", text: "고마워요. 그런데... 아까 하신 말이 무슨 뜻이에요? '지금 어디 계셨냐'고요." },
    { type: "dialogue", speaker: "민준", text: "눈은 여기 있는데 마음이 딴 데 가 있잖아요. 다들 그렇더라고요." },
    { type: "action", text: "지수는 처음으로 자신이 쥔 커피잔을 내려다보고 천천히 향을 맡는다. 무언가를 붙잡듯 숨을 들이쉰다." },
    { type: "scene", text: "EXT. 공원 - 이른 아침" },
    { type: "action", text: "지수와 민준이 나란히 걷는다. 지수의 손에는 핸드폰 대신 카메라가 들려 있다." },
    { type: "dialogue", speaker: "지수", text: "어젯밤부터요. 그냥... 지금 이 순간들을 담고 싶어서." },
    { type: "dialogue", speaker: "민준", text: "이미 사라질 거라는 걸 알기 때문 아닐까요." },
    { type: "centered", text: "THE END" }
  ]
};

const BLOCK_TYPES = {
  scene: {
    label: "Scene Heading",
    defaults: { type: "scene", text: "INT. 새로운 공간 - 낮" }
  },
  action: {
    label: "Action",
    defaults: { type: "action", text: "장면의 분위기, 행동, 시각 정보를 적어주세요." }
  },
  dialogue: {
    label: "Dialogue",
    defaults: { type: "dialogue", speaker: "인물", parenthetical: "", text: "대사를 입력하세요." }
  },
  transition: {
    label: "Transition",
    defaults: { type: "transition", text: "CUT TO:" }
  },
  centered: {
    label: "Centered",
    defaults: { type: "centered", text: "TITLE CARD" }
  },
  shot: {
    label: "Shot / Insert",
    defaults: { type: "shot", text: "INSERT - 클로즈업" }
  }
};

const refs = {
  metaForm: document.querySelector("#metaForm"),
  blocksList: document.querySelector("#blocksList"),
  newBlockType: document.querySelector("#newBlockType"),
  addBlockBtn: document.querySelector("#addBlockBtn"),
  bottomBlockType: document.querySelector("#bottomBlockType"),
  bottomAddBlockBtn: document.querySelector("#bottomAddBlockBtn"),
  floatingBlockType: document.querySelector("#floatingBlockType"),
  floatingAddBlockBtn: document.querySelector("#floatingAddBlockBtn"),
  loadSampleBtn: document.querySelector("#loadSampleBtn"),
  clearBtn: document.querySelector("#clearBtn"),
  printBtn: document.querySelector("#printBtn"),
  previewPages: document.querySelector("#previewPages"),
  measurementContent: document.querySelector("#measurementContent"),
  sceneCount: document.querySelector("#sceneCount"),
  dialogueCount: document.querySelector("#dialogueCount"),
  pageCount: document.querySelector("#pageCount"),
  saveStateLabel: document.querySelector("#saveStateLabel")
};

let state = loadState();
let latestPageCount = 0;

init();

function init() {
  syncAddTypeControls(refs.newBlockType.value || "scene");
  hydrateMetaForm();
  renderBlocksEditor();
  renderAll();
  wireEvents();
}

function wireEvents() {
  refs.metaForm.addEventListener("input", handleMetaInput);
  refs.newBlockType.addEventListener("change", handleAddTypeChange);
  refs.bottomBlockType.addEventListener("change", handleAddTypeChange);
  refs.floatingBlockType.addEventListener("change", handleAddTypeChange);
  refs.addBlockBtn.addEventListener("click", () => handleAddBlock(refs.newBlockType.value));
  refs.bottomAddBlockBtn.addEventListener("click", () => handleAddBlock(refs.bottomBlockType.value));
  refs.floatingAddBlockBtn.addEventListener("click", () => handleAddBlock(refs.floatingBlockType.value));
  refs.loadSampleBtn.addEventListener("click", loadSample);
  refs.clearBtn.addEventListener("click", clearDocument);
  refs.printBtn.addEventListener("click", () => window.print());
  refs.blocksList.addEventListener("input", handleBlockInput);
  refs.blocksList.addEventListener("click", handleBlockClick);
}

function handleMetaInput(event) {
  const { name, value } = event.target;
  state.meta[name] = value;
  renderAll();
}

function handleAddTypeChange(event) {
  syncAddTypeControls(event.target.value);
}

function handleAddBlock(type = refs.newBlockType.value) {
  syncAddTypeControls(type);
  state.blocks.push(cloneData(BLOCK_TYPES[type].defaults));
  renderBlocksEditor();
  renderAll();
  focusLastBlock();
}

function handleBlockInput(event) {
  const card = event.target.closest("[data-index]");
  if (!card) {
    return;
  }

  const index = Number(card.dataset.index);
  const field = event.target.dataset.field;
  if (!field || Number.isNaN(index) || !state.blocks[index]) {
    return;
  }

  state.blocks[index][field] = event.target.value;

  if (field === "type") {
    state.blocks[index] = migrateBlockShape(state.blocks[index], event.target.value);
    renderBlocksEditor();
  }

  renderAll();
}

function handleBlockClick(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) {
    return;
  }

  const card = button.closest("[data-index]");
  if (!card) {
    return;
  }

  const index = Number(card.dataset.index);
  const action = button.dataset.action;

  if (action === "delete") {
    state.blocks.splice(index, 1);
  }

  if (action === "move-up" && index > 0) {
    [state.blocks[index - 1], state.blocks[index]] = [state.blocks[index], state.blocks[index - 1]];
  }

  if (action === "move-down" && index < state.blocks.length - 1) {
    [state.blocks[index + 1], state.blocks[index]] = [state.blocks[index], state.blocks[index + 1]];
  }

  renderBlocksEditor();
  renderAll();
}

function loadSample() {
  state = cloneData(SAMPLE_STATE);
  hydrateMetaForm();
  renderBlocksEditor();
  renderAll();
}

function clearDocument() {
  state = {
    meta: {
      title: "",
      subtitle: "",
      draftLabel: "New Screenplay Draft",
      writer: "",
      collaboration: "",
      genre: "",
      runningTime: "",
      cast: "",
      logline: ""
    },
    blocks: [
      cloneData(BLOCK_TYPES.transition.defaults),
      cloneData(BLOCK_TYPES.scene.defaults),
      cloneData(BLOCK_TYPES.action.defaults)
    ]
  };

  hydrateMetaForm();
  syncAddTypeControls("scene");
  renderBlocksEditor();
  renderAll();
}

function hydrateMetaForm() {
  const fields = refs.metaForm.elements;

  Object.entries(state.meta).forEach(([key, value]) => {
    if (fields[key]) {
      fields[key].value = value;
    }
  });
}

function renderBlocksEditor() {
  refs.blocksList.innerHTML = state.blocks.map((block, index) => renderBlockCard(block, index)).join("");
}

function focusLastBlock() {
  requestAnimationFrame(() => {
    const cards = refs.blocksList.querySelectorAll(".block-card");
    const lastCard = cards[cards.length - 1];
    if (!lastCard) {
      return;
    }

    lastCard.scrollIntoView({ behavior: "smooth", block: "center" });

    const focusTarget = lastCard.querySelector("textarea, input, select");
    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
    }
  });
}

function renderBlockCard(block, index) {
  return `
    <article class="block-card" data-index="${index}">
      <div class="block-card-header">
        <div class="block-index">${String(index + 1).padStart(2, "0")}</div>
        <label class="field">
          <span>블록 타입</span>
          <select data-field="type">
            ${Object.entries(BLOCK_TYPES).map(([value, config]) => `
              <option value="${value}" ${block.type === value ? "selected" : ""}>${config.label}</option>
            `).join("")}
          </select>
        </label>
        <div class="icon-row">
          <button class="icon-button" type="button" data-action="move-up" aria-label="위로 이동">↑</button>
          <button class="icon-button" type="button" data-action="move-down" aria-label="아래로 이동">↓</button>
          <button class="icon-button" type="button" data-action="delete" aria-label="삭제">×</button>
        </div>
      </div>
      <div class="block-field-grid">
        ${renderBlockFields(block)}
      </div>
    </article>
  `;
}

function renderBlockFields(block) {
  if (block.type === "dialogue") {
    return `
      <div class="split-grid">
        <label class="field">
          <span>캐릭터명</span>
          <input type="text" data-field="speaker" value="${escapeAttribute(block.speaker || "")}" placeholder="인물 이름">
        </label>
        <label class="field">
          <span>괄호 노트</span>
          <input type="text" data-field="parenthetical" value="${escapeAttribute(block.parenthetical || "")}" placeholder="작게, 웃으며, V.O.">
        </label>
      </div>
      <label class="field">
        <span>대사</span>
        <textarea rows="4" data-field="text" placeholder="대사를 입력하세요.">${escapeHtml(block.text || "")}</textarea>
      </label>
    `;
  }

  const labelMap = {
    scene: "Scene Heading",
    action: "Action",
    transition: "Transition",
    centered: "Centered Text",
    shot: "Shot / Insert"
  };

  return `
    <label class="field">
      <span>${labelMap[block.type] || "본문"}</span>
      <textarea rows="${block.type === "action" ? 4 : 3}" data-field="text" placeholder="내용을 입력하세요.">${escapeHtml(block.text || "")}</textarea>
    </label>
  `;
}

function renderAll() {
  renderPreview();
  updateMetrics();
  saveState();
}

function renderPreview() {
  const pages = paginateBlocks(state.blocks);
  latestPageCount = pages.length;

  refs.previewPages.innerHTML = [
    renderCoverPage(state.meta),
    ...pages.map((pageBlocks, index) => renderScriptPage(pageBlocks, index + 1))
  ].join("");
}

function paginateBlocks(blocks) {
  const pages = [];
  const measurement = refs.measurementContent;
  const gap = parseFloat(getComputedStyle(measurement).gap) || 13;
  const limit = measurement.clientHeight;

  measurement.innerHTML = "";

  let currentPage = [];
  let usedHeight = 0;

  blocks.forEach((block) => {
    const element = buildPreviewElement(block);
    measurement.appendChild(element);
    const blockHeight = element.getBoundingClientRect().height;
    const nextHeight = currentPage.length ? usedHeight + gap + blockHeight : blockHeight;

    if (currentPage.length && nextHeight > limit) {
      pages.push(currentPage);
      currentPage = [block];
      measurement.innerHTML = "";
      const remeasured = buildPreviewElement(block);
      measurement.appendChild(remeasured);
      usedHeight = remeasured.getBoundingClientRect().height;
      return;
    }

    currentPage.push(block);
    usedHeight = nextHeight;
  });

  if (currentPage.length || pages.length === 0) {
    pages.push(currentPage);
  }

  measurement.innerHTML = "";
  return pages;
}

function renderCoverPage(meta) {
  return `
    <article class="paper cover-paper">
      <span class="cover-topline">Screenplay / Print Draft</span>
      <h2 class="cover-title">${escapeHtml(meta.title || "UNTITLED SCREENPLAY")}</h2>
      <p class="cover-subtitle">${escapeHtml(meta.subtitle || "부제목 또는 한국어 제목")}</p>
      <p class="cover-draft">${escapeHtml(meta.draftLabel || "Draft")}</p>
      <p class="cover-credit">${escapeHtml(meta.writer || "Writer Name")} ${meta.collaboration ? `<span>${escapeHtml(meta.collaboration)}</span>` : ""}</p>
      <div class="cover-meta">
        <article>
          <span>Genre</span>
          <strong>${escapeHtml(meta.genre || "Drama")}</strong>
        </article>
        <article>
          <span>Running Time</span>
          <strong>${escapeHtml(meta.runningTime || "approx. 10 min")}</strong>
        </article>
        <article>
          <span>Cast</span>
          <strong>${escapeHtml(meta.cast || "3")}</strong>
        </article>
      </div>
      <p class="cover-logline">"${escapeHtml(meta.logline || "작품의 정서와 질문을 여기에 적어주세요.")}"</p>
    </article>
  `;
}

function renderScriptPage(blocks, pageNumber) {
  return `
    <article class="paper script-paper">
      <div class="paper-page-number">${pageNumber}</div>
      <div class="script-content">
        ${blocks.map(renderPreviewBlock).join("")}
      </div>
    </article>
  `;
}

function renderPreviewBlock(block) {
  const text = formatMultiline(block.text || "");

  if (block.type === "scene") {
    return `<section class="script-block"><p class="script-scene">${escapeHtml((block.text || "").toUpperCase())}</p></section>`;
  }

  if (block.type === "action") {
    return `<section class="script-block"><p class="script-action">${text}</p></section>`;
  }

  if (block.type === "dialogue") {
    return `
      <section class="script-block">
        <p class="script-speaker">${escapeHtml((block.speaker || "CHARACTER").toUpperCase())}</p>
        ${block.parenthetical ? `<p class="script-parenthetical">(${escapeHtml(block.parenthetical)})</p>` : ""}
        <p class="script-dialogue">${text}</p>
      </section>
    `;
  }

  if (block.type === "transition") {
    return `<section class="script-block"><p class="script-transition">${escapeHtml((block.text || "").toUpperCase())}</p></section>`;
  }

  if (block.type === "centered") {
    return `<section class="script-block"><p class="script-centered">${text}</p></section>`;
  }

  if (block.type === "shot") {
    return `<section class="script-block"><p class="script-shot">${escapeHtml((block.text || "").toUpperCase())}</p></section>`;
  }

  return `<section class="script-block"><p class="script-action">${text}</p></section>`;
}

function buildPreviewElement(block) {
  const wrapper = document.createElement("div");
  wrapper.innerHTML = renderPreviewBlock(block).trim();
  return wrapper.firstElementChild;
}

function updateMetrics() {
  refs.sceneCount.textContent = String(state.blocks.filter((block) => block.type === "scene").length);
  refs.dialogueCount.textContent = String(state.blocks.filter((block) => block.type === "dialogue").length);
  refs.pageCount.textContent = String(latestPageCount);
}

function syncAddTypeControls(type) {
  [refs.newBlockType, refs.bottomBlockType, refs.floatingBlockType].forEach((select) => {
    if (select) {
      select.value = type;
    }
  });
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  refs.saveStateLabel.textContent = `자동 저장됨 · ${new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}`;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return cloneData(SAMPLE_STATE);
    }

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return cloneData(SAMPLE_STATE);
    }

    return {
      meta: { ...cloneData(SAMPLE_STATE.meta), ...(parsed.meta || {}) },
      blocks: Array.isArray(parsed.blocks) && parsed.blocks.length
        ? parsed.blocks.map(normalizeBlock)
        : cloneData(SAMPLE_STATE.blocks)
    };
  } catch (error) {
    return cloneData(SAMPLE_STATE);
  }
}

function normalizeBlock(block) {
  return migrateBlockShape({
    type: block.type || "action",
    text: block.text || "",
    speaker: block.speaker || "",
    parenthetical: block.parenthetical || ""
  }, block.type || "action");
}

function migrateBlockShape(block, nextType) {
  const migrated = { ...cloneData(BLOCK_TYPES[nextType].defaults), ...block, type: nextType };

  if (nextType !== "dialogue") {
    delete migrated.speaker;
    delete migrated.parenthetical;
  }

  return migrated;
}

function formatMultiline(text) {
  return escapeHtml(text).replace(/\n/g, "<br>");
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replace(/`/g, "&#96;");
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

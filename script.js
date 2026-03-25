const STORAGE_KEY = "script-maker-state";
const UI_STORAGE_KEY = "script-maker-ui";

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
    defaults: { type: "action", text: "장면의 분위기와 행동을 적어주세요." }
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

const PAPER_PRESETS = {
  a4: {
    pageSize: "A4",
    width: "210mm",
    height: "297mm",
    coverTop: "38mm",
    coverSide: "28mm",
    coverBottom: "30mm",
    coverGuideInset: "22mm",
    margins: {
      standard: {
        top: "18mm",
        right: "16mm",
        bottom: "18mm",
        left: "24mm",
        pageNumberTop: "11mm",
        pageNumberRight: "12mm"
      },
      compact: {
        top: "16mm",
        right: "14mm",
        bottom: "16mm",
        left: "22mm",
        pageNumberTop: "9mm",
        pageNumberRight: "11mm"
      }
    },
    tips: {
      standard: "A4 표준은 일반 프린터에서 글자 비율이 가장 안정적으로 맞습니다.",
      compact: "A4 촘촘 설정은 글자 비율을 유지하면서 한 페이지에 대사를 조금 더 담습니다."
    }
  },
  letter: {
    pageSize: "Letter",
    width: "8.5in",
    height: "11in",
    coverTop: "1.5in",
    coverSide: "1.2in",
    coverBottom: "1.2in",
    coverGuideInset: "0.9in",
    margins: {
      standard: {
        top: "1in",
        right: "1in",
        bottom: "1in",
        left: "1.5in",
        pageNumberTop: "0.55in",
        pageNumberRight: "0.6in"
      },
      compact: {
        top: "0.82in",
        right: "0.82in",
        bottom: "0.82in",
        left: "1.22in",
        pageNumberTop: "0.5in",
        pageNumberRight: "0.55in"
      }
    },
    tips: {
      standard: "US Letter 표준은 할리우드 대본 규격에 가장 가깝지만, 프린터가 A4면 자동 축소될 수 있습니다.",
      compact: "US Letter 촘촘 설정은 할리우드 느낌을 유지하면서도 대사를 조금 더 담을 수 있습니다."
    }
  }
};

const DENSITY_PRESETS = {
  standard: {
    blockGap: "0.14in",
    lineHeight: "1.5",
    speakerLeft: "56%",
    parentheticalLeft: "49%",
    parentheticalWidth: "28%",
    dialogueLeft: "41%",
    dialogueWidth: "44%"
  },
  compact: {
    blockGap: "0.11in",
    lineHeight: "1.42",
    speakerLeft: "53%",
    parentheticalLeft: "45%",
    parentheticalWidth: "32%",
    dialogueLeft: "37%",
    dialogueWidth: "50%"
  }
};

const INLINE_SUGGESTIONS = {
  scene: ["INT. 카페 - 밤", "EXT. 골목길 - 새벽", "INT. 지수의 방 - 밤"],
  action: ["잠시 침묵이 흐른다.", "그는 대답하지 못한 채 시선을 피한다.", "창밖 빛이 천천히 흔들린다."],
  dialogue: ["작게", "머뭇거리며", "단호하게"],
  transition: ["CUT TO:", "MATCH CUT TO:", "FADE OUT:"],
  centered: ["THE END", "3개월 후", "TITLE CARD"],
  shot: ["INSERT - 휴대폰 화면", "CLOSE ON - 손끝", "ANGLE ON - 창가"]
};

const TERM_LIBRARY = {
  scene: {
    title: "Scene Heading 추천",
    description: "장소와 시간 정보가 함께 들어가는 헤딩입니다. 보통 INT. 또는 EXT.로 시작합니다.",
    groups: [
      {
        title: "실내 장면",
        description: "대학, 집, 카페처럼 실내에서 벌어지는 장면에 자주 씁니다.",
        field: "text",
        mode: "replace",
        items: ["INT. 카페 - 밤", "INT. 대학교 강의실 - 낮", "INT. 지수의 방 - 밤"]
      },
      {
        title: "실외 장면",
        description: "거리, 공원, 캠퍼스 같은 바깥 장면에 잘 어울립니다.",
        field: "text",
        mode: "replace",
        items: ["EXT. 공원 - 이른 아침", "EXT. 대학교 캠퍼스 - 낮", "EXT. 골목길 - 새벽"]
      }
    ]
  },
  action: {
    title: "Action 추천",
    description: "대사 없이 보이는 행동, 분위기, 시각 정보를 적는 구간입니다.",
    groups: [
      {
        title: "감정이 보이는 행동",
        description: "인물의 심리나 망설임을 보이게 할 때 자주 씁니다.",
        field: "text",
        mode: "append",
        items: ["그는 대답하지 못한 채 시선을 피한다.", "잠시 침묵이 흐른다.", "손끝이 작게 떨린다."]
      },
      {
        title: "공간 분위기",
        description: "빛, 소리, 공기 같은 공간의 질감을 잡을 때 유용합니다.",
        field: "text",
        mode: "append",
        items: ["창밖 빛이 천천히 흔들린다.", "오래된 형광등 소리가 낮게 울린다.", "커피 향이 조용히 공간을 채운다."]
      }
    ]
  },
  dialogue: {
    title: "Dialogue 추천",
    description: "인물 이름, 괄호 지시문, 대사 문장 모두 추천 버튼으로 바로 넣을 수 있습니다.",
    groups: [
      {
        title: "괄호 지시문",
        description: "어떻게 말하는지, 어떤 톤인지 짧게 붙이는 표현입니다.",
        field: "parenthetical",
        mode: "replace",
        items: ["작게", "머뭇거리며", "단호하게", "웃으며", "V.O.", "O.S."]
      },
      {
        title: "대사 시작 문장",
        description: "장면을 여는 첫 문장이나 감정의 흐름을 잡는 표현입니다.",
        field: "text",
        mode: "append",
        items: ["저... 그 말이 계속 생각났어요.", "지금 이 순간에 있고 싶었어요.", "아직도 그때에서 못 나왔어요."]
      },
      {
        title: "캐릭터 이름 예시",
        description: "주인공이나 상대 인물 이름을 빠르게 넣을 때 쓸 수 있습니다.",
        field: "speaker",
        mode: "replace",
        items: ["지수", "민준", "김 교수"]
      }
    ]
  },
  transition: {
    title: "Transition 추천",
    description: "장면 전환의 흐름을 보여주는 마무리 문장입니다.",
    groups: [
      {
        title: "기본 전환문",
        description: "가장 자주 쓰는 전환 패턴입니다.",
        field: "text",
        mode: "replace",
        items: ["CUT TO:", "FADE OUT:", "SMASH CUT TO:"]
      },
      {
        title: "리듬감 있는 전환",
        description: "장면 연결을 더 세련되게 보이게 할 때 쓰기 좋습니다.",
        field: "text",
        mode: "replace",
        items: ["MATCH CUT TO:", "DISSOLVE TO:", "BACK TO SCENE:"]
      }
    ]
  },
  centered: {
    title: "Centered 추천",
    description: "중앙 정렬 텍스트는 시점 변화, 타이틀 카드, 엔딩 카드에 많이 씁니다.",
    groups: [
      {
        title: "타이틀 카드",
        description: "시간 점프나 삽입 문구에 적합합니다.",
        field: "text",
        mode: "replace",
        items: ["3개월 후", "그날 이후", "서울, 현재"]
      },
      {
        title: "엔딩 문구",
        description: "작품을 닫을 때 많이 쓰는 표현입니다.",
        field: "text",
        mode: "replace",
        items: ["THE END", "END OF SHORT FILM", "FADE TO BLACK"]
      }
    ]
  },
  shot: {
    title: "Shot / Insert 추천",
    description: "특정 사물이나 클로즈업을 강조할 때 쓰는 문장입니다.",
    groups: [
      {
        title: "클로즈업",
        description: "손, 눈빛, 사물처럼 작고 중요한 포인트를 강조할 때 씁니다.",
        field: "text",
        mode: "replace",
        items: ["CLOSE ON - 손끝", "CLOSE ON - 지수의 눈빛", "CLOSE ON - 커피잔"]
      },
      {
        title: "삽입 장면",
        description: "핸드폰 화면, 편지, 사진 같은 정보를 보여줄 때 잘 맞습니다.",
        field: "text",
        mode: "replace",
        items: ["INSERT - 휴대폰 화면", "INSERT - 오래된 사진", "ANGLE ON - 창가"]
      }
    ]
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
  paperSizeSelect: document.querySelector("#paperSizeSelect"),
  pageDensitySelect: document.querySelector("#pageDensitySelect"),
  printTip: document.querySelector("#printTip"),
  previewPages: document.querySelector("#previewPages"),
  measurementContent: document.querySelector("#measurementContent"),
  sceneCount: document.querySelector("#sceneCount"),
  dialogueCount: document.querySelector("#dialogueCount"),
  pageCount: document.querySelector("#pageCount"),
  saveStateLabel: document.querySelector("#saveStateLabel"),
  tabButtons: Array.from(document.querySelectorAll(".editor-tab")),
  tabPanels: Array.from(document.querySelectorAll(".tab-panel")),
  termsTypeSelect: document.querySelector("#termsTypeSelect"),
  termsTitle: document.querySelector("#termsTitle"),
  termsDescription: document.querySelector("#termsDescription"),
  termsSections: document.querySelector("#termsSections"),
  selectedBlockBanner: document.querySelector("#selectedBlockBanner")
};

let state = loadState();
let uiState = loadUiState();
let selectedBlockIndex = null;
let latestPageCount = 0;

init();

function init() {
  applyPageLayout();
  hydrateMetaForm();
  syncAddTypeControls(uiState.addType || "scene");
  setActiveTab(uiState.activeTab || "blocks");
  setTermsType(uiState.termsType || "scene");
  renderBlocksEditor();
  renderAll();
  wireEvents();
  waitForFonts().then(() => {
    renderPreview();
    updateMetrics();
  });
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
  refs.printBtn.addEventListener("click", handlePrintRequest);
  refs.paperSizeSelect.addEventListener("change", handlePrintSettingsChange);
  refs.pageDensitySelect.addEventListener("change", handlePrintSettingsChange);
  refs.blocksList.addEventListener("input", handleBlockInput);
  refs.blocksList.addEventListener("click", handleBlockClick);
  refs.blocksList.addEventListener("focusin", handleBlockFocus);
  refs.termsTypeSelect.addEventListener("change", (event) => setTermsType(event.target.value));
  refs.termsSections.addEventListener("click", handleTermChipClick);
  refs.tabButtons.forEach((button) => {
    button.addEventListener("click", () => setActiveTab(button.dataset.tab));
  });
  window.addEventListener("beforeprint", preparePrintPreview);
}

function handlePrintSettingsChange() {
  uiState.paperSize = refs.paperSizeSelect.value;
  uiState.pageDensity = refs.pageDensitySelect.value;
  applyPageLayout();
  renderAll();
}

async function handlePrintRequest() {
  await waitForFonts();
  preparePrintPreview();
  requestAnimationFrame(() => {
    requestAnimationFrame(() => window.print());
  });
}

function handleMetaInput(event) {
  const { name, value } = event.target;
  state.meta[name] = value;
  renderAll();
}

function handleAddTypeChange(event) {
  syncAddTypeControls(event.target.value);
  setTermsType(event.target.value);
}

function handleAddBlock(type = refs.newBlockType.value) {
  const block = cloneData(BLOCK_TYPES[type].defaults);
  state.blocks.push(block);
  selectedBlockIndex = state.blocks.length - 1;
  syncAddTypeControls(type);
  setTermsType(type);
  renderBlocksEditor();
  renderAll();
  focusBlockField(selectedBlockIndex, type === "dialogue" ? "speaker" : "text");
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

  selectedBlockIndex = index;
  state.blocks[index][field] = event.target.value;

  if (field === "type") {
    state.blocks[index] = migrateBlockShape(state.blocks[index], event.target.value);
    syncAddTypeControls(event.target.value);
    setTermsType(event.target.value);
    renderBlocksEditor();
  } else {
    refreshSelectionState();
    renderTermsPanel();
  }

  renderPreview();
  updateMetrics();
  saveState();
}

function handleBlockClick(event) {
  const actionButton = event.target.closest("button[data-action]");
  if (actionButton) {
    const card = actionButton.closest("[data-index]");
    if (!card) {
      return;
    }

    const index = Number(card.dataset.index);
    const action = actionButton.dataset.action;
    selectedBlockIndex = index;

    if (action === "delete") {
      state.blocks.splice(index, 1);
      if (!state.blocks.length) {
        selectedBlockIndex = null;
      } else if (index >= state.blocks.length) {
        selectedBlockIndex = state.blocks.length - 1;
      }
      renderBlocksEditor();
      renderAll();
      return;
    }

    if (action === "move-up" && index > 0) {
      [state.blocks[index - 1], state.blocks[index]] = [state.blocks[index], state.blocks[index - 1]];
      selectedBlockIndex = index - 1;
    }

    if (action === "move-down" && index < state.blocks.length - 1) {
      [state.blocks[index + 1], state.blocks[index]] = [state.blocks[index], state.blocks[index + 1]];
      selectedBlockIndex = index + 1;
    }

    renderBlocksEditor();
    renderAll();
    return;
  }

  const suggestionChip = event.target.closest("button[data-suggest-field]");
  if (suggestionChip) {
    const card = suggestionChip.closest("[data-index]");
    if (!card) {
      return;
    }

    const index = Number(card.dataset.index);
    selectedBlockIndex = index;
    applyValueToBlock(
      state.blocks[index],
      suggestionChip.dataset.suggestField,
      suggestionChip.dataset.suggestValue,
      suggestionChip.dataset.suggestMode
    );
    renderBlocksEditor();
    renderAll();
    focusBlockField(index, suggestionChip.dataset.suggestField);
    return;
  }

  const card = event.target.closest("[data-index]");
  if (card) {
    const index = Number(card.dataset.index);
    selectedBlockIndex = index;
    setTermsType(state.blocks[index].type);
    refreshSelectionState();
  }
}

function handleBlockFocus(event) {
  const card = event.target.closest("[data-index]");
  if (!card) {
    return;
  }

  const index = Number(card.dataset.index);
  selectedBlockIndex = index;
  setTermsType(state.blocks[index].type);
  refreshSelectionState();
}

function handleTermChipClick(event) {
  const chip = event.target.closest("button[data-term-field]");
  if (!chip) {
    return;
  }

  const type = chip.dataset.termType;
  const field = chip.dataset.termField;
  const mode = chip.dataset.termMode;
  const value = chip.dataset.termValue;

  const selectedBlock = getSelectedBlock();
  if (selectedBlock && selectedBlock.type === type) {
    applyValueToBlock(selectedBlock, field, value, mode);
    renderBlocksEditor();
    renderAll();
    setActiveTab("blocks");
    focusBlockField(selectedBlockIndex, field);
    return;
  }

  const newBlock = cloneData(BLOCK_TYPES[type].defaults);
  applyValueToBlock(newBlock, field, value, mode);
  state.blocks.push(newBlock);
  selectedBlockIndex = state.blocks.length - 1;
  syncAddTypeControls(type);
  setTermsType(type);
  renderBlocksEditor();
  renderAll();
  setActiveTab("blocks");
  focusBlockField(selectedBlockIndex, field);
}

function loadSample() {
  state = cloneData(SAMPLE_STATE);
  selectedBlockIndex = null;
  hydrateMetaForm();
  syncAddTypeControls("scene");
  setTermsType("scene");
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

  selectedBlockIndex = null;
  hydrateMetaForm();
  syncAddTypeControls("scene");
  setTermsType("scene");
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
  refreshSelectionState();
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
        ${renderInlineSuggestions(block)}
      </div>
    </article>
  `;
}

function renderBlockFields(block) {
  if (block.type === "dialogue") {
    return `
      <div class="split-grid">
        <label class="field">
          <span>캐릭터 이름</span>
          <input type="text" data-field="speaker" value="${escapeAttribute(block.speaker || "")}" placeholder="인물 이름">
        </label>
        <label class="field">
          <span>괄호 지시문</span>
          <input type="text" data-field="parenthetical" value="${escapeAttribute(block.parenthetical || "")}" placeholder="작게, 머뭇거리며, V.O.">
        </label>
      </div>
      <label class="field">
        <span>대사</span>
        <textarea rows="4" data-field="text" placeholder="대사를 입력하세요.">${escapeHtml(block.text || "")}</textarea>
      </label>
    `;
  }

  const labelMap = {
    scene: "장면 헤딩",
    action: "장면 설명",
    transition: "전환문",
    centered: "중앙 정렬 문구",
    shot: "샷 문구"
  };

  return `
    <label class="field">
      <span>${labelMap[block.type] || "본문"}</span>
      <textarea rows="${block.type === "action" ? 4 : 3}" data-field="text" placeholder="내용을 입력하세요.">${escapeHtml(block.text || "")}</textarea>
    </label>
  `;
}

function renderInlineSuggestions(block) {
  const items = INLINE_SUGGESTIONS[block.type] || [];
  if (!items.length) {
    return "";
  }

  const field = block.type === "dialogue" ? "parenthetical" : "text";
  const mode = block.type === "action" ? "append" : "replace";

  return `
    <div class="block-suggestion-strip">
      ${items.map((item) => `
        <button
          class="suggestion-chip"
          type="button"
          data-suggest-field="${field}"
          data-suggest-value="${escapeAttribute(item)}"
          data-suggest-mode="${mode}"
        >${escapeHtml(item)}</button>
      `).join("")}
    </div>
  `;
}

function renderAll() {
  renderPreview();
  renderTermsPanel();
  updateMetrics();
  refreshSelectionState();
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

function renderTermsPanel() {
  const type = uiState.termsType || "scene";
  const config = TERM_LIBRARY[type];
  refs.termsTypeSelect.value = type;
  refs.termsTitle.textContent = config.title;
  refs.termsDescription.textContent = config.description;

  refs.termsSections.innerHTML = config.groups.map((group) => `
    <article class="terms-card">
      <h4>${escapeHtml(group.title)}</h4>
      <p>${escapeHtml(group.description)}</p>
      <div class="terms-chip-row">
        ${group.items.map((item) => `
          <button
            class="term-chip"
            type="button"
            data-term-type="${type}"
            data-term-field="${group.field}"
            data-term-mode="${group.mode}"
            data-term-value="${escapeAttribute(item)}"
          >${escapeHtml(item)}</button>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function paginateBlocks(blocks) {
  const pages = [];
  const measurement = refs.measurementContent;
  const gap = parseFloat(getComputedStyle(measurement).gap) || 13;
  const limit = measurement.getBoundingClientRect().height || measurement.clientHeight;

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
      <span class="cover-topline">Script Maker / Print Draft</span>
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

function refreshSelectionState() {
  const cards = Array.from(refs.blocksList.querySelectorAll(".block-card"));
  cards.forEach((card, index) => {
    card.classList.toggle("is-active", index === selectedBlockIndex);
  });

  const selectedBlock = getSelectedBlock();
  if (!selectedBlock) {
    refs.selectedBlockBanner.textContent = "현재 선택된 블록이 없습니다. 블록을 클릭하면 추천 용어가 그 블록에 맞춰집니다.";
    return;
  }

  refs.selectedBlockBanner.textContent = `현재 선택: ${selectedBlockIndex + 1}번 블록 · ${BLOCK_TYPES[selectedBlock.type].label}`;
}

function setActiveTab(tab) {
  uiState.activeTab = tab;
  refs.tabButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tab);
  });
  refs.tabPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === tab);
  });
  saveUiState();
}

function applyPageLayout() {
  const paperKey = PAPER_PRESETS[uiState.paperSize] ? uiState.paperSize : "a4";
  const densityKey = DENSITY_PRESETS[uiState.pageDensity] ? uiState.pageDensity : "compact";
  const paperPreset = PAPER_PRESETS[paperKey];
  const densityPreset = DENSITY_PRESETS[densityKey];
  const marginPreset = paperPreset.margins[densityKey];

  uiState.paperSize = paperKey;
  uiState.pageDensity = densityKey;

  refs.paperSizeSelect.value = paperKey;
  refs.pageDensitySelect.value = densityKey;
  refs.printTip.textContent = paperPreset.tips[densityKey];

  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--paper-width", paperPreset.width);
  rootStyle.setProperty("--paper-height", paperPreset.height);
  rootStyle.setProperty("--paper-top", marginPreset.top);
  rootStyle.setProperty("--paper-right", marginPreset.right);
  rootStyle.setProperty("--paper-bottom", marginPreset.bottom);
  rootStyle.setProperty("--paper-left", marginPreset.left);
  rootStyle.setProperty("--block-gap", densityPreset.blockGap);
  rootStyle.setProperty("--cover-top", paperPreset.coverTop);
  rootStyle.setProperty("--cover-side", paperPreset.coverSide);
  rootStyle.setProperty("--cover-bottom", paperPreset.coverBottom);
  rootStyle.setProperty("--cover-guide-inset", paperPreset.coverGuideInset);
  rootStyle.setProperty("--page-number-top", marginPreset.pageNumberTop);
  rootStyle.setProperty("--page-number-right", marginPreset.pageNumberRight);
  rootStyle.setProperty("--script-line-height", densityPreset.lineHeight);
  rootStyle.setProperty("--speaker-left", densityPreset.speakerLeft);
  rootStyle.setProperty("--parenthetical-left", densityPreset.parentheticalLeft);
  rootStyle.setProperty("--parenthetical-width", densityPreset.parentheticalWidth);
  rootStyle.setProperty("--dialogue-left", densityPreset.dialogueLeft);
  rootStyle.setProperty("--dialogue-width", densityPreset.dialogueWidth);

  getDynamicPrintStyle().textContent = `@media print { @page { size: ${paperPreset.pageSize}; margin: 0; } }`;
  saveUiState();
}

function setTermsType(type) {
  uiState.termsType = type;
  refs.termsTypeSelect.value = type;
  renderTermsPanel();
  saveUiState();
}

function syncAddTypeControls(type) {
  uiState.addType = type;
  [refs.newBlockType, refs.bottomBlockType, refs.floatingBlockType].forEach((select) => {
    if (select) {
      select.value = type;
    }
  });
  saveUiState();
}

function focusBlockField(index, field) {
  requestAnimationFrame(() => {
    const card = refs.blocksList.querySelector(`[data-index="${index}"]`);
    if (!card) {
      return;
    }

    card.scrollIntoView({ behavior: "smooth", block: "center" });
    const target = card.querySelector(`[data-field="${field}"]`) || card.querySelector("textarea, input, select");
    if (target) {
      target.focus({ preventScroll: true });
    }
  });
}

function getSelectedBlock() {
  if (selectedBlockIndex === null || !state.blocks[selectedBlockIndex]) {
    return null;
  }
  return state.blocks[selectedBlockIndex];
}

function applyValueToBlock(block, field, value, mode = "replace") {
  if (mode === "append") {
    block[field] = block[field] ? `${block[field]}\n${value}` : value;
    return;
  }

  block[field] = value;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  refs.saveStateLabel.textContent = `자동 저장됨 · ${new Date().toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}`;
}

function saveUiState() {
  localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(uiState));
}

function preparePrintPreview() {
  applyPageLayout();
  renderPreview();
  updateMetrics();
}

function getDynamicPrintStyle() {
  let styleTag = document.querySelector("#dynamicPrintPageStyle");
  if (!styleTag) {
    styleTag = document.createElement("style");
    styleTag.id = "dynamicPrintPageStyle";
    document.head.appendChild(styleTag);
  }
  return styleTag;
}

function waitForFonts() {
  if (!document.fonts || !document.fonts.ready) {
    return Promise.resolve();
  }
  return document.fonts.ready.catch(() => undefined);
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return cloneData(SAMPLE_STATE);
    }

    const parsed = JSON.parse(raw);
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

function loadUiState() {
  try {
    const raw = localStorage.getItem(UI_STORAGE_KEY);
    if (!raw) {
      return { activeTab: "blocks", addType: "scene", termsType: "scene", paperSize: "a4", pageDensity: "compact" };
    }
    return {
      activeTab: "blocks",
      addType: "scene",
      termsType: "scene",
      paperSize: "a4",
      pageDensity: "compact",
      ...JSON.parse(raw)
    };
  } catch (error) {
    return { activeTab: "blocks", addType: "scene", termsType: "scene", paperSize: "a4", pageDensity: "compact" };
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

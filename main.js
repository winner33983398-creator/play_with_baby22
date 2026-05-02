// --- Play Database ---
const playDatabase = [
  {
    id: 'p1',
    name: "비닐봉지 바스락 오케스트라",
    minMonths: 3,
    maxMonths: 12,
    intensity: "medium",
    category: "sensory",
    description: "비닐봉지의 바스락거리는 소리를 즐기는 청각 자극 놀이입니다.",
    why: "청각 발달과 원인-결과 탐색 능력을 키워줍니다.",
    preparation: ["깨끗한 비닐봉지"],
    cost: 0,
    steps: [
      "휘의 손이 닿는 거리에 비닐봉지를 둡니다.",
      "보호자가 먼저 비닐을 구겨 소리를 들려줍니다.",
      "휘가 직접 만져보고 소리를 내도록 유도합니다."
    ],
    tips: "봉지를 입에 넣지 않도록 꼭 지켜봐 주세요!",
    isTummyTime: false
  },
  {
    id: 'p2',
    name: "거울 속의 또 다른 휘",
    minMonths: 4,
    maxMonths: 18,
    intensity: "low",
    category: "attachment",
    description: "거울을 보며 자기 인식과 사회성을 기르는 놀이입니다.",
    why: "자기 인식(Self-awareness) 및 정서적 유대감을 강화합니다.",
    preparation: ["안전한 아기 거울"],
    cost: 0,
    steps: [
      "휘와 함께 거울 앞에 앉습니다.",
      "거울 속 휘의 이름을 부르며 손을 흔들어 줍니다.",
      "휘의 코나 볼을 만지며 거울 속의 반응을 살핍니다."
    ],
    tips: "거울에 다양한 표정을 지어 보여주면 더 즐거워해요.",
    isTummyTime: false
  },
  {
    id: 'p3',
    name: "터미타임 보물찾기",
    minMonths: 2,
    maxMonths: 6,
    intensity: "high",
    category: "motor",
    description: "엎드린 자세에서 앞에 있는 장난감을 잡으려 노력하는 대근육 놀이입니다.",
    why: "목과 등 근육을 강화하여 기기 시작하는 기초를 만듭니다.",
    preparation: ["색깔이 선명한 장난감", "매트"],
    cost: 0,
    steps: [
      "휘를 안전한 매트 위에 엎드리게 합니다.",
      "휘의 시선이 닿는 곳에 좋아하는 장난감을 둡니다.",
      "휘가 손을 뻗어 잡을 수 있도록 응원해 주세요."
    ],
    tips: "수유 직후에는 피해주시고, 아기가 힘들어하면 즉시 중단하세요.",
    isTummyTime: true
  },
  {
    id: 'p4',
    name: "컬러 초점책 여행",
    minMonths: 1,
    maxMonths: 4,
    intensity: "low",
    category: "cognitive",
    description: "다양한 색 대비를 보며 시각적 집중력을 높이는 정적인 놀이입니다.",
    why: "시력 발달과 시각적 변별력을 높여줍니다.",
    preparation: ["컬러 초점책"],
    cost: 5000,
    steps: [
      "휘를 편안하게 눕히거나 앉힙니다.",
      "초점책을 휘의 눈에서 20-30cm 거리에 둡니다.",
      "그림 속 색깔 이름을 다정하게 말해줍니다."
    ],
    tips: "수유 후 차분하게 쉬는 시간에 하기 딱 좋아요.",
    isTummyTime: false
  },
  {
    id: 'p5',
    name: "딸랑이 리듬 파티",
    minMonths: 0,
    maxMonths: 8,
    intensity: "medium",
    category: "sensory",
    description: "딸랑이 소리에 맞춰 몸을 흔들거나 소리 나는 쪽을 쳐다보는 놀이입니다.",
    why: "소리의 방향을 인지하고 리듬감을 익힙니다.",
    preparation: ["딸랑이"],
    cost: 3000,
    steps: [
      "휘의 왼쪽, 오른쪽에서 번갈아 딸랑이를 흔들어 줍니다.",
      "휘가 소리 나는 쪽으로 고개를 돌리는지 확인합니다.",
      "딸랑이를 휘의 손에 쥐여주고 스스로 소리 내게 돕습니다."
    ],
    tips: "너무 큰 소리는 아기가 놀랄 수 있으니 주의하세요.",
    isTummyTime: false
  },
  {
    id: 'p6',
    name: "폭신폭신 베이비 마사지",
    minMonths: 0,
    maxMonths: 24,
    intensity: "low",
    category: "attachment",
    description: "부드러운 손길로 휘의 전신을 만져주며 교감하는 놀이입니다.",
    why: "정서적 안정감을 주고 혈액 순환을 돕습니다.",
    preparation: ["베이비 오일 또는 로션"],
    cost: 0,
    steps: [
      "휘를 따뜻한 곳에 편안하게 눕힙니다.",
      "손에 로션을 발라 따뜻하게 데운 후, 다리부터 천천히 주물러 줍니다.",
      "휘의 눈을 맞추며 다정한 목소리로 이야기해 줍니다."
    ],
    tips: "잠자기 전 수면 의식으로 활용하면 꿀잠에 도움이 돼요.",
    isTummyTime: false
  },
  {
    id: 'p7',
    name: "빨간 공 잡기 놀이",
    minMonths: 5,
    maxMonths: 12,
    intensity: "high",
    category: "motor",
    description: "데굴데굴 굴러가는 공을 따라가며 잡으려 노력하는 활동적인 놀이입니다.",
    why: "대근육 발달과 눈과 손의 협응력을 높여줍니다.",
    preparation: ["말랑말랑한 공"],
    cost: 2000,
    steps: [
      "휘의 앞에서 공을 천천히 굴려줍니다.",
      "휘가 공을 잡으려 움직일 때 충분히 칭찬해 주세요.",
      "공을 잡으면 함께 기뻐하며 다시 던져줍니다."
    ],
    tips: "낮잠 자고 일어나 에너지가 넘칠 때 추천해요!",
    isTummyTime: false
  },
  {
    id: 'p8',
    name: "보들보들 촉감 퍼레이드",
    minMonths: 6,
    maxMonths: 24,
    intensity: "medium",
    category: "sensory",
    description: "다양한 질감의 물건들을 만져보며 감각을 깨우는 놀이입니다.",
    why: "촉각 발달과 어휘력(거칠다, 부드럽다 등) 기초를 다집니다.",
    preparation: ["수건", "비단 천", "수세미(부드러운 것)", "솜뭉치"],
    cost: 0,
    steps: [
      "준비한 물건들을 휘의 앞에 늘어놓습니다.",
      "보호자가 먼저 물건을 만지며 느낌을 말해줍니다.",
      "휘가 직접 만져보게 하고 반응을 관찰합니다."
    ],
    tips: "휘가 좋아하는 질감이 무엇인지 찾아보세요!"
  },
  {
    id: 'p9',
    name: "주방 기구 드럼 세션",
    minMonths: 10,
    maxMonths: 24,
    intensity: "high",
    category: "sensory",
    description: "냄비와 뒤집개 등으로 소리를 내며 스트레스를 풀고 리듬을 익히는 놀이입니다.",
    why: "대근육 발달과 리듬감, 소리의 고저를 익힙니다.",
    preparation: ["스테인리스 냄비", "플라스틱 그릇", "나무 주걱"],
    cost: 0,
    steps: [
      "안전한 주방 기구들을 휘 앞에 둡니다.",
      "주걱으로 냄비를 두드려 소리를 들려줍니다.",
      "휘가 직접 두드리며 신나게 소리 내도록 둡니다."
    ],
    tips: "소리가 꽤 클 수 있으니 낮 시간에 신나게 즐겨주세요!",
    isTummyTime: false
  },
  {
    id: 'p10',
    name: "블록 쌓고 무너뜨리기",
    minMonths: 12,
    maxMonths: 24,
    intensity: "medium",
    category: "cognitive",
    description: "블록을 하나씩 쌓아 올리고 시원하게 무너뜨리는 놀이입니다.",
    why: "소근육 조절 능력과 인과관계에 대한 이해를 돕습니다.",
    preparation: ["헝겊 블록 또는 나무 블록"],
    cost: 0,
    steps: [
      "휘와 함께 블록을 하나씩 쌓아 올립니다.",
      "높이 쌓인 블록을 휘가 밀어서 무너뜨리게 유도합니다.",
      "다시 쌓으면서 '영차영차' 추임새를 넣어주세요."
    ],
    tips: "무너질 때 큰 소리로 반응해주면 휘가 더 좋아해요!"
  }
];

// --- App State ---
let state = {
  months: 0,
  days: 0,
  lastFeeding: '',
  conditions: [],
  recommendations: [],
  lifestyleStatus: 'normal'
};

// --- DOM Elements ---
const monthsInput = document.getElementById('months');
const daysInput = document.getElementById('days');
const lastFeedingInput = document.getElementById('last-feeding');
const conditionChips = document.querySelectorAll('.chip');
const recommendBtn = document.getElementById('recommend-btn');
const formContainer = document.getElementById('form-container');
const resultContainer = document.getElementById('result-container');

// --- Event Listeners ---
conditionChips.forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    const value = chip.dataset.value;
    if (state.conditions.includes(value)) {
      state.conditions = state.conditions.filter(c => c !== value);
    } else {
      state.conditions.push(value);
    }
  });
});

recommendBtn.addEventListener('click', () => {
  state.months = parseInt(monthsInput.value) || 0;
  state.days = parseInt(daysInput.value) || 0;
  state.lastFeeding = lastFeedingInput.value;

  if (state.months === 0 && state.days === 0) {
    alert('휘의 월령을 입력해 주세요!');
    return;
  }

  generateRecommendations();
  renderResults();
});

// --- Logic ---
function generateRecommendations() {
  const currentHour = new Date().getHours();
  state.lifestyleStatus = 'normal';

  // PRD matching rules:
  // 1. Post-feeding (<1hr): No tummy time, low/med intensity
  // 2. Pre-sleep (20:00-07:00): Low intensity
  // 3. Post-nap (normal/high energy): High intensity

  if (state.lastFeeding) {
    const [h, m] = state.lastFeeding.split(':').map(Number);
    const lastFeedingTime = new Date();
    lastFeedingTime.setHours(h, m, 0);
    const now = new Date();
    const diffMin = (Math.abs(now - lastFeedingTime)) / (1000 * 60);
    
    if (diffMin < 60) {
      state.lifestyleStatus = 'postFeeding';
    }
  }

  if (currentHour >= 20 || currentHour < 7) {
    state.lifestyleStatus = 'preSleep';
  } else if (state.lifestyleStatus === 'normal' && currentHour >= 10 && currentHour <= 17) {
    state.lifestyleStatus = 'active'; // Post-nap / Daytime
  }

  // Filter play database
  let filtered = playDatabase.filter(p => {
    const ageMatch = state.months >= p.minMonths && state.months <= p.maxMonths;
    if (!ageMatch) return false;

    if (state.lifestyleStatus === 'postFeeding') {
      return !p.isTummyTime && p.intensity !== 'high';
    }
    if (state.lifestyleStatus === 'preSleep') {
      return p.intensity === 'low';
    }
    if (state.lifestyleStatus === 'active') {
      return p.intensity === 'high' || p.intensity === 'medium';
    }
    return true;
  });

  // Shuffle and pick up to 3
  state.recommendations = filtered.sort(() => 0.5 - Math.random()).slice(0, 3);
}

// --- Rendering ---
function renderResults() {
  formContainer.style.display = 'none';
  resultContainer.style.display = 'block';
  
  const statusLabels = {
    'postFeeding': '🍼 수유 직후라 정적인 놀이가 좋아요!',
    'preSleep': '🌙 이제 꿈나라로 갈 시간, 차분하게 놀아요.',
    'active': '☀️ 에너지가 팡팡! 신나게 움직여 볼까요?',
    'normal': '✨ 휘를 위한 추천 놀이 리스트예요.'
  };

  const timeLabels = ['☀️ 오전', '🍼 낮', '🌙 저녁'];

  let html = `
    <div style="text-align: center; margin-bottom: var(--spacing-xl);">
      <h2 class="accent-font" style="font-size: 2.2rem; color: var(--text-main);">오늘 휘와 <span style="color: #FF8A80;">이거 어때요?</span></h2>
      <p style="color: var(--text-soft); font-weight: 700; margin-top: 8px;">${statusLabels[state.lifestyleStatus]}</p>
    </div>
    
    <div class="timeline-container" style="position: relative; padding-left: 20px;">
      <div style="position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--secondary-mint); border-radius: 2px;"></div>
  `;

  state.recommendations.forEach((play, index) => {
    html += `
      <div class="timeline-item" style="position: relative; margin-bottom: var(--spacing-xl);">
        <div style="position: absolute; left: -26px; top: 10px; width: 16px; height: 16px; background: var(--primary-pink); border: 3px solid var(--white); border-radius: 50%; box-shadow: var(--shadow);"></div>
        <p style="font-family: 'Gaegu', cursive; font-size: 1.2rem; font-weight: 700; color: #FF8A80; margin-bottom: 8px;">${timeLabels[index] || '🕒 추가 활동'}</p>
        
        <div class="play-card card fade-in" style="animation-delay: ${index * 0.2}s; margin-bottom: 0;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--spacing-m);">
            <span class="chip selected" style="font-size: 11px; padding: 4px 10px;">${play.category.toUpperCase()}</span>
            <span style="font-size: 12px; color: var(--text-soft);">비용: ${play.cost === 0 ? '무료' : play.cost.toLocaleString() + '원'}</span>
          </div>
          <h3 style="font-size: 1.4rem; margin-bottom: var(--spacing-s); color: var(--text-main);">${play.name}</h3>
          <p style="color: var(--text-soft); font-size: 0.9rem; margin-bottom: var(--spacing-m);">${play.description}</p>
          
          <div style="background: var(--bg-cream); padding: var(--spacing-m); border-radius: 12px; margin-bottom: var(--spacing-m); border: 1px dashed var(--primary-pink);">
            <p style="font-weight: 800; margin-bottom: 4px; font-size: 0.85rem; color: #D81B60;">💡 휘를 위한 추가 꿀팁!</p>
            <p style="font-size: 0.8rem; color: var(--text-main);">${play.tips}</p>
          </div>

          <details>
            <summary style="cursor: pointer; font-weight: 700; color: var(--text-main); font-size: 0.9rem;">어떻게 놀아줄까요? (상세보기)</summary>
            <div style="margin-top: 12px;">
              <p style="font-size: 0.85rem; font-weight: 700; color: var(--text-soft); margin-bottom: 4px;">[준비물] ${play.preparation.join(', ')}</p>
              <ol style="padding-left: 20px; font-size: 0.85rem; color: var(--text-main);">
                ${play.steps.map(step => `<li>${step}</li>`).join('')}
              </ol>
            </div>
          </details>

          <div style="margin-top: var(--spacing-m); text-align: right;">
            <button class="btn-regenerate" data-index="${index}" style="background: var(--bg-cream); color: var(--text-soft); border: 1px solid var(--secondary-mint); font-size: 0.75rem; padding: 6px 12px; min-height: auto; font-weight: 700;">🔄 다른 놀이 추천</button>
          </div>
        </div>
      </div>
    `;
  });

  html += `
    </div>
    <button class="btn-primary" id="back-btn" style="background: var(--secondary-mint); color: var(--text-main); margin-top: var(--spacing-l);">다시 상태 입력하기</button>
  `;

  resultContainer.innerHTML = html;

  // Add event listeners for new elements
  document.getElementById('back-btn').addEventListener('click', () => {
    resultContainer.style.display = 'none';
    formContainer.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.querySelectorAll('.btn-regenerate').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const idx = e.target.dataset.index;
      regenerateOne(idx);
    });
  });
}


function regenerateOne(index) {
  // Simple logic to find another one not in the current recommendations
  const currentIds = state.recommendations.map(r => r.id);
  const potential = playDatabase.filter(p => {
    const ageMatch = state.months >= p.minMonths && state.months <= p.maxMonths;
    return ageMatch && !currentIds.includes(p.id);
  });

  if (potential.length > 0) {
    const newPlay = potential[Math.floor(Math.random() * potential.length)];
    state.recommendations[index] = newPlay;
    renderResults();
  } else {
    alert('더 추천할 놀이가 없어요! 곧 업데이트할게요.');
  }
}

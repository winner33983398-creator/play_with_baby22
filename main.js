import { AgeCalculator } from './AgeCalculator.js';
import { CurationEngine } from './CurationEngine.js';

/**
 * Custom Web Component for Play Cards
 */
class HwiPlayCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  set data(play) {
    this._play = play;
    this.render();
  }

  render() {
    const play = this._play;
    const categoryLabels = {
      'gross_motor': '🏃‍♂️ 대근육 활동',
      'static_cognitive': '🧩 정적/인지 놀이',
      'fine_motor_sensory': '✋ 소근육/촉감',
      'attachment_stability': '❤️ 애착/안정'
    };

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; margin-bottom: 24px; }
        .card {
          background: #ffffff;
          border-radius: 24px;
          padding: 24px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.04);
          border: 1px solid rgba(0,0,0,0.05);
          font-family: 'Nanum Gothic', sans-serif;
          transition: all 0.3s ease;
          position: relative;
        }
        .card:hover { transform: translateY(-4px); box-shadow: 0 15px 35px rgba(0,0,0,0.08); }
        
        .header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; }
        .category { 
          background: oklch(0.95 0.05 150); 
          color: #2D3436; 
          padding: 6px 14px; 
          border-radius: 50px; 
          font-size: 0.8rem; 
          font-weight: 800;
        }
        .cost { font-size: 0.85rem; color: #D81B60; font-weight: 800; }
        
        h3 { font-family: 'Gaegu', cursive; font-size: 1.8rem; color: #2D3436; margin: 0 0 12px 0; line-height: 1.2; }
        .benefits { font-size: 0.95rem; color: #636E72; margin-bottom: 20px; line-height: 1.6; font-weight: 700; }
        
        .tip-box { 
          background: oklch(0.98 0.03 85); 
          padding: 16px; 
          border-radius: 16px; 
          border: 2px dashed oklch(0.9 0.05 85);
          margin-bottom: 20px;
        }
        .section-title { font-weight: 800; font-size: 0.9rem; color: #D81B60; margin-bottom: 6px; }
        .tip-text { font-size: 0.85rem; color: #2D3436; line-height: 1.5; }
        
        details { background: #F8F9FA; border-radius: 16px; padding: 12px; margin-bottom: 16px; transition: all 0.3s ease; }
        details[open] { background: #FFFFFF; border: 1px solid #EEEEEE; }
        summary { font-weight: 800; font-size: 0.95rem; color: #2D3436; cursor: pointer; outline: none; display: flex; align-items: center; }
        summary::before { content: '📖'; margin-right: 8px; }
        
        .details-content { margin-top: 16px; font-size: 0.9rem; color: #2D3436; border-top: 1px solid #EEE; padding-top: 16px; }
        .materials { font-weight: 800; color: #636E72; margin-bottom: 12px; display: block; background: #FFF; padding: 8px; border-radius: 8px; }
        ol { padding-left: 24px; margin: 0; }
        li { margin-bottom: 10px; line-height: 1.5; }

        .regen-btn {
          width: 100%;
          background: #F1F2F6;
          border: none;
          color: #636E72;
          padding: 12px;
          border-radius: 12px;
          font-size: 0.85rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: 'Gaegu', cursive;
          font-size: 1.1rem;
        }
        .regen-btn:hover { background: oklch(0.92 0.08 150); color: #2D3436; }
      </style>
      <div class="card">
        <div class="header">
          <span class="category">${categoryLabels[play.category] || play.category}</span>
          <span class="cost">💰 ${play.cost}</span>
        </div>
        <h3>${play.title}</h3>
        <p class="benefits">${play.benefits}</p>
        
        <div class="tip-box">
          <div class="section-title">✨ 휘를 위한 추가 꿀팁!</div>
          <div class="tip-text">${play.tips}</div>
        </div>

        <details>
          <summary>놀이 가이드 보기</summary>
          <div class="details-content">
            <span class="materials">🛠️ 준비물: ${play.materials.join(', ')}</span>
            <ol>
              ${play.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
          </div>
        </details>

        <button class="regen-btn">🔄 다른 놀이 추천받기</button>
      </div>
    `;

    this.shadowRoot.querySelector('.regen-btn').addEventListener('click', () => {
        this.dispatchEvent(new CustomEvent('regenerate', { detail: { id: play.id, category: play.category } }));
    });
  }
}
customElements.define('hwi-play-card', HwiPlayCard);

/**
 * App State
 */
let state = {
  birthdate: '',
  feedCount: 0,
  lastFeed: '',
  conditions: [],
  weeks: 0,
  curation: []
};

// --- DOM ---
const inputView = document.getElementById('input-view');
const resultView = document.getElementById('result-view');
const generateBtn = document.getElementById('generate-btn');
const resetBtn = document.getElementById('reset-btn');
const timelineContainer = document.getElementById('timeline-container');
const conditionChips = document.querySelectorAll('.chip');

// --- Events ---
conditionChips.forEach(chip => {
  chip.addEventListener('click', () => {
    chip.classList.toggle('selected');
    const val = chip.dataset.value;
    if (state.conditions.includes(val)) {
      state.conditions = state.conditions.filter(c => c !== val);
    } else {
      state.conditions.push(val);
    }
  });
});

generateBtn.addEventListener('click', () => {
  state.birthdate = document.getElementById('birthdate').value;
  state.feedCount = document.getElementById('feed-count').value;
  state.lastFeed = document.getElementById('last-feed').value;

  if (!state.birthdate) {
    alert('휘의 생년월일을 선택해 주세요!');
    return;
  }

  state.weeks = AgeCalculator.calculateWeeks(state.birthdate);
  const lifestyle = AgeCalculator.getLifestyleStatus(state.lastFeed, new Date().getHours());
  
  const engine = new CurationEngine(state.weeks, lifestyle, state.conditions);
  state.curation = engine.getCuration();

  renderResults(lifestyle);
});

resetBtn.addEventListener('click', () => {
    resultView.style.display = 'none';
    inputView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// --- Render ---
function renderResults(lifestyle) {
  inputView.style.display = 'none';
  resultView.style.display = 'block';
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const statusMap = {
    'postFeeding': '🍼 우리 휘, 방금 맘마 먹었나요? 소화를 돕는 차분한 놀이 위주로 구성했어요.',
    'preSleep': '🌙 코~ 잘 시간이에요. 교감신경을 자극하지 않는 다정한 활동을 추천해요.',
    'active': '☀️ 에너지가 넘치는 시간! 휘의 발달을 쑥쑥 돕는 활기찬 놀이를 즐겨보세요.',
    'normal': '✨ 오늘 우리 휘의 컨디션에 딱 맞는 마법 같은 놀이 스케줄이에요.'
  };

  const timingMap = {
    'morning': '☀️ 오전의 시작 (기상 후)',
    'day': '🍼 즐거운 정오 (수유 후)',
    'afternoon': '🧸 활기찬 오후 (낮잠 후)',
    'evening': '🌙 포근한 저녁 (취침 전)'
  };

  document.getElementById('result-subtitle').innerText = `생후 ${state.weeks}주차 휘를 위한 맞춤 가이드\n${statusMap[lifestyle]}`;

  timelineContainer.innerHTML = '';
  state.curation.forEach((slot, index) => {
    const item = document.createElement('div');
    item.className = 'timeline-item fade-in';
    item.style.animationDelay = `${index * 0.1}s`;
    item.innerHTML = `
      <div class="timeline-marker"></div>
      <p class="gaegu" style="font-size: 1.5rem; font-weight: 800; color: var(--text-main); margin-bottom: 12px; display: flex; align-items: center;">
        ${timingMap[slot.timing]}
      </p>
    `;
    
    const card = document.createElement('hwi-play-card');
    card.data = slot.play;
    card.addEventListener('regenerate', (e) => {
        const engine = new CurationEngine(state.weeks, lifestyle, state.conditions);
        const nextPlay = engine.regenerateSlot(e.detail.category, e.detail.id);
        if (nextPlay) {
            card.data = nextPlay;
            slot.play = nextPlay;
        } else {
            alert('이 카테고리에서 추천할 수 있는 다른 놀이를 더 찾고 있어요! 조금만 기다려주세요.');
        }
    });

    item.appendChild(card);
    timelineContainer.appendChild(item);
  });
}

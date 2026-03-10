// --- 1. Hero Section: Pattern Break (동적 텍스트 애니메이션) ---
const dynamicTexts = [
  "매출을 올리는 마법",
  "타겟을 사로잡는 무기",
  "가치를 증명하는 자산"
];
let textIndex = 0;
const textElement = document.getElementById("dynamic-text");

function changeText() {
  textIndex = (textIndex + 1) % dynamicTexts.length;
  // 간단한 페이드 아웃/인 효과
  textElement.style.opacity = 0;
  setTimeout(() => {
    textElement.textContent = dynamicTexts[textIndex];
    textElement.style.opacity = 1;
  }, 300);
}
setInterval(changeText, 3000);


// --- 2. Portfolio Data (Interpret: Clear Benefit 우선, Spec은 후순위) ---
const portfolioData = [
  {
    id: 1,
    category: 'fnb',
    client: '뚜레쥬르',
    title: 'MZ세대의 입맛을 사로잡은<br>신제품 론칭 캠페인',
    benefit: '매출 150% 급증 📈',
    spec: 'Creative Directing · 4K',
    imgUrl: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    category: 'tech',
    client: '네이버',
    title: '어려운 IT 기술을 직관적으로<br>풀어낸 브랜드 필름',
    benefit: '유튜브 조회수 200만 뷰 🔥',
    spec: 'Full 3D Animation',
    imgUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    category: 'edu',
    client: '고려대학교',
    title: '기존의 딱딱함을 벗어던진<br>트렌디한 홍보 영상',
    benefit: '신입생 지원율 30% 상승 🎯',
    spec: 'Brand Film · Drone',
    imgUrl: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    category: 'fnb',
    client: '킷캣 (KitKat)',
    title: '휴식이 필요한 순간,<br>직장인 100% 공감 CF',
    benefit: 'SNS 공유 5만 회 돌파 ✨',
    spec: 'Commercial · TVC',
    imgUrl: 'https://images.unsplash.com/photo-1582293041079-bfeb1261a8e1?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    category: 'tech',
    client: '유팡 (Upang)',
    title: '부모의 마음을 울리는<br>프리미엄 감성 스토리텔링',
    benefit: '온라인몰 완판 기록 🛒',
    spec: 'Product Film · 4K',
    imgUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 6,
    category: 'edu',
    client: '전문대학협의회',
    title: 'Z세대의 언어로 말하는<br>공공기관 캠페인',
    benefit: '인지도 조사 1위 달성 🏆',
    spec: 'Campaign · Viral',
    imgUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 7, // 7번째는 힉의 법칙 적용 시 숨겨짐 테스트용
    category: 'tech',
    client: '스타트업 A',
    title: '앱 론칭 티저 영상',
    benefit: '사전예약 10만 돌파',
    spec: 'App Teaser',
    imgUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
  }
];

// --- 3. Render Portfolio (Hick's Law: 최대 6개 노출) ---
const MAX_ITEMS = 6;
const portfolioContainer = document.getElementById('portfolio-container');
const filterChips = document.querySelectorAll('.chip');

function renderPortfolio(filterCategory) {
  portfolioContainer.innerHTML = '';
  
  // 카테고리 필터링
  let filteredData = portfolioData;
  if (filterCategory !== 'all') {
    filteredData = portfolioData.filter(item => item.category === filterCategory);
  }

  // Hick's Law 적용: 최대 6개까지만 슬라이싱하여 인지 부하 감소
  filteredData = filteredData.slice(0, MAX_ITEMS);

  filteredData.forEach((work, index) => {
    const card = document.createElement('div');
    card.className = `work-card animate-up`;
    card.style.animationDelay = `${index * 0.1}s`;

    card.innerHTML = `
      <div class="card-img-wrapper">
        <div class="card-benefit-badge">${work.benefit}</div>
        <img src="${work.imgUrl}" alt="${work.client} 썸네일" class="card-img" crossorigin="anonymous">
        <div class="play-btn"></div>
      </div>
      <div class="card-content">
        <div class="client-name">${work.client}</div>
        <h3 class="project-title">${work.title}</h3>
        <div class="project-specs">
          <span>${work.spec}</span>
        </div>
      </div>
    `;
    portfolioContainer.appendChild(card);
  });
}

// Initial Render
renderPortfolio('all');

// --- 4. Personalize Filter Logic ---
filterChips.forEach(chip => {
  chip.addEventListener('click', (e) => {
    // 활성 탭 UI 변경
    filterChips.forEach(c => c.classList.remove('active'));
    e.target.classList.add('active');

    // 렌더링 업데이트
    const category = e.target.getAttribute('data-filter');
    renderPortfolio(category);
  });
});

// 페이드인 애니메이션 기본 셋팅
document.querySelectorAll('.animate-up').forEach(el => {
  el.style.opacity = 1; // JS fallback
});

// --- 5. BMAP: Social Proof Nudge (실시간 카운터) ---
const userCountElement = document.getElementById('dynamic-user-count');
if (userCountElement) {
  // 3~7 사이의 숫자로 랜덤하게 변동되는 애니메이션 효과
  setInterval(() => {
    const currentCount = parseInt(userCountElement.textContent);
    const change = Math.random() > 0.5 ? 1 : -1;
    let newCount = currentCount + change;
    if (newCount < 2) newCount = 2;
    if (newCount > 9) newCount = 9;
    
    // 부드러운 숫자 변경 이펙트
    userCountElement.style.transition = 'opacity 0.3s ease';
    userCountElement.style.opacity = 0;
    setTimeout(() => {
      userCountElement.textContent = newCount;
      userCountElement.style.opacity = 1;
    }, 300);
  }, 4000); // 4초마다 변동
}

// --- 6. BMAP: Split Steps (Multi-step Form) ---
const steps = document.querySelectorAll('.form-step');
const indicators = document.querySelectorAll('.step-indicator .step');
const nextBtns = document.querySelectorAll('.next-btn');
const prevBtns = document.querySelectorAll('.prev-btn');
let currentStep = 0;

function showStep(index) {
  steps.forEach((step, i) => {
    step.classList.toggle('active', i === index);
    if (indicators[i]) {
      indicators[i].classList.toggle('active', i <= index);
    }
  });
}

nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  });
});

// --- 7. BMAP: Peak-End (Reassurance Messaage & Floating CTA) ---
const inquiryForm = document.getElementById('inquiry-form');
const successScreen = document.getElementById('success-screen');
const stepIndicatorWrap = document.querySelector('.step-indicator');
const resetBtn = document.getElementById('reset-form-btn');

if (inquiryForm) {
  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // 폼 페이드 아웃 후 성공 메시지 페이드 인
    inquiryForm.style.display = 'none';
    if(stepIndicatorWrap) stepIndicatorWrap.style.display = 'none'; // 단계 표시기 숨김
    successScreen.classList.remove('hidden');
    // 실제 환경에서는 여기서 API 호출 진행
  });
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    inquiryForm.reset();
    currentStep = 0;
    showStep(currentStep);
    successScreen.classList.add('hidden');
    inquiryForm.style.display = 'block';
    if(stepIndicatorWrap) stepIndicatorWrap.style.display = 'flex';
  });
}

// 스크롤 일정 지점(포트폴리오 영역 등)을 지나갈 때 Floating CTA 노출
const floatingCta = document.getElementById('floating-cta');
const portfolioSection = document.getElementById('works');

window.addEventListener('scroll', () => {
  if (!floatingCta || !portfolioSection) return;
  // 포트폴리오 섹션 상단 지점쯤 스크롤 시 CTA 등장
  const sectionTop = portfolioSection.offsetTop;
  const triggerPoint = sectionTop; 

  if (window.scrollY > triggerPoint) {
    floatingCta.classList.remove('hidden');
  } else {
    floatingCta.classList.add('hidden');
  }
});

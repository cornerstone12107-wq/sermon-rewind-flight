// ===== Background Audio (BGM) =====
let bgmAudio = null;
let isBgmPlaying = false;
let isUserInteracted = false;

function initAudio() {
    if (bgmAudio) return;
    bgmAudio = new Audio('background-music.mp3');
    bgmAudio.loop = true;
    bgmAudio.volume = 0.5;

    bgmAudio.addEventListener('play', () => {
        isBgmPlaying = true;
        updateBgmBtnState();
    });

    bgmAudio.addEventListener('pause', () => {
        isBgmPlaying = false;
        updateBgmBtnState();
    });
}

function startBGM() {
    initAudio();
    if (!bgmAudio) return;
    bgmAudio.play().then(() => {
        isBgmPlaying = true;
        updateBgmBtnState();
    }).catch(err => {
        console.log('Autoplay prevented by browser:', err);
    });
}

function toggleBGM(e) {
    if (e) e.stopPropagation();
    initAudio();
    if (!bgmAudio) return;

    if (isBgmPlaying) {
        bgmAudio.pause();
    } else {
        bgmAudio.play().then(() => {
            isBgmPlaying = true;
            updateBgmBtnState();
        }).catch(err => console.log(err));
    }
}

function updateBgmBtnState() {
    const btn = document.getElementById('bgmToggle');
    if (!btn) return;
    const textSpan = btn.querySelector('.bgm-text');
    const iconSpan = btn.querySelector('.bgm-icon');

    if (isBgmPlaying) {
        btn.classList.add('playing');
        btn.classList.remove('muted');
        if (textSpan) textSpan.textContent = '음악 ON';
        if (iconSpan) iconSpan.textContent = '🎵';
    } else {
        btn.classList.remove('playing');
        btn.classList.add('muted');
        if (textSpan) textSpan.textContent = '음악 OFF';
        if (iconSpan) iconSpan.textContent = '🔇';
    }
}

// Auto play audio on first user touch / click anywhere
function handleFirstInteraction() {
    if (isUserInteracted) return;
    isUserInteracted = true;
    startBGM();
    document.removeEventListener('click', handleFirstInteraction);
    document.removeEventListener('touchstart', handleFirstInteraction);
}

document.addEventListener('click', handleFirstInteraction, { once: true });
document.addEventListener('touchstart', handleFirstInteraction, { once: true });


// ===== Stars =====
(function createStars() {
    const container = document.getElementById('starsContainer');
    if (!container) return;
    for (let i = 0; i < 65; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 2.5 + 0.5;
        star.style.cssText = `width:${size}px;height:${size}px;top:${Math.random()*100}%;left:${Math.random()*100}%;--dur:${(Math.random()*3+2).toFixed(1)}s;--delay:${(Math.random()*4).toFixed(1)}s;`;
        container.appendChild(star);
    }
})();

// ===== Title character animation =====
(function animateTitle() {
    const container = document.getElementById('mainTitle');
    if (!container) return;

    const line1 = '우리 만남은';
    const line2 = '우연이 아니야';
    const goldChars = new Set([0, 1, 2]); // "우연이" (line2)

    let delay = 1.0;

    function addLine(text, goldSet) {
        [...text].forEach((char, i) => {
            if (char === ' ') {
                const sp = document.createElement('span');
                sp.style.display = 'inline-block';
                sp.style.width = '0.3em';
                container.appendChild(sp);
                delay += 0.04;
                return;
            }
            const span = document.createElement('span');
            span.className = 'char' + (goldSet && goldSet.has(i) ? ' gold-char' : '');
            span.textContent = char;
            span.style.animationDelay = delay.toFixed(2) + 's';
            delay += 0.07;
            container.appendChild(span);
        });
    }

    addLine(line1, null);
    container.appendChild(document.createElement('br'));
    addLine(line2, goldChars);
})();

// ===== Slides navigation =====
const slideIds = ['slide-1', 'slide-2', 'slide-3', 'slide-4', 'slide-5', 'slide-final'];
let currentSlide = -1;

function enterSlides() {
    startBGM(); // Start music on entering slides

    const opening = document.getElementById('opening');
    const wrapper = document.getElementById('slides-wrapper');
    const navBar = document.getElementById('navBar');

    opening.style.transition = 'opacity 0.5s ease';
    opening.style.opacity = '0';

    setTimeout(() => {
        opening.style.display = 'none';
        wrapper.style.display = 'block';
        navBar.classList.add('visible');
        currentSlide = 0;
        showSlide(0);
    }, 500);
}

function showSlide(index) {
    slideIds.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('active', i === index);
    });
    updateNav();
    updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigate(dir) {
    const next = currentSlide + dir;
    if (next < 0 || next >= slideIds.length) return;
    currentSlide = next;
    showSlide(currentSlide);
}

function updateNav() {
    const prev = document.getElementById('prevBtn');
    const next = document.getElementById('nextBtn');
    const counter = document.getElementById('navCounter');

    if (prev) prev.disabled = (currentSlide === 0);
    if (counter) counter.textContent = `${currentSlide + 1} / ${slideIds.length}`;

    if (next) {
        if (currentSlide === slideIds.length - 1) {
            next.textContent = '처음으로 ↺';
            next.onclick = () => { currentSlide = 0; showSlide(0); };
        } else {
            next.textContent = '다음 →';
            next.onclick = () => navigate(1);
        }
    }
}

function updateProgress() {
    const bar = document.getElementById('progressBar');
    if (bar) bar.style.width = (((currentSlide + 1) / slideIds.length) * 100) + '%';
}

// ===== Reflection =====
function selectReflection(btn, groupId) {
    const group = document.getElementById(groupId);
    if (group) {
        group.querySelectorAll('.refl-option').forEach(b => b.classList.remove('selected'));
    }
    btn.classList.add('selected');
    const resp = document.getElementById(groupId + '-response');
    if (resp) resp.classList.add('visible');
}

// ===== Pledge =====
function togglePledge(line) {
    line.classList.toggle('checked');
    const total = document.querySelectorAll('#pledgeLines .pledge-line').length;
    const checked = document.querySelectorAll('#pledgeLines .pledge-line.checked').length;
    const counter = document.getElementById('pledgeCounter');
    if (counter) {
        counter.textContent = checked + ' / ' + total + ' 선택됨';
        counter.classList.toggle('complete', checked === total);
    }
}

// ===== Prayer name =====
function updatePrayerName(name) {
    const display = name.trim() || '[이름]';
    const d1 = document.getElementById('prayerNameDisplay');
    const d2 = document.getElementById('prayerNameDisplay2');
    if (d1) d1.textContent = display;
    if (d2) d2.textContent = display;
}

// ===== Share / Copy =====
function handleShare() {
    const shareTitle = '🔥 "절대 안 섞인다"던 두 사람의 50km 반전 스토리! 🍿';
    const shareText = `🚨 "너랑 나는 급이 달라" 청담동 복도에서 생긴 일...
🔥 50km 너머 절대 못 섞인다던 두 사람의 반전 스토리 😱

👀 내 마음속 그어진 선을 깨부수는 3분 에필로그!
👇 카톡 링크에서 바로 확인해 보세요!`;

    const data = {
        title: shareTitle,
        text: shareText,
        url: window.location.href
    };

    if (navigator.share) {
        navigator.share(data).catch(() => {});
    } else {
        navigator.clipboard.writeText(shareText + '\n' + window.location.href)
            .then(() => showToast('후킹 공유 문구와 링크가 복사되었습니다! 🔥'));
    }
}

function handleCopy() {
    const copyText = `🚨 "너랑 나는 급이 달라" 청담동 복도 실화 이야기...
🔥 50km 너머 절대 안 섞인다던 두 사람의 미친 반전 스토리를 아시나요? 😱

👀 내 마음속 그어진 선을 깨부수는 3분 에필로그 🍿
"우리 만남은 우연이 아니야"

👇 링크 클릭하고 3분 만에 확인하기
${window.location.href}`;

    navigator.clipboard.writeText(copyText)
        .then(() => showToast('카톡 공유 문구가 복사되었습니다! 🔥'))
        .catch(() => showToast('복사에 실패했습니다.'));
}

function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2500);
}

// ===== Keyboard navigation =====
document.addEventListener('keydown', e => {
    if (currentSlide < 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') navigate(1);
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') navigate(-1);
});

// ===== Touch swipe =====
let touchStartX = 0;
document.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
}, { passive: true });

document.addEventListener('touchend', e => {
    if (currentSlide < 0) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 60) navigate(dx < 0 ? 1 : -1);
}, { passive: true });

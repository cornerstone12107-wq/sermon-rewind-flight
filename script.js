// ==========================================
// INITIALIZE AOS (Animate On Scroll)
// ==========================================
document.addEventListener('DOMContentLoaded', function () {
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: false,
        mirror: true,
        offset: 50
    });
});

// ==========================================
// YOUTUBE FRAME API (Hidden Player)
// ==========================================
var player;
var isPlayerReady = false;

// 1. YouTube API 코드를 비동기로 로드
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// 2. API 코드가 다운로드된 후 <iframe> 생성
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: 'UpJH0vz3kAI', // 사용자가 제공한 영상 ID
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'loop': 1,
            'playlist': 'UpJH0vz3kAI'
        },
        events: {
            'onReady': onPlayerReady
        }
    });
}

// 3. 플레이어가 준비되었을 때 호출
function onPlayerReady(event) {
    isPlayerReady = true;
    console.log("YouTube Player Ready");
}

// ==========================================
// MUSIC TOGGLE FUNCTIONALITY
// ==========================================
const musicToggle = document.getElementById('music-toggle');
let isPlaying = false;

musicToggle.addEventListener('click', function () {
    if (!isPlayerReady) {
        alert("배경음악 로딩 중입니다. 잠시만 기다려주세요!");
        return;
    }

    isPlaying = !isPlaying;

    if (isPlaying) {
        musicToggle.classList.add('playing');
        player.playVideo();
    } else {
        musicToggle.classList.remove('playing');
        player.pauseVideo();
    }

    // Add haptic feedback (if supported)
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
});

// ==========================================
// SCROLL INDICATOR FADE OUT
// ==========================================
window.addEventListener('scroll', function () {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
    } else {
        scrollIndicator.style.opacity = '0.8';
    }
});

// ==========================================
// COMMITMENT SELECTION LOGIC
// ==========================================
function selectCommitment(text) {
    const optionsDiv = document.getElementById('commitment-options');
    const displayDiv = document.getElementById('commitment-display');
    const textElement = document.getElementById('commitment-text');

    // 1. Hide options
    optionsDiv.style.display = 'none';

    // 2. Set text and show display
    textElement.textContent = text;
    displayDiv.style.display = 'block';

    // Confetti effect (simulated via simple vibration for now)
    if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
    }
}

function resetCommitment() {
    const optionsDiv = document.getElementById('commitment-options');
    const displayDiv = document.getElementById('commitment-display');

    displayDiv.style.display = 'none';
    optionsDiv.style.display = 'flex';
}

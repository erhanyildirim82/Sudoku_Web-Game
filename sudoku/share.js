/* ============================================================================
   SOCIAL SHARING FUNCTIONS FOR SUDOKU
   ============================================================================ */

/**
 * Share score to Twitter
 */
function shareToTwitter() {
    const playerName = document.getElementById('playerNameInput').value || 'Player';
    const time = document.getElementById('finalTime').textContent;
    const difficulty = document.getElementById('finalDifficulty').textContent;
    const url = window.location.href;

    const text = `I solved a ${difficulty} Sudoku puzzle in ${time}! Can you beat my time?`;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;

    window.open(twitterUrl, '_blank', 'width=550,height=420');
}

/**
 * Share score to WhatsApp
 */
function shareToWhatsApp() {
    const playerName = document.getElementById('playerNameInput').value || 'Player';
    const time = document.getElementById('finalTime').textContent;
    const difficulty = document.getElementById('finalDifficulty').textContent;
    const url = window.location.href;

    const text = `Hey! I solved a ${difficulty} Sudoku puzzle in ${time}!\n\nCan you beat my time? Try it here: ${url}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;

    window.open(whatsappUrl, '_blank');
}

/**
 * Share score to LinkedIn
 */
function shareToLinkedIn() {
    const url = window.location.href;
    const time = document.getElementById('finalTime').textContent;
    const difficulty = document.getElementById('finalDifficulty').textContent;
    const playerName = document.getElementById('playerNameInput').value || 'Player';

    const summary = `I solved a ${difficulty} Sudoku puzzle in ${time}! Brain training at its finest.`;
    const linkedinUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(summary + '\n\n' + url)}`;

    window.open(linkedinUrl, '_blank', 'width=550,height=420');
}

/**
 * Share to Instagram (opens Instagram app with message)
 */
function shareToInstagram() {
    // Instagram doesn't support direct URL sharing, so we'll download the image
    // and prompt user to share it manually
    downloadScoreImage();

    setTimeout(() => {
        alert('Score card downloaded! Now share it to your Instagram story or feed!');
    }, 500);
}

/**
 * Download score card as image (9:16 vertical format)
 */
function downloadScoreImage() {
    const playerName = document.getElementById('playerNameInput').value || 'Player';
    const time = document.getElementById('finalTime').textContent;
    const difficulty = document.getElementById('finalDifficulty').textContent;

    // Create canvas for 9:16 vertical format (1080x1920 for Instagram story)
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext('2d');

    // Load Press Start 2P font from Google Fonts (already loaded in page)
    // If not available, fallback to monospace
    const pixelFont = '"Press Start 2P", "Courier New", monospace';

    // Load background pattern and game image
    const bgPattern = new Image();
    const gameImage = new Image();
    bgPattern.crossOrigin = 'anonymous';
    gameImage.crossOrigin = 'anonymous';
    bgPattern.src = 'images/background-pattern.jpg';
    gameImage.src = 'images/sudoku.png';

    let bgLoaded = false;
    let gameLoaded = false;

    function drawCanvas() {
        if (!bgLoaded || !gameLoaded) return;

        // Fill with dark blue background first
        ctx.fillStyle = '#1a1f3a';
        ctx.fillRect(0, 0, 1080, 1920);

        // Draw tiled background pattern (3x bigger)
        const patternSize = 600;
        ctx.globalAlpha = 0.75;
        for (let y = 0; y < 1920; y += patternSize) {
            for (let x = 0; x < 1080; x += patternSize) {
                ctx.drawImage(bgPattern, x, y, patternSize, patternSize);
            }
        }
        ctx.globalAlpha = 1.0;

        // Add subtle gradient overlay
        const gradient = ctx.createLinearGradient(0, 0, 0, 1920);
        gradient.addColorStop(0, 'rgba(20, 25, 45, 0.3)');
        gradient.addColorStop(1, 'rgba(15, 20, 40, 0.5)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1080, 1920);

        // Draw decorative border frame with green (Sudoku theme color)
        ctx.strokeStyle = '#39ff14';
        ctx.lineWidth = 8;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 20;
        // Outer frame with corners
        ctx.beginPath();
        ctx.moveTo(100, 80);
        ctx.lineTo(200, 80);
        ctx.moveTo(880, 80);
        ctx.lineTo(980, 80);
        ctx.moveTo(980, 80);
        ctx.lineTo(980, 180);
        ctx.moveTo(980, 1740);
        ctx.lineTo(980, 1840);
        ctx.moveTo(980, 1840);
        ctx.lineTo(880, 1840);
        ctx.moveTo(200, 1840);
        ctx.lineTo(100, 1840);
        ctx.moveTo(100, 1840);
        ctx.lineTo(100, 1740);
        ctx.moveTo(100, 180);
        ctx.lineTo(100, 80);
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Draw game image with neon border (original 240x320 aspect ratio scaled up)
        const imgWidth = 480;
        const imgHeight = 640;
        const imgX = (1080 - imgWidth) / 2;
        const imgY = 120;

        // Neon border around image
        ctx.strokeStyle = '#39ff14';
        ctx.lineWidth = 6;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 30;
        ctx.strokeRect(imgX - 20, imgY - 20, imgWidth + 40, imgHeight + 40);
        ctx.shadowBlur = 0;

        // Draw game image
        ctx.drawImage(gameImage, imgX, imgY, imgWidth, imgHeight);

        // Game title - with pixel font (green for Sudoku)
        ctx.fillStyle = '#39ff14';
        ctx.font = `bold 64px ${pixelFont}`;
        ctx.textAlign = 'center';
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 25;
        ctx.fillText('SUDOKU', 540, 860);
        ctx.shadowBlur = 0;

        // Player name - bright yellow with pixel font
        ctx.fillStyle = '#FFD700';
        ctx.font = `bold 60px ${pixelFont}`;
        ctx.shadowColor = '#FFD700';
        ctx.shadowBlur = 20;
        ctx.fillText(playerName.toUpperCase(), 540, 980);
        ctx.shadowBlur = 0;

        // Stats box - neon border frame
        const boxX = 140;
        const boxY = 1040;
        const boxWidth = 800;
        const boxHeight = 340;

        // Dark background for box
        ctx.fillStyle = 'rgba(10, 15, 30, 0.8)';
        ctx.fillRect(boxX, boxY, boxWidth, boxHeight);

        // Neon border around box
        ctx.strokeStyle = '#39ff14';
        ctx.lineWidth = 8;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 35;
        ctx.strokeRect(boxX, boxY, boxWidth, boxHeight);
        ctx.shadowBlur = 0;

        // Difficulty label
        ctx.fillStyle = '#ffff00';
        ctx.font = `bold 40px ${pixelFont}`;
        ctx.fillText(difficulty, 540, 1120);

        // Time label with pixel font
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold 45px ${pixelFont}`;
        ctx.fillText('TIME', 540, 1200);

        // Time value - HUGE and glowing green with pixel font
        ctx.fillStyle = '#39ff14';
        ctx.font = `bold 140px ${pixelFont}`;
        ctx.shadowColor = '#39ff14';
        ctx.shadowBlur = 50;
        ctx.fillText(time, 540, 1340);
        ctx.shadowBlur = 0;

        // Challenge text - bright magenta with pixel font
        ctx.fillStyle = '#ff00ff';
        ctx.font = `bold 42px ${pixelFont}`;
        ctx.shadowColor = '#ff00ff';
        ctx.shadowBlur = 30;
        ctx.fillText('CAN YOU SOLVE', 540, 1500);
        ctx.fillText('IT FASTER?', 540, 1580);
        ctx.shadowBlur = 0;

        // Branding - lighter with regular font
        ctx.fillStyle = '#999999';
        ctx.font = '32px Arial, sans-serif';
        ctx.fillText('Powered by Pixcodream', 540, 1750);

        // Download the image
        canvas.toBlob(function(blob) {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `sudoku-${difficulty.toLowerCase()}-${time.replace(':', 'm')}s-${Date.now()}.png`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }, 'image/png');
    }

    bgPattern.onload = function() {
        bgLoaded = true;
        drawCanvas();
    };

    gameImage.onload = function() {
        gameLoaded = true;
        drawCanvas();
    };

    bgPattern.onerror = function() {
        console.error('Background pattern failed to load, continuing without it');
        bgLoaded = true;
        drawCanvas();
    };

    gameImage.onerror = function() {
        alert('Error loading game image. Please try again.');
    };
}

// Make functions globally available
window.shareToTwitter = shareToTwitter;
window.shareToWhatsApp = shareToWhatsApp;
window.shareToLinkedIn = shareToLinkedIn;
window.shareToInstagram = shareToInstagram;
window.downloadScoreImage = downloadScoreImage;

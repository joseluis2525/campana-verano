document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('bg-video');
    const audio = document.getElementById('bg-music');
    const textContainer = document.getElementById('text-container');
    const toggleSoundBtn = document.getElementById('toggle-sound');
    const ctaContainer = document.getElementById('cta-container');
    const productImg = document.getElementById('product-img');

    // Script updated: Cancer Prevention & Impactful Stats
    // Times based on reading speed and impact
    const script = [
        { start: 0.5, end: 3.0, text: "Sabías que...", anim: 'anim-cinema' },
        { start: 3.5, end: 7.0, text: "El cáncer de piel es el más común", anim: 'anim-slide-up' },
        { start: 7.5, end: 11.0, text: "1 de cada 5 personas lo tendrá", anim: 'anim-impact' },
        { start: 11.5, end: 15.0, text: "El daño solar es IRREVERSIBLE", anim: 'anim-slide-up' },
        { start: 15.5, end: 19.5, text: "Pero el 90% es PREVENIBLE", anim: 'anim-cinema' },
        { start: 20.0, end: 23.0, text: "No arriesgues tu vida", anim: 'anim-slide-up' },
        { start: 23.5, end: 28.0, text: "USA BLOQUEADOR SPF 50+", anim: 'anim-impact' },
    ];

    let isMuted = true;
    let totalTime = 0;
    let lastVideoTime = 0;
    let hasEnded = false;

    // Audio Toggle Logic
    toggleSoundBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        video.muted = isMuted;
        if (!isMuted) {
            video.play();
            audio.volume = 0.5;
            audio.play().catch(e => console.log("Audio needed interaction", e));
            toggleSoundBtn.innerText = "🔊";
        } else {
            audio.pause();
            toggleSoundBtn.innerText = "🔇";
        }
    });

    document.body.addEventListener('click', () => {
        if (video.paused || isMuted) {
            video.play();
        }
    }, { once: true });

    // Sync Logic with Accumulator for Loops
    video.addEventListener('timeupdate', () => {
        const currentVideoTime = video.currentTime;

        // Calculate delta time since last update
        let dt = currentVideoTime - lastVideoTime;

        // Detect Loop (current time drop)
        if (dt < 0) {
            // We assume valid flow: lastTime -> duration -> 0 -> currentTime
            // dt is roughly (duration - lastTime) + currentTime
            // But safely, let's just ignore the reset jump and treat it as small increment or fetch duration
            // Approximate partial frame:
            dt = 0.05; // Fallback smoothness or:
            if (video.duration) {
                dt = (video.duration - lastVideoTime) + currentVideoTime;
            }
        }

        // Avoid huge jumps (in case of tab switching lag)
        if (dt > 1.0) dt = 0.05;

        // Only increment if playing
        if (!video.paused) {
            totalTime += Math.abs(dt);
        }

        lastVideoTime = currentVideoTime;

        // --- SCRIPT LOGIC based on totalTime ---

        // Check for End of Script
        if (totalTime > 28.0 && !hasEnded) {
            hasEnded = true;
            ctaContainer.classList.add('visible');
            productImg.classList.add('visible');
            textContainer.innerHTML = '';
            // Optional: Pause video or keep looping? User said "words continue" so maybe loop video is fine.
        }

        // Find active text
        const activeStep = script.find((s) => totalTime >= s.start && totalTime < s.end);

        if (activeStep) {
            const currentText = textContainer.getAttribute('data-current-text');
            if (currentText !== activeStep.text) {
                renderText(activeStep);
            }
        } else {
            // Optional: Clear text if strictly in gap
            // textContainer.innerHTML = '';
        }
    });

    function renderText(step) {
        textContainer.innerHTML = '';
        textContainer.setAttribute('data-current-text', step.text);

        const h2 = document.createElement('h2');
        h2.innerText = step.text;
        h2.className = `campaign-text ${step.anim}`;
        textContainer.appendChild(h2);
    }
});

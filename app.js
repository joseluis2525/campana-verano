document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('bg-video');
    const audio = document.getElementById('bg-music');
    const textContainer = document.getElementById('text-container');
    const toggleSoundBtn = document.getElementById('toggle-sound');
    const ctaContainer = document.getElementById('cta-container');

    // Script expanded for more impact as requested
    // Format: start (s), end (s), text, animation-class
    // Note: Times are now "Total Campaign Time", not video time
    const script = [
        { start: 0.5, end: 3.5, text: "Este Verano...", anim: 'anim-cinema' },
        { start: 4.0, end: 7.0, text: "Tu piel tiene memoria", anim: 'anim-slide-up' },
        { start: 7.5, end: 11.5, text: "El 90% del daño solar", anim: 'anim-slide-up' },
        { start: 12.0, end: 15.0, text: "ES ACUMULATIVO", anim: 'anim-impact' },
        { start: 15.5, end: 18.5, text: "No dejes que una quemadura", anim: 'anim-cinema' },
        { start: 19.0, end: 22.0, text: "Marque tu futuro", anim: 'anim-slide-up' },
        { start: 22.5, end: 26.0, text: "USA BLOQUEADOR SPF 50+", anim: 'anim-impact' },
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
        if (totalTime > 27.0 && !hasEnded) {
            hasEnded = true;
            ctaContainer.classList.add('visible');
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

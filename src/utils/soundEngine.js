// Sound Synthesizer Utility using Web Audio API

let audioCtx = null;
let musicInterval = null;
let musicGainNode = null;
let currentSeqStep = 0;
let isMusicPlaying = false;

function getAudioContext() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
    return audioCtx;
}

export function playSound(type) {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        if (type === 'click') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.05);
        } else if (type === 'save') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(523.25, now); // C5
            osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
            osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
            osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6
            gain.gain.setValueAtTime(0.02, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.4);
        } else if (type === 'delete') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(300, now);
            osc.frequency.linearRampToValueAtTime(80, now + 0.3);
            gain.gain.setValueAtTime(0.03, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.3);
        } else if (type === 'level-up') {
            const freqs = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Arpeggio
            freqs.forEach((f, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, now + idx * 0.06);
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.06 + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.18);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.06);
                osc.stop(now + idx * 0.06 + 0.18);
            });
        } else if (type === 'popup') {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.exponentialRampToValueAtTime(850, now + 0.1);
            gain.gain.setValueAtTime(0.03, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.1);
        } else if (type === 'hit') {
            // Battle hit: short noisy synth explosion
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.linearRampToValueAtTime(30, now + 0.15);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.15);
        } else if (type === 'shake') {
            // Pokéball shake synth
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(250, now);
            osc.frequency.linearRampToValueAtTime(350, now + 0.1);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(now + 0.1);
        } else if (type === 'capture') {
            // Capture jingle
            const melody = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
            melody.forEach((f, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(f, now + idx * 0.08);
                gain.gain.setValueAtTime(0, now);
                gain.gain.linearRampToValueAtTime(0.04, now + idx * 0.08 + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.25);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.08);
                osc.stop(now + idx * 0.08 + 0.25);
            });
        }
    } catch (e) {
        console.warn("Web Audio playSound failed:", e);
    }
}

// Procedurally Synthesize a Pokemon Cry based on ID
export function playPokemonCry(pokemonId) {
    try {
        const ctx = getAudioContext();
        const now = ctx.currentTime;

        // Generate seeds from ID
        const baseFreq = 80 + (pokemonId * 4) % 350;
        const duration = 0.25 + (pokemonId % 3) * 0.1;
        const isGrowl = pokemonId % 2 === 0;

        const mainOsc = ctx.createOscillator();
        const mainGain = ctx.createGain();

        // Standard retro envelope
        mainGain.gain.setValueAtTime(0.05, now);
        mainGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        if (isGrowl) {
            // Frequency Modulation Growl/Buzz
            mainOsc.type = 'sawtooth';
            mainOsc.frequency.setValueAtTime(baseFreq, now);
            mainOsc.frequency.exponentialRampToValueAtTime(baseFreq / 2.5, now + duration);

            // Vibrato / growl modulator
            const modOsc = ctx.createOscillator();
            const modGain = ctx.createGain();
            modOsc.type = 'sine';
            modOsc.frequency.setValueAtTime(45 + (pokemonId % 4) * 10, now); // growl rate
            modGain.gain.setValueAtTime(baseFreq * 0.3, now); // FM depth

            modOsc.connect(modGain);
            modGain.connect(mainOsc.frequency);
            
            modOsc.start(now);
            modOsc.stop(now + duration);
        } else {
            // Squeak / High-pitched bird cry
            mainOsc.type = 'triangle';
            mainOsc.frequency.setValueAtTime(baseFreq * 1.5, now);
            mainOsc.frequency.exponentialRampToValueAtTime(baseFreq * 3.5, now + duration * 0.4);
            mainOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.7, now + duration);

            // Ring Modulation ringy chirp
            const ringOsc = ctx.createOscillator();
            const ringGain = ctx.createGain();
            ringOsc.type = 'sine';
            ringOsc.frequency.setValueAtTime(60, now);
            ringGain.gain.setValueAtTime(0.03, now);
            
            ringOsc.connect(ringGain);
            ringGain.connect(mainGain.gain); // modulate volume directly
            
            ringOsc.start(now);
            ringOsc.stop(now + duration);
        }

        mainOsc.connect(mainGain);
        mainGain.connect(ctx.destination);
        mainOsc.start(now);
        mainOsc.stop(now + duration);
    } catch (e) {
        console.warn("Procedural Pokémon cry failed:", e);
    }
}

// HTML5 Audio element to play Littleroot.mp3 background music
let bgmAudio = null;

export function startBackgroundMusic() {
    if (isMusicPlaying) return;
    try {
        isMusicPlaying = true;
        const ctx = getAudioContext(); // Ensure audio context is running

        if (!bgmAudio) {
            bgmAudio = new Audio("/Littleroot.mp3");
            bgmAudio.loop = true;
            bgmAudio.volume = 0.15; // Set standard volume
        }
        bgmAudio.play().catch(e => {
            console.warn("BGM autoplay prevented:", e);
            isMusicPlaying = false;
        });
    } catch (e) {
        console.warn("Could not start background music:", e);
    }
}

export function stopBackgroundMusic() {
    isMusicPlaying = false;
    if (bgmAudio) {
        bgmAudio.pause();
    }
}


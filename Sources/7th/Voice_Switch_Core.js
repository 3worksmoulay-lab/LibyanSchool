// Global Voice Configuration for Kids Study Gems
const voiceConfig = {
    narrator: {
        name: 'Achird', // Male Voice
        lang: 'ar-SA',
        pitch: 1.0,
        rate: 0.9
    },
    character: {
        name: 'Algenib', // Female Voice
        lang: 'ar-SA',
        pitch: 1.2,
        rate: 1.0
    }
};

/**
 * Function to speak text based on character type
 * @param {string} text - The Arabic text (with Tashkeel)
 * @param {string} type - 'narrator' or 'character'
 */
function speakText(text, type = 'narrator') {
    if (!window.speechSynthesis) {
        console.error("Browser does not support Speech Synthesis");
        return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    const settings = voiceConfig[type];

    // Find the specific voice by name if available in the browser
    const voices = window.speechSynthesis.getVoices();
    const selectedVoice = voices.find(v => v.name.includes(settings.name));

    if (selectedVoice) {
        utterance.voice = selectedVoice;
    }

    utterance.lang = settings.lang;
    utterance.pitch = settings.pitch;
    utterance.rate = settings.rate;

    window.speechSynthesis.speak(utterance);
}

// Ensure voices are loaded (some browsers need this event)
window.speechSynthesis.onvoiceschanged = () => {
    console.log("Voices loaded and ready for Achird/Algenib logic.");
};
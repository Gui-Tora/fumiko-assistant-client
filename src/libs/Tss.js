import * as googleTTS from 'google-tts-api';

module.exports = (message, language) => {

    const url = googleTTS.getAudioUrl(message, {
        lang: 'es',
        slow: false,
        host: 'https://translate.google.com',
    });
    console.log(url);
}
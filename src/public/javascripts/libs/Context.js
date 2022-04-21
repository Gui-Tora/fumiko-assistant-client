function Context(message) {
    const keywords = ['clima', 'noticias', 'games','chiste'];
    const messageSlit = message.split(' ');

    for (const m in messageSlit) {
        const wordMessageSlit = messageSlit[m];
        for (const k in keywords) {
            if (keywords[k] == wordMessageSlit) {
                const messgeClientServer = { data: wordMessageSlit, LOCATION, TOKEN }
                console.log(`palabra clave: ${wordMessageSlit}`);
                console.log(messgeClientServer)
                socket.emit('client:message', messgeClientServer)
                return
            } else {
                console.log(messageSlit);
            }
        }
    }

}

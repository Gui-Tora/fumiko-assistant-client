const init = {
    inits: [
        getLocation(),
        Token.validator(),
        date.start(),
        Token.tokenUser()
    ],
    start: () => {
        init.chainedInits(init.inits.shift())
    },
    chainedInits: (init) => {
        if (init) initiator(() => init.chainedInits(inits.shift()))
    }

}
document.addEventListener('DOMContentLoaded', init.start());
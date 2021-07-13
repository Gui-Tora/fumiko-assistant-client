const init = {
    inits: [
        getLocation(),
        Token.Savetoken(),
        Day.start(),
    ],
    start: () => {
        init.chainedInits(init.inits.shift())
    },
    chainedInits: (init) => {
        if (init) initiator(() => init.chainedInits(inits.shift()))
    }

}
document.addEventListener('DOMContentLoaded', init.start());
const Day ={
    start:()=>{
        day=Day.get()
    },
    get:()=>{
        return [
            'domingo',
            'lunes',
            'martes',
            'miércoles',
            'jueves',
            'viernes',
            'sábado',
            'domingo',
          ][new Date().getDay()];
    }
}
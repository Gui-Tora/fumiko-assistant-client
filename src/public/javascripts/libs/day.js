const date ={
    start:()=>{
        day=date.get()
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
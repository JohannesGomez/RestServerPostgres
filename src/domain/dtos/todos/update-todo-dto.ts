
export class UpdateTodoDto {
    //* Solo se llamara desde un metodo estatico
    private constructor(
        public readonly id: number,
        public readonly texto?: string,
        public readonly completedAt?: Date,
    ){}

    // Metdod solo creear las propiedades que vamos utilizar
    // get(es un getter. Sirve para obtener un objeto solamente con las propiedades que realmente vienen con valor.)
    get values() {
        const returnObjeto:{[key:string]:any} = {};

        if( this.texto )  returnObjeto.texto = this.texto;
        if( this.completedAt) returnObjeto.completedAt = this.completedAt;

        return returnObjeto;
    }

    // Va ha recibir un objeto
    static create( props: {[key:string]:any}) : [string?, UpdateTodoDto?] 
    {
        const { id, texto, completedAt } = props;          
        let newCompletedAt = completedAt;

        if( !id || isNaN( Number(id) )) {
            return ['id must be a valid number!']
        }
        
        if( completedAt ) {
            newCompletedAt = new Date( completedAt )
            if ( newCompletedAt.toString() === 'invalid Date' ) {
                return  ['CompletedAt must be a valid date', undefined];
            }
        }      
        
        return [undefined, new UpdateTodoDto(id, texto, newCompletedAt)];
    }  
}



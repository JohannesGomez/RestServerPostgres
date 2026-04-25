

export class CreateTodoDto {
    //* Solo se llamara desde un metodo estatico
    private constructor(
        public readonly texto: string,
    ){}
    static create( props: {[key:string]:any}) : [string?, CreateTodoDto?] 
    {
        const {texto}  = props;          
        if( !texto ) return ['Text property is required', undefined];
        return [undefined, new CreateTodoDto(texto)];
    }  
}



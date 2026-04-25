import {Request, Response} from 'express'
import { prisma } from "../../prisma/lib/prisma";
import  {CreateTodoDto, UpdateTodoDto}  from '../../domain/dtos';



//* 

// const todos = [
//   { id: 1, text: 'buy milk', completedAt: new Date() },
//   { id: 2, text: 'buy apple', completedAt: null      },
//   { id: 3, text: 'buy pan', completedAt: new Date()  },
// ]

export class TodoController {

    //* No es estatico Porque vamos a inyectar
    //* repositorio implementar casos de usos

    public  getTodos = async(req:Request, res:Response) => {
        const todos = await prisma.todo.findMany();
        return res.json(todos);       
    }

    public getTodosById = async(req:Request, res:Response) => {
        const  id  = +req.params.id; // + convierte el srting en numero        
        if(isNaN(id)) return res.status(400).json({error : `ID argument is not number !`});
        const todo = await prisma.todo.findFirst({
            where : {
                id,
            },
        });
        ( todo ) //* Ternario
           ? res.json(todo)
           : res.status(404).json({error : `TODO with id ${id} not found`})
    }    

    public createTodo =  async(req:Request, res:Response) => {       
        // Hay que decirle al POST como quiero la serializacion
        // como va a venir la info. es la que espero
       // const { texto } = req.body;       
       const [error, createTodoDto] = CreateTodoDto.create(req.body)       
        // Si el texto no viene 
        if( error ) return res.status(400).json({error});        

        console.log(createTodoDto)
        const todo = await prisma.todo.create({
            data: createTodoDto!,            
        });
        return res.json( req.body );       
    }    

    public updateTodo = async(req:Request, res:Response) => {

        const id = +req.params.id // convertir id en numero        

        console.log(req.body)
        console.log({...req.body, id})
        
        const [error, updateTodoDto] = UpdateTodoDto.        
        create({...req.body, id});

        console.log(updateTodoDto)

        if( error ) return res.status(400).json({error});  

        const todo = await prisma.todo.findFirst({
            where : {id},
        });              


        const updatedTodo = await prisma.todo.update({
            where: { id },
            data : updateTodoDto!.values
        });        

        return res.json( updatedTodo );    
    }

    public deleteTodo = async(req:Request, res:Response) => {

        const id = +req.params.id // convertir id en numero                      
       
        const todo = await prisma.todo.findFirst({
            where : {
                id
            },
        });
        
        if(!todo) return res.status(404).json({error : `Todo with id ${id} not found!`});        

        const deleted = await prisma.todo.delete({
            where : {
                id
            },
        });        

        (deleted)
        ? res.json(deleted)
        : res.status(400).json({error:`Todo with id ${id} not found!`});  

        {
    //    "deleted": {
    //       "id": 17,
    //       "texto": "prueba de crear en prisma5",
    //       "completedAt": null
    //     }
}
    }
}


//https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status
// Informational responses (100 – 199)
// Successful responses (200 – 299)
// Redirection messages (300 – 399)
// Client error responses (400 – 499)
// Server error responses (500 – 599)
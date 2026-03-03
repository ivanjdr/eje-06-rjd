import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';

@Controller('alumno')
export class AlumnoController {

  @Get()
  findAll(){
    return[
        {id:1, nombre:'ivan', edad:19},
        {id:2, nombre:'luis', edad:19}
    ];
  }

  @Get(':id')
  findById(@Param('id') id:string){
    return{id}
  }

  @Post()
  create(@Body() usuario:{}){
    return usuario;
  }

  @Put(':id')
  update(@Param('id') id:string, @Body() updateUsuario:{}){
    return updateUsuario;
  }

  @Delete(':id')
  delete(@Param('id') id:string){
    return {id};
  }
}
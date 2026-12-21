import { Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller('home')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
  @Get('weather/:city')
  getWeather(@Param('city') city: string): string {
    return `今天${city}天气不错啊`
  }
  @Get('mimi')
  getMimi(@Query('name') name: string, @Query('age') age: number): string {
    console.log(name, age)
    return `你好${name}，我现在${age}岁，是一个小助手`
  }
}

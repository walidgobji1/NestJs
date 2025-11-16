
import { Controller, Get } from '@nestjs/common'; 

@Controller('/app') 

export class AppController {
 
  @Get() 
  getRoute() {
    return 'Welcome to my Nest JS Application === Walid Gobji'; 
  }


  @Get('/test') 
  getTestRoute() {
      return 'This is a test route';
  }
}
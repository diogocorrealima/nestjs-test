import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';
import { OrderService } from './order.service';
import { Order } from './order.entity';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getOrders(): string {
    return this.appService.getHello();
  }
  @Post()
  createOrder(name: string, description: string, paymentType: any  ): string {
    const service = new OrderService();
    const order = new Order();
    service.createOrder(order)
    return "Order created";
  }
}

import { Order } from "./order.entity";

export class OrderService {
 private orders: Order[] = [];

  createOrder(order: Order): Order {
    if (order.paymentType == "CreditCard") {
      order.paymentType = 1;
      }
    else if (order.paymentType == "DebitCard") {
       order.paymentType = 2;
    }
    else if (order.paymentType == "Pix") {
       order.paymentType = 3;
    }
    this.orders.push(order);
    return order;
  }

  getOrders(): Order[] {
    return this.orders;
  }

  getOrderById(id: number): Order | undefined {
    return this.orders.find(order => order.id === id);
  }
}
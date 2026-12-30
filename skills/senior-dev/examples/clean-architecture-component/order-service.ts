/**
 * Exemple Senior : Clean Architecture & Module Profond (Deep Module)
 * 
 * L'interface publique `OrderService` est ultra-simple (Deep Module).
 * Toute la complexité métier (entités, règles de calcul, inversion des dépendances)
 * est encapsulée à l'intérieur du composant sans fuite vers l'extérieur.
 */

// 1. DOMAIN ENTITY (Règles métier pures - Zéro dépendance externe)
export interface OrderItem {
  readonly productId: string;
  readonly unitPrice: number;
  readonly quantity: number;
}

export class Order {
  constructor(
    public readonly id: string,
    public readonly customerId: string,
    public readonly items: ReadonlyArray<OrderItem>,
    public readonly createdAt: Date = new Date()
  ) {
    if (items.length === 0) {
      throw new Error("Une commande doit contenir au moins un article.");
    }
  }

  // Règle métier encapsulée dans l'entité
  public calculateTotal(): number {
    return this.items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
  }
}

// 2. PORTS / ABSTRACTIONS (Inversion des dépendances - DIP)
export interface OrderRepository {
  save(order: Order): Promise<void>;
  findById(id: string): Promise<Order | null>;
}

export interface PaymentGateway {
  charge(customerId: string, amount: number, idempotencyKey: string): Promise<{ success: boolean; transactionId: string }>;
}

export interface NotificationService {
  sendOrderConfirmation(customerId: string, orderId: string, total: number): Promise<void>;
}

// 3. USE CASE EXÉCUTIF MASQUÉ DERRIÈRE LE MODULE PROFOND
export interface CreateOrderCommand {
  customerId: string;
  items: Array<{ productId: string; unitPrice: number; quantity: number }>;
  idempotencyKey: string;
}

export interface OrderResult {
  orderId: string;
  totalAmount: number;
  transactionId: string;
}

/**
 * DEEP MODULE INTERFACE
 * Le reste de l'application n'appelle que cette méthode concise.
 */
export class OrderService {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly paymentGateway: PaymentGateway,
    private readonly notificationService: NotificationService
  ) {}

  public async placeOrder(command: CreateOrderCommand): Promise<OrderResult> {
    // 1. Validation métier et création de l'entité
    const orderId = `ord_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const order = new Order(orderId, command.customerId, command.items);
    const total = order.calculateTotal();

    // 2. Traitement du paiement (Idempotent)
    const payment = await this.paymentGateway.charge(command.customerId, total, command.idempotencyKey);
    if (!payment.success) {
      throw new Error(`Échec du règlement de la commande ${orderId}. Transaction annulée.`);
    }

    // 3. Persistance
    await this.orderRepository.save(order);

    // 4. Notification asynchrone sans bloquer l'utilisateur
    this.notificationService.sendOrderConfirmation(command.customerId, order.id, total).catch((err) => {
      console.error(`[Non-Bloquant] Échec envoi email confirmation commande ${order.id}:`, err);
    });

    return {
      orderId: order.id,
      totalAmount: total,
      transactionId: payment.transactionId,
    };
  }
}

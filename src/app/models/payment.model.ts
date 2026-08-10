export type PaymentMethod = 'credit' | 'debit' | 'upi' | 'wallet' | 'cod';

export interface PaymentCard {
  id: string;
  userId: string;
  type: PaymentMethod;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cvv?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt?: Date;
}

export interface PaymentInfo {
  method: PaymentMethod;
  cardId?: string;
  upiId?: string;
}

export type PaymentMethod = 'credit' | 'convenience_store' | 'carrier';

export interface RegisterFormData {
  lastName: string;
  firstName: string;
  phone: string;
  postalCode: string;
  prefecture: string;
  city: string;
  street: string;
  building?: string;
  payment: PaymentMethod;
}

export interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  formData: RegisterFormData;
}
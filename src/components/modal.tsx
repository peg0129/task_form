'use client';

import styles from './modal.module.css';
import { formatPhoneNumber } from '@/utils/formatPhoneNumber';
import type { RegisterModalProps, PaymentMethod } from '@/types/register';


const paymentLabels: Record<PaymentMethod, string> = {
  credit: "クレジットカード (Visa, MasterCard, JCB, American Express)",
  convenience_store: "コンビニ決済",
  carrier: "キャリア決済",
};

export default function Modal({ isOpen, onClose, onConfirm, formData}: RegisterModalProps) {
  if (!isOpen) return null;

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.modalHeader}>
          <h3 className={styles.modalTitle}>購入内容確認</h3>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>
        
        <div className={styles.modalContent}>
          <div className={styles.confirmationItem}>
            <strong className={styles.confirmationItemTitle}>お支払い方法</strong>
            <div className={styles.confirmationItemDetail}>
              <p className={styles.confirmationItemPayment}>{paymentLabels[formData.payment]}</p>
            </div>
          </div>
          
          <div className={styles.confirmationItem}>
            <strong className={styles.confirmationItemTitle}>配送先</strong>
            <div className={styles.confirmationItemDetail}>
              <p className={styles.confirmationItemFullName}>{formData.lastName} {formData.firstName} 様</p>
              <p className={styles.confirmationItemPhone}>{formatPhoneNumber(formData.phone)}</p>
              <p className={styles.confirmationItemPostCode}>〒{formData.postalCode}</p>
              <p className={styles.confirmationItemAdress}>{formData.prefecture}{formData.city}{formData.street}</p>
              {formData.building && <p className={styles.confirmationItemAdress}>&nbsp;{formData.building}</p>}
            </div>
          </div>
        </div>
        
        <div className={styles.modalButtons}>
          <button className={styles.primaryButton} onClick={onConfirm}>
            注文確定する
          </button>
          <button className={styles.secondaryButton} onClick={onClose}>
            戻る
          </button>
        </div>
      </div>
    </div>
  );
} 
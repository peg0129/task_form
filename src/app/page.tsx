'use client';

import { useState, useRef } from 'react';
import styles from './page.module.css';
import Modal from '../components/modal';
import type { RegisterFormData } from '@/types/register';
import { isFullName } from '@/utils/isFullName';

export default function Home() {
  const [formData, setFormData] = useState<RegisterFormData>({
    lastName: '',
    firstName: '',
    phone: '',
    postalCode: '',
    prefecture: '東京都',
    city: '',
    street: '',
    building: '',
    payment: 'credit'
  });
  
  const [showModal, setShowModal] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    if (field === 'lastName') lastNameRef.current?.setCustomValidity('');
    if (field === 'firstName') firstNameRef.current?.setCustomValidity('');
  };

  const lastNameRef = useRef<HTMLInputElement>(null);
  const firstNameRef = useRef<HTMLInputElement>(null);

  const validateForm = () => {
    const lastNameInput = lastNameRef.current;
    const firstNameInput = firstNameRef.current;

    if (!isFullName(formData.lastName.trim())) {
      lastNameInput?.setCustomValidity('氏名は全角で入力してください');
      lastNameInput?.reportValidity();
      return false;
    }

    if (!isFullName(formData.firstName.trim())) {
      firstNameInput?.setCustomValidity('氏名は全角で入力してください');
      firstNameInput?.reportValidity();
      return false;
    }

    return true;
  };
  

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      setShowModal(true);
    }
  };

  const closeModal = () => {
    setShowModal(false);
  };

  const confirmOrder = () => {
    alert('注文が確定されました');
    
    setShowModal(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.formContainer}>
        <h1 className={styles.title}>ご購入手続き</h1>
        <h2 className={styles.sectionTitle}>配送先情報</h2>
        
        <form onSubmit={handleSubmit}>
          <section className={styles.sectionDelivery}>
            
            <div className={styles.warningBox}>
              ※配送先住所に誤りがある場合は、住所不明のため配送不可となります。送付先ご住所・郵便番号に誤りがないか十分にご確認をお願いいたします。
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                氏名 <span className={styles.required}>必須</span>
              </label>
              <div className={styles.nameInputs}>
                <input
                  ref={lastNameRef}
                  type="text"
                  placeholder="姓"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  className={`${styles.input} ${styles.inputLarge}`}
                  required
                />
                <input
                  ref={firstNameRef}
                  type="text"
                  placeholder="名"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  className={`${styles.input} ${styles.inputLarge}`}
                  required
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                電話番号 <span className={styles.required}>必須</span>
              </label>
              <input
                type="tel"
                placeholder="08012345678"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className={`${styles.input} ${styles.inputMidium}`}
                required
                pattern="\d{10,11}"
                title="電話番号は10桁または11桁の数字で入力してください"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                郵便番号 <span className={styles.required}>必須</span>
              </label>
              <input
                type="text"
                placeholder="0000000"
                value={formData.postalCode}
                onChange={(e) => handleInputChange('postalCode', e.target.value)}
                className={`${styles.input} ${styles.inputSmall}`}
                required
                pattern="\d{7}"
                title="郵便番号は7桁の数字で入力してください"
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                都道府県 <span className={styles.required}>必須</span>
              </label>
              <div className={styles.selectWrap}>
                <select
                  value={formData.prefecture}
                  onChange={(e) => handleInputChange('prefecture', e.target.value)}
                  className={styles.select}
                  required
                >
                  <option value="北海道">北海道</option>
                  <option value="青森県">青森県</option>
                  <option value="岩手県">岩手県</option>
                  <option value="宮城県">宮城県</option>
                  <option value="秋田県">秋田県</option>
                  <option value="山形県">山形県</option>
                  <option value="福島県">福島県</option>
                  <option value="茨城県">茨城県</option>
                  <option value="栃木県">栃木県</option>
                  <option value="群馬県">群馬県</option>
                  <option value="埼玉県">埼玉県</option>
                  <option value="千葉県">千葉県</option>
                  <option value="東京都">東京都</option>
                  <option value="神奈川県">神奈川県</option>
                  <option value="新潟県">新潟県</option>
                  <option value="富山県">富山県</option>
                  <option value="石川県">石川県</option>
                  <option value="福井県">福井県</option>
                  <option value="山梨県">山梨県</option>
                  <option value="長野県">長野県</option>
                  <option value="岐阜県">岐阜県</option>
                  <option value="静岡県">静岡県</option>
                  <option value="愛知県">愛知県</option>
                  <option value="三重県">三重県</option>
                  <option value="滋賀県">滋賀県</option>
                  <option value="京都府">京都府</option>
                  <option value="大阪府">大阪府</option>
                  <option value="兵庫県">兵庫県</option>
                  <option value="奈良県">奈良県</option>
                  <option value="和歌山県">和歌山県</option>
                  <option value="鳥取県">鳥取県</option>
                  <option value="島根県">島根県</option>
                  <option value="岡山県">岡山県</option>
                  <option value="広島県">広島県</option>
                  <option value="山口県">山口県</option>
                  <option value="徳島県">徳島県</option>
                  <option value="香川県">香川県</option>
                  <option value="愛媛県">愛媛県</option>
                  <option value="高知県">高知県</option>
                  <option value="福岡県">福岡県</option>
                  <option value="佐賀県">佐賀県</option>
                  <option value="長崎県">長崎県</option>
                  <option value="熊本県">熊本県</option>
                  <option value="大分県">大分県</option>
                  <option value="宮崎県">宮崎県</option>
                  <option value="鹿児島県">鹿児島県</option>
                  <option value="沖縄県">沖縄県</option>
                </select>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                市区町村 <span className={styles.required}>必須</span>
              </label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                className={`${styles.input} ${styles.inputLarge}`}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                番地 <span className={styles.required}>必須</span>
              </label>
              <input
                type="text"
                value={formData.street}
                onChange={(e) => handleInputChange('street', e.target.value)}
                className={`${styles.input} ${styles.inputLarge}`}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                建物名・部屋番号
              </label>
              <input
                type="text"
                value={formData.building}
                onChange={(e) => handleInputChange('building', e.target.value)}
                className={`${styles.input} ${styles.inputLarge}`}
              />
            </div>
          </section>

          <section className={styles.sectionPayment}>
            <h2 className={styles.sectionTitle}>お支払い方法</h2>
            
            <div className={styles.paymentOptions}>
              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="payment"
                  value="credit"
                  checked={formData.payment === 'credit'}
                  onChange={(e) => handleInputChange('payment', e.target.value)}
                  className={styles.radio}
                />
                <span className={styles.radioText}>クレジットカード (Visa, MasterCard, JCB, American Express)</span>
              </label>

              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="payment"
                  value="convenience_store"
                  checked={formData.payment === 'convenience_store'}
                  onChange={(e) => handleInputChange('payment', e.target.value)}
                  className={styles.radio}
                />
                <span className={styles.radioText}>コンビニ決済</span>
              </label>

              <label className={styles.radioLabel}>
                <input
                  type="radio"
                  name="payment"
                  value="carrier"
                  checked={formData.payment === 'carrier'}
                  onChange={(e) => handleInputChange('payment', e.target.value)}
                  className={styles.radio}
                />
                <span className={styles.radioText}>キャリア決済</span>
              </label>
            </div>
          </section>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.primaryButton}>
              次へ進む
            </button>
            <button type="button" className={styles.secondaryButton}>
              戻る
            </button>
          </div>
        </form>
      </div>

      <Modal
        isOpen={showModal}
        onClose={closeModal}
        onConfirm={confirmOrder}
        formData={formData}
      />
    </div>
  );
}

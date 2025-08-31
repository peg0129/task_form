export function formatPhoneNumber(phone: string): string {
    if (/^0[789]0\d{8}$/.test(phone)) {
      return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    }

    if (/^0\d{9,10}$/.test(phone)) {
      return phone.replace(/(\d{2,4})(\d{2,4})(\d{3,4})/, '$1-$2-$3');
    }
    return phone;
  }
  
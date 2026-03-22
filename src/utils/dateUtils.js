export const isToday = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  return (
    date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
  );
};

export const isTomorrow = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return (
    date.getDate() === tomorrow.getDate() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getFullYear() === tomorrow.getFullYear()
  );
};

// ngecek kl tasknya udh lewat hr ini
export const isOverdue = (dateString) => {
  if (!dateString) return false;
  const date = new Date(dateString);
  const today = new Date();
  
  // samain jam nya jd 00:00 biar adil
  date.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  return date < today;
};

// buat formating badge misal: "Mon, 15 Apr"
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const options = { weekday: 'short', day: 'numeric', month: 'short' };
  return date.toLocaleDateString('en-GB', options);
};

// buat header: "Monday, 12 April 2025"
export const formatHeaderDate = (dateOb) => {
  if (!dateOb) return '';
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  return dateOb.toLocaleDateString('en-GB', options);
}

// nyari tau ini tulisan nampilin apaan (Today / Tomorrow / Tanggal)
export const getDisplayDateStr = (dateString) => {
  if (isToday(dateString)) return 'Today';
  if (isTomorrow(dateString)) return 'Tomorrow'; // mockup nulisnya Tommorow, ntr dihandle di komponen aja
  return formatDate(dateString);
};

export const getFormFormattedToday = () => {
    // ambil YYYY-MM-DD
    const today = new Date();
    const offset = today.getTimezoneOffset()
    const localDate = new Date(today.getTime() - (offset*60*1000))
    return localDate.toISOString().split('T')[0];
}

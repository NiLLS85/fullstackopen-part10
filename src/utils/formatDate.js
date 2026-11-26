import { format } from 'date-fns';

// Fecha legible en formato "DD MMM YYYY", por ejemplo 24 Mar 2026
const formatDate = (date) => format(new Date(date), 'dd MMM yyyy');

export default formatDate;

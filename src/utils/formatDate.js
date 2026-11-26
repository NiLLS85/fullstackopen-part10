import { format } from 'date-fns';

// Fecha en formato día.mes.año
const formatDate = (date) => format(new Date(date), 'dd.MM.yyyy');

export default formatDate;

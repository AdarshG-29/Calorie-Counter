import dayjs from 'dayjs';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);
dayjs.extend(timezone);

export const DAY_BOUNDARY_HOUR = 3;          // configurable — change to 4 if you ever want
export const APP_TIMEZONE = 'Asia/Kolkata';

export function getLogDate(now?: dayjs.Dayjs): string {
    const t = (now ?? dayjs()).tz(APP_TIMEZONE);
    const logicalDay = t.hour() < DAY_BOUNDARY_HOUR ? t.subtract(1, 'day') : t;
    return logicalDay.format('YYYY-MM-DD');
}


export const getTodayDate = () => {
    const today = dayjs(new Date());

    return today.format('dddd, MMM DD');
}

export const getFormattedTime = (date: number) => {
    return dayjs(date).format('HH:mm');
};
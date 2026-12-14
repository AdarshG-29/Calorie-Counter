import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const DAY_BOUNDARY_HOUR = 3;
const IST_OFFSET_MINUTES = 5 * 60 + 30;   // Asia/Kolkata = UTC+05:30 year-round

/** Current time shifted to IST. */
export const nowIST = () => dayjs().utcOffset(IST_OFFSET_MINUTES);

export function getLogDate(now?: dayjs.Dayjs): string {
    const t = (now ?? dayjs()).utcOffset(IST_OFFSET_MINUTES);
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

export const getFormattedDate = (date: string) => {
    return dayjs(date).format('MMM DD');
}
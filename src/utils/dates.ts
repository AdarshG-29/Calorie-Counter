import dayjs from 'dayjs';

export const getTodayDate = () => {
    const today =  dayjs(new Date());

    return today.format('dddd, MMM DD');
}
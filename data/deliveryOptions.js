import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';

export const deliveryOptions = [{
    id : '1',
    deliveryDays : 7,
    priceCents : 0
}, 
{
    id : '2',
    deliveryDays : 3,
    priceCents : 499
},
{
    id : '3',
    deliveryDays : 1,
    priceCents : 999
}]

function isWeekend(DayjsObject){

    const day = DayjsObject.format('dddd');

    return day === 'Saturday' || day === 'Sunday';

}

export function calculateDelivaryDate(deliveryOption){
    
    let delivaryDay = dayjs();

    let remainingDays = deliveryOption.deliveryDays;
    while (remainingDays > 0) {
        delivaryDay=delivaryDay.add(1,'day');
        
        if (!(isWeekend(delivaryDay))) {
            remainingDays--;
        }
    }

    return delivaryDay.format('dddd, MMMM D');

}
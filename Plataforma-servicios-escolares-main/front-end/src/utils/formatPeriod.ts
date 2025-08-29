export function formatPeriod(period: number): string {
    const periodStr = period.toString();
    if (periodStr.length !== 4) {
        throw new Error("Invalid period format");
    }

    const year = "20" + periodStr.slice(1, 3);
    const trimester = periodStr[3];

    let formattedPeriod = "";

    switch (trimester) {
        case '1':
            formattedPeriod = `Enero - Abril ${year}`;
            break;
        case '2':
            formattedPeriod = `Mayo - Agosto ${year}`;
            break;
        case '3':
            formattedPeriod = `Septiembre - Diciembre ${year}`;
            break;
        default:
            throw new Error("Invalid trimester");
    }

    return formattedPeriod;
}
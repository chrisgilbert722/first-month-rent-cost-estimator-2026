export interface FirstMonthRentInput {
    monthlyRent: number;
    proration: 'full' | 'partial';
    leaseStartDay: number;
    additionalFees: number;
}

export interface FirstMonthRentResult {
    totalCostLow: number;
    totalCostHigh: number;
    proratedRentLow: number;
    proratedRentHigh: number;
    feesDueAtSigningLow: number;
    feesDueAtSigningHigh: number;
    avgTotalCost: number;
}

export function calculateFirstMonthRent(input: FirstMonthRentInput): FirstMonthRentResult {
    const rent = Math.max(0, input.monthlyRent);
    const fees = Math.max(0, input.additionalFees);
    const startDay = Math.max(1, Math.min(28, input.leaseStartDay));

    let proratedRentLow: number;
    let proratedRentHigh: number;

    if (input.proration === 'full') {
        proratedRentLow = rent;
        proratedRentHigh = rent;
    } else {
        const remainingDaysLow = 28 - startDay + 1;
        const remainingDaysHigh = 31 - startDay + 1;
        proratedRentLow = Math.round(rent * (remainingDaysLow / 31));
        proratedRentHigh = Math.round(rent * (remainingDaysHigh / 28));
    }

    const baseFees = fees;
    const feesDueAtSigningLow = Math.round(baseFees + 25);
    const feesDueAtSigningHigh = Math.round(baseFees + 150);

    const totalCostLow = proratedRentLow + feesDueAtSigningLow;
    const totalCostHigh = proratedRentHigh + feesDueAtSigningHigh;
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        proratedRentLow,
        proratedRentHigh,
        feesDueAtSigningLow,
        feesDueAtSigningHigh,
        avgTotalCost,
    };
}

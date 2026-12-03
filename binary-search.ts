import { readFileSync } from 'node:fs';

const sortedNumbers = readFileSync('./sorted-decimal-array.json', 'utf-8');
export const numbers: number[] = JSON.parse(sortedNumbers);

export function binarySearch(values: number[], target: number): number | undefined {
    let lowest = 0;
    let highest = values.length - 1;

    while (lowest <= highest){
        const middle = Math.floor((lowest + highest) / 2);

        if(values[middle] === target){
            return middle;
        }else if(values[middle] < target){
            lowest = middle + 1;
        }else{
            highest = middle - 1;
        }

    }
    return undefined;
}

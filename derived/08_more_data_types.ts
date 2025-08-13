

// Number
let pi: number = 3.14;
let hexadecimal: number = 0xFF;
let binary: number = 0b10;
let octal: number = 0o755;

// String
let singleQuotes: string = 'single';
let doubleQuotes: string = 'double';
let templateString: string = `I am ${singleQuotes}`;

// Array
let threePigs: number[] = [1, 2, 3];
let genericStringArray: Array<string> = ['first', 'second', 'third'];

// Enum
enum Day {
    Monday, 
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday
};

let bestDay: Day = Day.Saturday;

enum TenPlus {
    Ten = 10,
    Eleven, 
    Twelve
};

enum MyOddSet {
    Three = 3,
    Five = 5,
    Seven = 7,
    Nine = 9
};

// Any
let anything: any = 'I am a string';
anything = 5;

// Void
function log(): void {
    console.log('I return nothing');
}
// void types Can only be assigned null or undefined.


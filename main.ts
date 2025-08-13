import { num, data, array, matrix, matrix2 } from "./derived/00_numbers";
import { Greeter } from "./derived/01_helloWorld";
import { buyPet, playWithPet } from "./derived/02_pets";
import { NinjaActivity, PirateActivity } from "./derived/07_const_enum";

// 00-
console.log(num, data, array, matrix, matrix2);
// 01-
let greeter = new Greeter("Hello World");
console.log(greeter.greet());
// 02- 
let myFavoritePet: string = 'dog';
myFavoritePet = 'dog';

let dog = buyPet('dog', 'Rocky');
playWithPet(dog);
// 07-
let myFavoriteNinjaActivity = NinjaActivity.Espionage;
console.log(myFavoriteNinjaActivity);
console.log(NinjaActivity['Sabotage']);

let myFavoritePirateActivity = PirateActivity.Boarding;
console.log(myFavoritePirateActivity);
console.log(PirateActivity['Drinking']);

console.log(PirateActivity[myFavoritePirateActivity]);


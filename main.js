"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var _00_numbers_1 = require("./derived/00_numbers");
var _01_helloWorld_1 = require("./derived/01_helloWorld");
var _02_pets_1 = require("./derived/02_pets");
var _07_const_enum_1 = require("./derived/07_const_enum");
// 00-
console.log(_00_numbers_1.num, _00_numbers_1.data, _00_numbers_1.array, _00_numbers_1.matrix, _00_numbers_1.matrix2);
// 01-
var greeter = new _01_helloWorld_1.Greeter("Hello World");
console.log(greeter.greet());
// 02- 
var myFavoritePet = 'dog';
myFavoritePet = 'dog';
var dog = (0, _02_pets_1.buyPet)('dog', 'Rocky');
(0, _02_pets_1.playWithPet)(dog);
// 07-
var myFavoriteNinjaActivity = 0 /* NinjaActivity.Espionage */;
console.log(myFavoriteNinjaActivity);
console.log(1 /* NinjaActivity['Sabotage'] */);
var myFavoritePirateActivity = _07_const_enum_1.PirateActivity.Boarding;
console.log(myFavoritePirateActivity);
console.log(_07_const_enum_1.PirateActivity['Drinking']);
console.log(_07_const_enum_1.PirateActivity[myFavoritePirateActivity]);

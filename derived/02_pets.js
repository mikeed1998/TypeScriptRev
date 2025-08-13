"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buyPet = buyPet;
exports.playWithPet = playWithPet;
;
;
;
;
function buyPet(pet, name) {
    if (pet === 'cat') {
        return {
            species: 'cat',
            name: name,
            eat: function () {
                console.log("".concat(this.name, " eats."));
            }, walk: function () {
                console.log("".concat(this.name, " walks."));
            }, sleep: function () {
                console.log("".concat(this.name, " sleeps."));
            }
        };
    }
    else if (pet === 'dog') {
        return {
            species: 'dog',
            name: name,
            eat: function () {
                console.log("".concat(this.name, " eats."));
            }, walk: function () {
                console.log("".concat(this.name, " walks."));
            }, sleep: function () {
                console.log("".concat(this.name, " sleeps."));
            }
        };
    }
    else if (pet === 'bird') {
        return {
            species: 'bird',
            name: name,
            eat: function () {
                console.log("".concat(this.name, " eats."));
            }, walk: function () {
                console.log("".concat(this.name, " walks."));
            }, sleep: function () {
                console.log("".concat(this.name, " sleeps."));
            }
        };
    }
    else {
        throw "Sorry, we do not have a ".concat(pet, ". Would you like to buy a dog?");
    }
}
;
function petIsCat(pet) {
    return pet.species === 'cat';
}
function petIsDog(pet) {
    return pet.species === 'dog';
}
function petIsBird(pet) {
    return pet.species === 'bird';
}
function playWithPet(pet) {
    console.log("Hey ".concat(pet.name, ", lets play."));
    if (petIsCat(pet)) {
        pet.eat();
        pet.sleep();
    }
    else if (petIsDog(pet)) {
        pet.eat();
        pet.walk();
        pet.sleep();
    }
    else if (petIsBird(pet)) {
        pet.eat();
        pet.sing();
        pet.sleep();
    }
    else {
        throw "An unknow pet. Did you buy a rock?";
    }
}

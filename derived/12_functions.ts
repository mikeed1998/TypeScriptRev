
import { num } from './00_numbers';

function buildName(fisrtName: string, lastName?: string) {

}

// Optional parameters must come after all non-optional parameters:
// function buildName(firstName?: string, lastName: string) // Invalid

buildName('foo', 'bar');
buildName('foo');
buildName('foo', undefined);

// Without parameters
function foo(constructorFunc: { new() }) {
    new constructorFunc();
}

// With parameters
function foo2(constructorWithParameter: { new(num: number) }) {
    new constructorWithParameter(1);
}

// Using interface to describing the function
interface IConstructor {
    new();
}

function foo3(constructorFunc: IConstructor) {
    new constructorFunc();
}

// Using interface to describing the function with parameters
interface IConstructor2 {
    new(num: number);
}

function foo4(constructorFunc: IConstructor2) {
    new constructorFunc(1);
}

// Using interface to describing the function with generics
interface IConstructor3<T, U> {
    new(item: T): U;
}

function foo5<T, U>(constructorFunc: IConstructor3<T, U>, item: T): U {
    return new constructorFunc(item);
}

// receive a simple function and not a constructor
function foo6(func: { (): void }) {
    func();
}

function foo7(constructorWithParameterFunc: { (num: number): void }) {
    new constructorWithParameterFunc(1);
}

// The same but using an interface
interface INumberFunction {
    (num: number): string;
}

function foo8(func: INumberFunction) {
    func(1);
}

// The same but using generics
interface IFunc<T, U> {
    (item: T): U;
}

function foo9<T, U>(constructorFunc: IFunc<T, U>, item: T): U {
    return constructorFunc(item);
}

//  Functions with union types
function whatTime(hour: number | string, minute: number | string): string {
    return hour+' : '+minute;
}

whatTime(1, 30);
whatTime('1', 30);
whatTime(1, '30');
whatTime('1', '30');

function addTen(start: number | string): number {
    if(typeof start === 'string') {
        return parseInt(start) + 10;
    } else {
        return start + 10;
    }
}

function multiply(a, b) {
    return a * b;
}

let multiply2 = function(a, b) {
    return a * b;
}

let multiply3 = (a, b) => {
    return a * b;
}






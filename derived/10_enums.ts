

// enum MimeType {
//     JPEG = <any>'image/jpeg',
//     PNG = <any>'image/png',
//     PDF = <any>'application/pdf'
// };

enum MyType {
    Value = 3,
    ValueEx = 30,
    ValueEx2 = 300
};

enum FancyTime {
    OneArr = <any>[1],
    TwoArr = <any>[2, 2],
    ThreeArr = <any>[3, 3, 3]
};

// let FancyType;
// (function (FancyType) {
//     FancyType[FancyType['OneArr'] = [1]] = 'OneArr';
//     FancyType[FancyType['TwoArr'] = [2, 2]] = 'TwoArr';
//     FancyType[FancyType['ThreeArr'] = [3, 3, 3]] = 'ThreeArr';
// })(FancyType || (FancyType = {}));

// How to get all enum values
enum SomeEnum { A, B };

let enumValues: Array<string> = [];

for(let value in SomeEnum) {
    if(typeof SomeEnum[value] === 'number') {
        enumValues.push(value);
    }
}

enumValues.forEach(v => console.log(v));

// Extending enums without custom enum implementation

enum SourceEnum {
    value1 = <any>'value1',
    value2 = <any>'value2'
};

enum AddittionToSourceEnum {
    value3 = <any>'value3',
    value4 = <any>'value4'
};

type TestEnumType = SourceEnum | AddittionToSourceEnum;

let TestEnum = Object.assign({}, SourceEnum, AddittionToSourceEnum);

function check(test: TestEnumType) {
    return test === TestEnum.value2;
}

console.log(TestEnum.value1);
console.log(TestEnum.value2 === <any>'value2');
console.log(check(TestEnum.value2));
console.log(check(TestEnum.value3));




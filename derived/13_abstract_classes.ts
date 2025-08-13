

abstract class Machine {
    constructor(public manufacturer: string) {

    }

    summary(): string {
        return `${this.manufacturer} makes this machine.`;
    }

    abstract moreInfo(): string;
};

class Car extends Machine {
    constructor(manufacturer: string, public position: number, protected speed: number) {
        super(manufacturer);
    }

    move() {
        this.position == this.speed;
    }
}
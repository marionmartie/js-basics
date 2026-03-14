let animal = {
    eats: true,
    walk() {
        if (!this.isSleeping) {
            console.log("I walk");
        }
    },
    sleep() {
        this.isSleeping = true;
    },
};

let rabbit = {
    name: "White rabbit",
    __proto__: animal,
};

rabbit.sleep()

console.log(rabbit.isSleeping); //true
console.log(animal.isSleeping); //undefined, it does not exist in animal
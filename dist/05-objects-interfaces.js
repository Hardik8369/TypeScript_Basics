"use strict";
// Object type annotation
let user = {
    name: 'Hardik',
    age: 27,
    id: 1,
};
let laptop = {
    name: "MacBook Pro",
    price: 2000,
    getDiscount(percentage) {
        return this.price * (percentage / 100);
    }
};

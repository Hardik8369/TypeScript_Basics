// Type alias
type Point = {
    x: number;
    y: number;
}

let point: Point = { x: 10, y: 20 }

//Type alias for primitives
type ID = string | number;

let userId: ID = 'Hardik123'
let productId: ID = 456

//Type alias vs Interface

// Interfaces can be extended, type aliases cannot
interface Animal {
    name: string;
}

interface Dog extends Animal {
    name: "Buddy",
    breed: "Gold Retriever",
}

// Interfaces can be declared multiple times and will merge
interface Animal {
    name: string;
}
interface Animal {
    age: number
}

let dog: Animal ={
    age: 3,
    name: "Buddy",
}

// Use interfaces for object shapes,
// type aliases for unions/intersections
interface User {
    name: string
    age: number
}
type UserID = string | number
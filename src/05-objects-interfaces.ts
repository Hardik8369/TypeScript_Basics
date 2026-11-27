// Interface
interface User {
    name: string
    age: number
    email?: string
    readonly id: number
}

// Object type annotation
let user: User = {
    name: 'Hardik',
    age: 27,
    id: 1,
}

 // Interface with methods
 interface Product {
    name: string;
    price: number;
    getDiscount(percent: number): number
 }
 
 let laptop: Product = {
    name: "MacBook Pro",
    price: 2000,
    getDiscount(percentage: number): number {
         return this.price * (percentage / 100)
        }
    }
 
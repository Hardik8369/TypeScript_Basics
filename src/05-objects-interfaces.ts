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
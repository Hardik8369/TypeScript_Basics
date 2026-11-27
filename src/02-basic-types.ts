// Primitives
let username: string = "Hardik"
let age:number = 27;
let isadmin: boolean = true;

//Arrays
let numbers: number[] = [1, 2, 3, 4]
let names: string[] = ['John', 'Peter']

// Tuples
let person: [string, number] = ["Piyush", 27]

// Enum
enum Color {
    Red,
    Greeen,
    Blue
}
let favoriteColor: Color = Color.Blue

// Any (avoid when possible)
let randomValue: any = 10
randomValue = 'piyush'
randomValue = true

// Unknow (safer than any)
let userInput: unknown;
userInput = 5
userInput = "text"

// Void
function subscribe(message: string): void {
    console.log(message);
}

// Null and Undefined
let nullValue: null = null
let UndefinedValue: undefined = undefined

// Generics in TypeScript
function identity<MyType>(arg: MyType): MyType {
    return arg
}

let output1 = identity<string>("Subscribe")
let output2 = identity<number>(100)

// Generic with arrays
function getFirstElement<T>(arr: T[]): T | undefined {
    return arr[0]
}

let myNum = getFirstElement([1, 2, 3])
let myName = getFirstElement(["Piyush","RoadsideCoder"])


// Generic interfaces
interface KeyValuePair<K, V> {
    key: {
        name: string,
        myKey: K
    }
    value: V
}

let stringNumberPair: KeyValuePair<string, number> = {
    key: {
        name: "Piyush",
        myKey: "",
    },
    value: 27,
}

// Generic classes
class DataStorage<T> {
    private data: T[] = [];

    addItem(item: T): void {
        this.data.push(item);
    }

    removeItem(item: T): void {
        this.data = this.data.filter((i) => i ! == item)
    }

    getItems(): T[] {
        return [...this.data]
    }
}

let textStorage = new DataStorage<string>()
textStorage.addItem("Hello")

// Generic constraints
interface Lengthwise {
    length: number
}

function logLength<T extends Lengthwise>(arg: T): T {
    console.log(arg.length)
    return arg
}

logLength("hello")
logLength([1, 2, 3])

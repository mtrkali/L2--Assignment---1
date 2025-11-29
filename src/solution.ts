// 1. formating value function
const formatValue = (value: number | string | boolean) => {
    if (typeof value === 'string') {
        return value.toUpperCase();
    } else if (typeof value === 'number') {
        return value * 10;
    } else if (typeof value === 'boolean') {
        return !value;
    } else {
        return 'Invalid Input';
    }
}


// 2. geting length functon
const getLength = (value: string | any[]) => {
    if (typeof value === 'string') {
        return value.length;
    } else if (Array.isArray(value)) {
        return value.length;
    } else {
        return 'Invalid Input';
    }
}


// 3. creating a class which return getDeails method
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails() {
        return (`Name: ${this.name}, Age: ${this.age};`)
    }
}


// 4. creating filterBYRating function which find out object which rating more or equal 4
interface IBooks {
    title: string;
    rating: number;
}

const filterByRating = (value: IBooks[]): IBooks[] => {
    const newArray: IBooks[] = [];
    for (const val of value) {
        if (val.rating >= 4.0) {
            newArray.push(val);
        }
    }
    return newArray;
}


// 5. creating a function filterActiveUser which return a array of object and have isActive: true;
interface User {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}
const filterActiveUsers = (value: User[]): User[] => {
    const newArray: User[] = [];
    for (const user of value) {
        if (user.isActive === true) {
            newArray.push(user);
        }
    }
    return newArray;

}

// 6. creating function which take a object and return a string 
interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}


const printBookDetails = (value: Book): string => {
    console.log(`Title: ${value.title}, Author: ${value.author}, Published: ${value.publishedYear}, Available: ${value.isAvailable === true ? 'Yes' : 'No'}`);
}



// 7. creating function which return unique value of btween two array
const getUniqueValues = (array1: (string | number)[], array2: (string | number)[]): (string | number)[] => {
    let result: (string | number)[] = [...array1];
    for (const arr2El of array2) {
        let found = false;
        for (const resEl of result) {
            if (arr2El === resEl) {
                found = true;
                break;
            }
        }
        if (!found) {
            result.push(arr2El)
        }
    }
    return result;
}


// 8. creating function which take array of object and return a number of total price
interface Products {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}
const calculateTotalPrice = (value: Products[]): number => {
    return value.reduce((acc, product)=> {
        let basePrice = (product.price * product.quantity);
        let finalPrice;
        if(product.discount !== undefined){
            finalPrice = basePrice - (basePrice * (product.discount / 100))
        }else{
            finalPrice = basePrice
        }
        return acc + finalPrice
    },0)
}
const products = [
  { name: 'Pen', price: 10, quantity: 2 },
  { name: 'Notebook', price: 25, quantity: 3, discount: 10 },
  { name: 'Bag', price: 50, quantity: 1, discount: 20 },
];

console.log(calculateTotalPrice(products));
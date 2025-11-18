

const formatValue = <T>(val: T) => {
    if (val === null || val === "undefine") {
        return val
    } else if (typeof val === "string") {
        return val.toUpperCase()
    } else if (typeof val === "number") {
        return val * 10
    } else if (typeof val === "boolean") {
        return !val
    };
};


///////////////////

const getLength = (val: (string | any[])): number => {
    return val.length;
};

////////////////////

class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    };
    getDetails = () => {

        return `Name: ${this.name}, Age: ${this.age}`
    };
};

////////////////////

const filterByRating = (val: { title: string, rating: number }[]): {}[] => {
    return [...val].filter((itemObject) => itemObject.rating >= 4);
};

////////////////////

const filterActiveUsers = (val: { id: number, name: string, email: string, isActive: boolean }[]): {}[] => {
    return [...val].filter((userObject) => userObject.isActive === true);
};

////////////////////

interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (val: Book) => {

    return console.log(`Title: ${val.title}, Author: ${val.author}, Published: ${val.publishedYear}, Available: ${val.isAvailable === true ? "Yes" : "No"}`);
};

////////////////////

const getUniqueValues = (arr1: number[], arr2: (number | string)[]): (number | string)[] => {

    let newArr: (number | string)[] = [];
    
    for (let i = 0; i <= (arr1.length - 1); i++) {
        if (!newArr.includes(arr1[i])) {
            newArr.push(arr1[i]);
        }

    }
    for (let i = 0; i <= (arr2.length - 1); i++) {
        if (!newArr.includes(arr2[i])) {
            newArr.push(arr2[i]);
        }

    }

    return newArr;
};

////////////////////

interface itemObject {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}
const calculateTotalPrice = (val: itemObject[]): number => {
    if (val.length === 0) {
        return 0;
    } else {
        let totalPrice = val.reduce((total: number, item: itemObject) => {
            if (item.discount && ((item.discount < 0) || item.discount > 100)) {
                console.log("Discounted percentages must be between 0 to 100");
                return total;
            }
            total = total + (item.discount ? (item.price * ((100 - item.discount) / 100) * item.quantity) : (item.price * item.quantity))

            return total;
        }, 0)
        return totalPrice;
    };
};

////////////////////

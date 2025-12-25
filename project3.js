
const prompt = require("prompt-sync")()

function printInfo() {
    console.log("contact management system")
    console.log("--------------------------")
    console.log("1. Add a Contact")
    console.log("2. Delete a Contact")
    console.log("3. View Contacts")
    console.log("4. Search Contacts")
    console.log("5. Exit")
}


function addContact() {
    const name = prompt("Name: ")
    const email = prompt("email: ")
    const contact = {
        name: name,
        email: email
    }
    contacts.push(contact)
}

function deleteContact() {
    console.log("Contact IDs")
    for (let i = 0; i < contacts.length; i++) {
        const contact = contacts[i]
        console.log((i + 1).toString() + ":", contact.name)
    }
    const number = parseInt(prompt("Enter an ID#: "))
    if (number > contacts.length || isNaN(number)) {
        console.log("invalid")
        return
    }
    contacts.splice(number - 1, 1)
    console.log("removed ", number)
}

function listContact() {
    console.log(contacts);
    for (let contact of contacts) {
        console.log("###############")
        console.log(contact.name)
        console.log(contact.email)
    }
}

function searchContact(Contacts) {
    const searchString = prompt("search: ").toLowerCase()
    const result = []

    for (let contact of contacts) {
        if (contact.name.toLowerCase().includes(searchString)) result.push(contact) 
            //get contact name, using .includes to check if string exists inside of name string. if it does, then adds it to search results
    }
    listContact(result)
}



printInfo()



const contacts = [

]
let going = true;
while (going) {
    const number = prompt("Enter an operation (1-5): ")
    switch (number) {
        case"1":
        addContact()
            break;
        case"2":
        deleteContact()
            break;
        case"3":
        listContact() //pass contacts
            break;
        case"4":
            searchContact()
            break;
        case"5":
            going = false
            break;
        default:
            console.log("error")
            break;
}}


/*
const arr = [1, 2, 3, 4, 5] // array, accesible by index
arr.push(10) //adds to array
arr.pop() //romves the last element from the erray and returns it
arr.splice(2,3)
console.log(arr) // length of array

// objects

const contact = {
    name: "Tim",
    email: "tim@gmail.com"
}

contact.email = "hello" // changes it
contact["name"] = "taha"

console.log(contact)
*/

/*
const arr = ["apple", "peach", "pear"]
for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
*/
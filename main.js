// // 8 ta => 2 ga bo'linadi
// // premitive => stirng, number, boolean, null, undefined, symbol, bigint
// // reference(non-premitive) => object( array, function)





// const users = [
//     {
//         id: 1,
//         firstname: "Shaxzod",
//         age: 12
//     },
//     {
//         id: 2,
//         firstname: "Nurmatjon",
//         age: 18
//     },
//     {
//         id: 3,
//         firstname: "Karimberdi",
//         age: 34
//     }
// ]


// const newUsers = users.map((user) => {
//     return {
//         ...user,
//         age: user.age + 100
//     }
// })

// console.log(newUsers);
// console.log(users);



import getData from "./getData.js"; 
import {updateUi, updateButtons} from "./updateUi.js";


getData().then((data)=> {
    updateUi(data)
    updateButtons(data)
}).catch(console.log);


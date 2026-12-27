

//  Blocking  


function fetchUserdata(){

    alert("fetch user data")
    return{ id:1,name: "Hassan", num: 1}
}

console.log("start fetch data now")

const user = fetchUserdata();

console.log("The user data", user)

console.log("This message is blocking until the data is fetch first")


console.log("-------------------------------")

// Non blocking

function getUserdata(callback){

    setTimeout(()=> {
       const user = { id:1,name: "Hassan", num: 1}
       callback(user)
    }, 2000)
}

console.log("starting to fetch data")

getUserdata(function (user) {
    console.log(user)
});
 
console.log("This message is showing immeditly")
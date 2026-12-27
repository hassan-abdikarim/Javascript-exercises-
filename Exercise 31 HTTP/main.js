

async function getData() {

    try{
        console.log("start fetch data")

        const response = await fetch(`https://jsonplaceholder.typicode.com/users`)
 
        // hadii true ee noqon wayso

        if(!response.ok){
            throw new error(`HTTP Error + ${response.status}`)
        }
        

        // data inaa u badalo JSON si loo fahmo
        const data = await response.json();
        console.log(data)

    }catch(error){
        console.log(error)
    }
}

getData()
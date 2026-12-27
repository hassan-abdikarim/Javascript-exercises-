
async function extractData()  {

    console.log("start fetch data");

    const response = await fetch('data.json');

    const data = await response.json();

    console.log(data)
}

extractData()
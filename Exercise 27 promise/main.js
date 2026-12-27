
function delayMessage() {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const success = true;

            if (success) {
                resolve({id: 1, name: "Hassan"});
            } else {
                reject("Something went wrong!");
            }

        }, 2000);

    });

}

delayMessage()
    .then(message => console.log(message))
    .catch(error => console.error(error));
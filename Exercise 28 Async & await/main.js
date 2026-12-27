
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

/// the Async and Await

async function getMessage() {
    try {
        const message = await delayMessage();
        console.log(message);
    } catch (error) {
        console.error(error);
    }
}

getMessage();
//There 3 states when a promise runs
// 1.pending
// 2.fulfilled
// 3.rejected

const myPromise = new Promise((resolve, reject) => {
    const status = true;

    if(status) {
        resolve("Operation run successfully");
    } else {
        reject("Something went wrong");
    }

});

console.log(myPromise);

myPromise
.then((data) => {
    console.log(data);
})
.catch((error) => {
    console.error(error);
})
.finally(() => {
    console.log("Process finished.");
});
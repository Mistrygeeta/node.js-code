const fs = require('fs');


//creating a file 
fs.writeFile("file.txt", "Hello everyone!  welcome in node.js",(err)=>{
    if (err) {
        console.log(err);
    } else {
        console.log("file created successfully");
    }
});

//read a file
fs.readFile("file.txt", "utf-8", (err, data)=>{
    if (err) {
        console.log(err)
    } else {
        console.log(data)
    }
});

//update file
//1. method, in this method remove all the data and added new data 
fs.writeFile('file.txt',"welcome to the node.js file,", (err)=>{
    if (err) {
        console.log(err)
    } else {
       console.log("file updated") 
    }
})

//2. method in this method new data is added without remove old data 
fs.appendFile("file.txt", " Hello everyone", (err)=>{
if (err) {
    console.log(err)
} else {
    console.log("file updated successfully");
}
});

//delete file

fs.unlink("file.txt", (err)=>{
    if (err) {
        console.log(err);
    } else {
        console.log("file deleted")
    }
})
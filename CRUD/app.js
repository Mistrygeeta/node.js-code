// create folder

const fs = require('fs');

fs.mkdir("sampleFolder", (err)=>{
    if (err) {
        console.log(err)
    } else {
        console.log("folder created")
    }
})

//read folder
fs.readdir('sampleFolder', (err,files)=>{
    if (err) {
        console.log(err)
    } else {
        console.log(files)
    }
});

//delete folder

fs.rmdir("sampleFolder",{recursive: true},(err)=>{
    if (err) {
        console.log(err)
    } else {
        console.log("folder deleted")
    }
})
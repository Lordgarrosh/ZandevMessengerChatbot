const fs = require("fs");
const path = require("path");


export default async function (api, event) {
 if (event.body.includes("Hello") || event.body.includes("Hi")) {
        console.log("Test");
 }   
}
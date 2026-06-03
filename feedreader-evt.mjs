import { getLinks, saveLinks } from "./feedreaderManager.mjs";
import { rl, close } from "./rl.mjs";
import axios from "axios";
import Parser from "rss-parser";
import { EventEmitter } from "events";

const feeds = await getLinks();
const parser = new Parser();
const emitter = new EventEmitter();

function prompt() {
    rl.setPrompt(`Enter command (list, add, del, read, quit): `);
    rl.prompt();
}

rl.on("line", (input) => {
    let cmdParts = input.trim().split(" ");
    emitter.emit(cmdParts[0], cmdParts[1]);
});

emitter.on("quit", async () => {
    await saveLinks(feeds);
    close();
});

emitter.on("list", async () => {
    feeds.forEach((url, index) => console.log(`${index}\t${url}`));
    prompt();
});

emitter.on("add", async (url) => {
    if (url === undefined) {
        console.log("you need to provide the url with add command.");
    } else {
        feeds.push(url);
    }

    prompt();
});

emitter.on("del", async (index) => {
    if (index === undefined) {
        console.log("Please include index of Url to delete.");
    } else {
        index = parseInt(index, 10);
        if (index > -1 && index < feeds.length) {
            feeds.splice(index, 1);
        } else {
            console.log("provided lenght is out of range");
        }
    }

    prompt();
});

emitter.on("read", async (index) => {
    if (index === undefined) {
        console.log("Please include index of Url to delete.");
    } else {
        index = parseInt(index, 10);
        if (index > -1 && index < feeds.length) {
            let { data } = await axios.get(feeds[index]);
            let feed = await parser.parseString(data);
            feed.items.forEach((item) => console.log(item.title));
        } else {
            console.log("provided lenght is out of range");
        }
    }

    prompt();
});

prompt();

// while (input !== "quit") {
//     let cmd = cmdParts[0];

//     switch (cmd) {
//         case "list":
//             feeds.forEach((url, index) => console.log(`${index}\t${url}`));
//             break;
//         case "add":
//             if (cmdParts.length < 2) {
//                 console.log("you need to provide the url with add command.");
//             } else {
//                 feeds.push(cmdParts[1]);
//             }

//         case "del":
//             if (cmdParts.length < 2) {
//                 console.log("Please include index of Url to delete.");
//             } else {
//                 let index = parseInt(cmdParts[1], 10);
//                 if (index > -1 && index < feeds.length) {
//                     feeds.splice(index, 1);
//                 } else {
//                     console.log("provided lenght is out of range");
//                 }
//             }
//         case "read":
//             if (cmdParts.length < 2) {
//                 console.log("Please include index of Url to read.");
//             } else {
//                 let index = parseInt(cmdParts[1], 10);
//                 if (index > -1 && index < feeds.length) {
//                     let { data } = await axios.get(
//                         "https://socialbee.com/feed/",
//                     );
//                     console.log(data);
//                     let feed = await parser.parseString(data);
//                 } else {
//                     console.log("provided lenght is out of range");
//                 }
//             }
//     }

//     input = await question(`Enter command (list, add, del, read, quit): `);
// }

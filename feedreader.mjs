import { getLinks, saveLinks } from "./feedreaderManager.mjs";
import { question, close } from "./rl.mjs";
import axios from "axios";
import Parser from "rss-parser";

const feeds = await getLinks();
const parser = new Parser();

let input = await question(`Enter command (list, add, del, read, quit): `);

while (input !== "quit") {
    let cmdParts = input.trim().split(" ");
    let cmd = cmdParts[0];

    switch (cmd) {
        case "list":
            feeds.forEach((url, index) => console.log(`${index}\t${url}`));
            break;
        case "add":
            if (cmdParts.length < 2) {
                console.log("you need to provide the url with add command.");
            } else {
                feeds.push(cmdParts[1]);
            }

        case "del":
            if (cmdParts.length < 2) {
                console.log("Please include index of Url to delete.");
            } else {
                let index = parseInt(cmdParts[1], 10);
                if (index > -1 && index < feeds.length) {
                    feeds.splice(index, 1);
                } else {
                    console.log("provided lenght is out of range");
                }
            }
        case "read":
            if (cmdParts.length < 2) {
                console.log("Please include index of Url to read.");
            } else {
                let index = parseInt(cmdParts[1], 10);
                if (index > -1 && index < feeds.length) {
                    let { data } = await axios.get(
                        "https://socialbee.com/feed/",
                    );
                    console.log(data);
                    let feed = await parser.parseString(data);
                } else {
                    console.log("provided lenght is out of range");
                }
            }
    }

    input = await question(`Enter command (list, add, del, read, quit): `);
}

await saveLinks(feeds);

close();

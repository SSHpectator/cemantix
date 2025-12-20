import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import { getCemantixN } from "./dateN.js";
const app = express();
app.use(cors());
app.use(express.json());
// get the correct n of today
let correct_n = getCemantixN();
console.log("N: ", correct_n);
const BASE_URL = "https://cemantix.certitudes.org";
const SCORE_URL = `${BASE_URL}/score?n=${correct_n}`;
let cookieJar = "";
/**
 * Inizializza la sessione Cemantix (1 sola volta)
 */
async function initSession() {
    console.log("1: Starting session initialization...");
    try {
        console.log("2: Fetching", BASE_URL);
        const res = await fetch(BASE_URL, {
            headers: {
                "User-Agent": "Mozilla/5.0",
            },
        });
        console.log("3: Response received, status:", res.status);
        console.log("4: Response headers:", res.headers.raw());
        const setCookie = res.headers.raw()["set-cookie"];
        console.log(" 5: Set-Cookie header:", setCookie);
        if (setCookie) {
            cookieJar = setCookie
                .map(c => c.split(";")[0])
                .join("; ");
            console.log("Session initialized successfully, [IT WORKSSSS]");
            console.log("Cookie jar:", cookieJar);
        }
        else {
            console.log("No cookies received from server");
        }
        console.log("6: initSession completed");
    }
    catch (err) {
        console.error("ERROR in initSession:");
        console.error("Message:", err instanceof Error ? err.message : String(err));
        console.error("Stack:", err instanceof Error ? err.stack : "No stack trace");
    }
}
app.post("/guess", async (req, res) => {
    try {
        const { word } = req.body;
        if (!word) {
            return res.status(400).json({ error: "Missing word" });
        }
        console.log(`Guessing word: ${word}`);
        console.log(`Using cookie: ${cookieJar}`);
        const cemantixResponse = await fetch(SCORE_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
                "Cookie": cookieJar,
                "User-Agent": "Mozilla/5.0",
                "Referer": BASE_URL + "/",
                "Origin": BASE_URL,
            },
            body: `word=${encodeURIComponent(word)}`,
        });
        const data = await cemantixResponse.json();
        console.log("Response:", data);
        return res.json(data);
    }
    catch (err) {
        console.error("Proxy error:", err instanceof Error ? err.message : String(err));
        return res.status(500).json({ error: "Proxy error" });
    }
});
// Avvia il server SOLO DOPO aver inizializzato la sessione
// cosi' tutti i cookie sono stati ricevuti
console.log("Starting application...");
(async () => {
    console.log("Before initSession");
    await initSession();
    console.log("After initSession");
    app.listen(3000, () => {
        console.log("Cemantix proxy running on port 3000");
    });
})();
//# sourceMappingURL=index.js.map
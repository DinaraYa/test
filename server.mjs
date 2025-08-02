import http from "http";

const server = http.createServer((request, response) => {
    if (request.url === "/") {
        response.write("WELCOME");
        response.end();
    }
    else if (request.url === "/time") {
        response.write(new Date().toLocaleTimeString());
        response.end();
    }
    else if (request.url.startsWith("/hello")) {
        const parsedUrl = new URL(request.url, `http://${request.headers.host}`);
        const name = parsedUrl.searchParams.get("name");
        response.writeHead(200, {"Content-Type": "text/plain; charset=utf-8"});
        response.write(`Привет, ${name}`);
        response.end();
    }
    else {
        response.writeHead(404, {"Content-Type": "text/html"});
        response.end("<h1>Error!</h1>");
    }
})

try {
    server.listen(3000, () => console.log("Server runs at http://localhost:3000"));
}
catch (error) {
    console.log(error.message);
}
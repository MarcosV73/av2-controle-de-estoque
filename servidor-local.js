const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const host = "127.0.0.1";
const port = Number(process.env.PORT) || 4173;
const raiz = __dirname;
const tipos = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
};

const servidor = http.createServer((requisicao, resposta) => {
    try {
        const url = new URL(requisicao.url, `http://${requisicao.headers.host}`);
        const recurso = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
        const arquivo = path.resolve(raiz, `.${recurso}`);

        if (arquivo !== raiz && !arquivo.startsWith(`${raiz}${path.sep}`)) {
            resposta.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
            resposta.end("Acesso negado");
            return;
        }

        fs.readFile(arquivo, (erro, conteudo) => {
            if (erro) {
                resposta.writeHead(erro.code === "ENOENT" ? 404 : 500, { "Content-Type": "text/plain; charset=utf-8" });
                resposta.end(erro.code === "ENOENT" ? "Arquivo não encontrado" : "Erro interno");
                return;
            }

            resposta.writeHead(200, {
                "Content-Type": tipos[path.extname(arquivo)] || "application/octet-stream",
                "Cache-Control": "no-store"
            });
            resposta.end(conteudo);
        });
    } catch {
        resposta.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        resposta.end("Requisição inválida");
    }
});

servidor.listen(port, host, () => {
    console.log(`Interface disponível em http://${host}:${port}`);
});

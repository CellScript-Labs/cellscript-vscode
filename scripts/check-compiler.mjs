import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { once } from "node:events";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";

const require = createRequire(import.meta.url);
const { createMessageConnection, StreamMessageReader, StreamMessageWriter } = require("vscode-jsonrpc/node");
const { requireSourceContract } = require("../source-contract.js");

async function checkServer(cellc, cwd, contract) {
  const server = spawn(cellc, ["--lsp"], { cwd, stdio: ["pipe", "pipe", "inherit"] });
  const connection = createMessageConnection(new StreamMessageReader(server.stdout), new StreamMessageWriter(server.stdin));
  const timeout = setTimeout(() => server.kill(), 15000);
  try {
    connection.listen();
    const response = await connection.sendRequest("initialize", {
      processId: process.pid, rootUri: null, capabilities: {},
    });
    assert.deepEqual(requireSourceContract(response.capabilities.experimental.cellscript), contract);
    await connection.sendNotification("initialized", {});
    await connection.sendRequest("shutdown");
    const closed = once(server, "close");
    await connection.sendNotification("exit");
    server.stdin.end();
    assert.deepEqual(await closed, [0, null]);
  } finally {
    clearTimeout(timeout);
    connection.dispose();
    if (server.exitCode === null) server.kill();
  }
}

export async function checkCompiler(cellc, snippets) {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "cellscript-editor-"));
  try {
    const run = (...args) => execFileSync(cellc, args, { cwd, encoding: "utf8", timeout: 30000 });
    const contract = requireSourceContract(JSON.parse(run("language-contract", "--json")));
    await checkServer(cellc, cwd, contract);
    const declarations = ["Resource", "Pool Resource", "Claimable Resource"].map(name =>
      snippets[name].body.join("\n").replace(/\$\{\d+:([^{}]+)\}/g, "$1"));
    fs.writeFileSync(path.join(cwd, "resources.cell"), [
      "module editor::resources;", ...declarations,
      "action redeem(input voucher: Voucher) -> Token { claim voucher }", "",
    ].join("\n"));
    run("resources.cell", "--target", "riscv64-elf", "--target-profile", "ckb",
      "--artifact-assurance", "independent", "-o", "resources.elf");
    run("verify-artifact", "resources.elf");
    console.log("CLI, language server and resource snippets verified against", contract.source_semantics);
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const novoSaldo_1 = __importDefault(require("../src/exercicio-01/novoSaldo"));
const comparar_1 = __importDefault(require("./comparar"));
const output_1 = require("./output");
describe("Questão - Novo Saldo", () => {
    it("teste 1", () => {
        const x1 = 40;
        const x2 = -40;
        const y = (0, novoSaldo_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.novoSaldoOutput.output1);
        expect(corresponde).toBeTruthy();
    });
    it("teste 2", () => {
        const x1 = 40;
        const x2 = -41;
        const y = (0, novoSaldo_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.novoSaldoOutput.output2);
        expect(corresponde).toBeTruthy();
    });
    it("teste 3", () => {
        const x1 = 0;
        const x2 = 1;
        const y = (0, novoSaldo_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.novoSaldoOutput.output3);
        expect(corresponde).toBeTruthy();
    });
});

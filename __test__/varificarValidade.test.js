"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const verificarValidade_1 = __importDefault(require("../src/exercicio-03/verificarValidade"));
const comparar_1 = __importDefault(require("./comparar"));
const output_1 = require("./output");
describe("Questão - Verificar Validade", () => {
    it("teste 1", () => {
        const x1 = 25;
        const x2 = [25];
        const y = (0, verificarValidade_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.verificarValidadeOutput.output1);
        expect(corresponde).toBeTruthy();
    });
    it("teste 2", () => {
        const x1 = 15;
        const x2 = [10, 5, 20, 15, 50, 1];
        const y = (0, verificarValidade_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.verificarValidadeOutput.output2);
        expect(corresponde).toBeTruthy();
    });
    it("teste 3", () => {
        const x1 = 12;
        const x2 = [10, 5, 20, 15, 50, 1];
        const y = (0, verificarValidade_1.default)(x1, x2);
        const corresponde = (0, comparar_1.default)(y, output_1.verificarValidadeOutput.output3);
        expect(corresponde).toBeTruthy();
    });
});

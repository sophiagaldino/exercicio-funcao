"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const verificarPremiado_1 = __importDefault(require("../src/exercicio-04/verificarPremiado"));
const comparar_1 = __importDefault(require("./comparar"));
const output_1 = require("./output");
describe("Questão - Sorteio", () => {
    it("teste 1", () => {
        const x1 = 25;
        const x2 = [
            { nome: "Ana", numeroCartela: 4 },
            { nome: "João", numeroCartela: 1 },
            { nome: "Guilherme", numeroCartela: 25 },
            { nome: "Pedro", numeroCartela: 3 },
            { nome: "Maria", numeroCartela: 2 },
            { nome: "Lucas", numeroCartela: 5 },
        ];
        const y = (0, verificarPremiado_1.default)(x1, x2);
        const y2 = y === undefined ? "undefined" : y;
        const corresponde = (0, comparar_1.default)(y2, output_1.verificarPremiadoOutput.output1);
        expect(corresponde).toBeTruthy();
    });
    it("teste 2", () => {
        const x1 = 1;
        const x2 = [
            { nome: "Ana", numeroCartela: 4 },
            { nome: "João", numeroCartela: 7 },
            { nome: "Guilherme", numeroCartela: 25 },
            { nome: "Pedro", numeroCartela: 3 },
            { nome: "Maria", numeroCartela: 2 },
            { nome: "Lucas", numeroCartela: 5 },
        ];
        const y = (0, verificarPremiado_1.default)(x1, x2);
        const y2 = y === undefined ? "undefined" : y;
        const corresponde = (0, comparar_1.default)(y2, output_1.verificarPremiadoOutput.output2);
        expect(corresponde).toBeTruthy();
    });
    it("teste 3", () => {
        const x1 = 1;
        const x2 = [{ nome: "Ariel Estevam", numeroCartela: 1 }];
        const y = (0, verificarPremiado_1.default)(x1, x2);
        const y2 = y === undefined ? "undefined" : y;
        const corresponde = (0, comparar_1.default)(y2, output_1.verificarPremiadoOutput.output3);
        expect(corresponde).toBeTruthy();
    });
});

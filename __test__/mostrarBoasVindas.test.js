"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mostrarBoasVindas_1 = __importDefault(require("../src/exercicio-02/mostrarBoasVindas"));
const consoleLogSpy = jest.spyOn(console, "log").mockImplementation();
beforeEach(() => {
    jest.clearAllMocks();
});
describe("Questão - Boas-vindas", () => {
    it("teste 1", () => {
        const x1 = "Fulano";
        (0, mostrarBoasVindas_1.default)(x1);
        expect(consoleLogSpy).toHaveBeenCalledWith(`BEM-VINDO, ${x1}`);
        expect(consoleLogSpy).toHaveBeenCalledTimes(1);
    });
    it("teste 2", () => {
        const x1 = "Sicrano";
        (0, mostrarBoasVindas_1.default)(x1);
        expect(consoleLogSpy).toHaveBeenCalledWith(`BEM-VINDO, ${x1}`);
        expect(consoleLogSpy).toHaveBeenCalledTimes(1);
    });
    it("teste 3", () => {
        const x1 = "BELTRANO";
        (0, mostrarBoasVindas_1.default)(x1);
        expect(consoleLogSpy).toHaveBeenCalledWith(`BEM-VINDO, ${x1}`);
        expect(consoleLogSpy).toHaveBeenCalledTimes(1);
    });
});

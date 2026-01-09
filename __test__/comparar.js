"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcrypt_1 = __importDefault(require("bcrypt"));
const comparar = (resultado, hash) => {
    let resultadoString = typeof resultado !== "string" ? JSON.stringify(resultado) : resultado;
    const corresponde = bcrypt_1.default.compareSync(resultadoString, hash);
    return corresponde;
};
exports.default = comparar;

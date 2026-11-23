import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

const { authServiceMock } = vi.hoisted(() => {
    return {
        authServiceMock: {
            cadastrarUsuario: vi.fn(),
            autenticarUsuario: vi.fn(),
        }
    };
});

vi.mock("../services/authServices.js",
    () => authServiceMock
);

import app from "../app.js";
import test from "node:test";

// jwt.sign(
//     { usuarioId: usuario.id },
//     process.env.JWT_SECRET,
//     { expiresIn: "1h" }
// );


beforeEach(() => vi.clearAllMocks());

describe("Autenticação", () => {
    it("deve realizar login com dados válidos", async () => {
        const usuarioFalso = {
            id: 1,
            nome: "João",
            email: "joao@gmail.com",
        };

        authServiceMock.autenticarUsuario.mockResolvedValue(usuarioFalso);

        const resposta = await request(app).post("/auth/login").send({
            email: "joao@gmail.com",
            senha: "12345678",
        });

        expect(resposta.status).toBe(200);

        expect(resposta.body).toEqual({
            message: "Login realizado com sucesso",
            usuario: usuarioFalso,
        });

        expect(authServiceMock.autenticarUsuario).toHaveBeenCalledWith({
            email: "joao@gmail.com",
            senha: "12345678",
        });

        console.log(resposta.headers);

        expect(resposta.headers["set-cookie"]).toBeDefined(); // testa se o servidor enviou algum set-cookie

        expect(resposta.headers["set-cookie"][0]).toContain("token=");

        expect(resposta.headers["set-cookie"][0]).toContain("HttpOnly");

        expect(resposta.headers["set-cookie"][0]).toContain("SameSite=");

    });

    const bodyTeste = {
        email: "dionnegoncalves@gmail.com",
        senha: "1234567",
    }

    it("deve rejeitar login sem email e senha", async () => {
        const resposta = await request(app).post("/auth/login").send({
            ...bodyTeste,
        });

        if (!bodyTeste.email || !bodyTeste.senha) {

            expect(resposta.status).toBe(400);

            expect(resposta.body.erro).toBe("Email e senha são obrigatórios");

        } else
            if (!bodyTeste.email.includes("@") || !bodyTeste.email.includes(".")) {

                expect(resposta.status).toBe(400);

                expect(resposta.body.erro).toBe("Email inválido");


            } else
                if (bodyTeste.senha.length < 8) {

                    expect(resposta.status).toBe(400);

                    expect(resposta.body.erro).toBe("A senha deve ter ao menos 8 caracteres");
                    console.log("Validei senha errada");

                }

        expect(authServiceMock.autenticarUsuario).not.toHaveBeenCalled();

    });
});
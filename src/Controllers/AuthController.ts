import { Request, Response } from "express";
import { authService } from "../Services/AuthService.js";
import { IRegisterUserDto } from "../interfaces/index.js";

class AuthController {
  constructor(private service: typeof authService) {}

  /**
   * Lida com a requisição de registro.
   */
  public async registrar(req: Request, res: Response) {
    try {
    } catch (error: any) {
      // Se o serviço retornar um erro, o controller o captura e envia como uma má requisição.
      return res.status(400).json({ message: error.message });
    }
  }

  /**
   * Lida com a requisição de login.
   */
  public async login(req: Request, res: Response) {
    try {
    } catch (error: any) {
      return res.status(401).json({ message: error.message }); // 401 Unauthorized
    }
  }
}

// Exportamos uma instância única, injetando o serviço de autenticação.
export const authController = new AuthController(authService);

import { IRegisterUserDto } from "../interfaces";

class AuthService {
  constructor() {}

  /**
   * Lógica de registro de um novo usuário.
   */
  public registrar(dadosUsuario: IRegisterUserDto) {
    // 1. Verificar se o email recebido em 'dadosUsuario' já existe no 'mockDatabase'.
    //    - Se existir, deve retornar um erro (ex: `throw new Error("Email já cadastrado!")`).
    // 2. Se o email não existir, adicione o novo usuário ao 'mockDatabase'.
    //    - Lembre-se que o mockDatabase espera um 'id'. Você pode gerar um id simples.
    // 3. Retorne o usuário recém-criado (sem a senha, por segurança).

    console.log("Recebido no serviço de registro:", dadosUsuario);
    return { id: 2, nome: dadosUsuario.nome, email: dadosUsuario.email }; // Exemplo de retorno
  }

  /**
   * Lógica de login de um usuário.
   */
  public login(email: string, senha: string) {
    // 1. Encontrar um usuário no 'mockDatabase' cujo email seja igual ao recebido.
    // 2. Se nenhum usuário for encontrado, deve retornar um erro (ex: `throw new Error("Usuário não encontrado!")`).
    // 3. Se o usuário for encontrado, verifique se a 'senha' recebida é igual à senha do usuário no banco.
    // 4. Se a senha não bater, deve retornar um erro (ex: `throw new Error("Senha incorreta!")`).
    // 5. Se o email e a senha estiverem corretos, retorne uma mensagem de sucesso ou um token JWT (neste caso, uma string simples).

    console.log(`Tentativa de login com email: ${email} e senha: ${senha}`);

    // Simulação de sucesso
    if (email === "teste@email.com" && senha === "123") {
      return { token: "jwt_token_simulado_com_sucesso" };
    } else {
      throw new Error("Credenciais inválidas!");
    }
  }
}

// Exportamos uma instância única (Singleton) do serviço para ser usada em toda a aplicação.
export const authService = new AuthService();

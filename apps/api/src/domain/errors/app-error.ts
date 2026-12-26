/** Erro esperado da aplicação. As demais camadas o traduzem para HTTP. */
export class AppError extends Error {
  constructor(
    message: string,
    public readonly code: string,
  ) {
    super(message);
    this.name = new.target.name;
  }
}

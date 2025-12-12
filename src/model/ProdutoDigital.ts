import { Produto } from "./Produto";

export class ProdutoDigital extends Produto {

    constructor(
        idProduto: number,
        nomeProduto: string,
        precoProduto: number,
        qntProduto: number
    ) {
        super(idProduto, nomeProduto, precoProduto, qntProduto);
    }
}

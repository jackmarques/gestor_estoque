
// criando a classe produto e os atributos que podem conter nele
export abstract class Produto {

    private _idProduto: number;
    private _nomeProduto: string;
    private _precoProduto: number;
    private _qntProduto: number;

    constructor(idProduto: number, nomeProduto: string, precoProduto: number, qntProduto: number) {
        this._idProduto = idProduto;
        this._nomeProduto = nomeProduto;
        this._precoProduto = precoProduto;
        this._qntProduto = qntProduto;
    }

    public get idProduto() {
        return this._idProduto;
    }

    public set idProduto(idProduto: number) {
        this._idProduto = idProduto;
    }

    public get nomeProduto() {
        return this._nomeProduto;
    }

    public set nomeProduto(nomeProduto: string) {
        this._nomeProduto = nomeProduto;
    }
    public get precoProduto() {
        return this._precoProduto;
    }

    public set precoProduto(precoProduto: number) {
        this._precoProduto = precoProduto;
    }

    public get qntProduto() {
        return this._qntProduto;
    }

    public set qntProduto(qntProduto: number) {
        this._qntProduto = qntProduto;
    }

    public visualizar(): void{

        console.log("*****************************************************");
        console.log(`Dados do Produto:`);
        console.log("*****************************************************");
        console.log(`ID do Produto: ${this._idProduto} `);
        console.log(`Nome do Produto: ${this._nomeProduto} `);
        console.log(`Preço: R$ ${ this._precoProduto.toFixed(2) } `);
        console.log(`Quantidade em estoque: ${ this._qntProduto } `);

    }
}
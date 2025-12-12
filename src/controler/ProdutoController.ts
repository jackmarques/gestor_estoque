import { Produto } from "../model/Produto";
import { ProdutoRepository } from "../repository/ProdutoRepository";
import { colors } from "../util/Colors";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = new Array<Produto>();
    id: number = 0;

    procurarPorId(id: number): void {
        const produto = this.buscarNoArray(id);

        if (produto) {
            produto.visualizar();
        } else {
            console.log(`${colors.fg.red}Produto não encontrado!${colors.reset}`);
        }
    }
    listarTodos(): void {
        if (this.listaProdutos.length === 0) {
            console.log(`${colors.fg.red}Nenhum produto cadastrado.${colors.reset}`);
            return;
        }

        for(let produto of this.listaProdutos){
            produto.visualizar();
        };
    }
    cadastrar(produto: Produto): void {
        this.listaProdutos.push(produto);
        console.log(`${colors.fg.green} \nProduto: ${produto.nomeProduto} foi cadastrado com sucesso! ${colors.reset}`);
    }
    atualizar(produto: Produto): void {
        let buscarProduto = this.buscarNoArray(produto.idProduto);

        if(buscarProduto != null) {
            this.listaProdutos[this.listaProdutos.indexOf(buscarProduto)] = produto;
            console.log(`${colors.fg.green} \nO Produto foi atualizado com sucesso! ${colors.reset}`);
        } else {
            console.log(`${colors.fg.red} \nProduto não encontrado! ${colors.reset}`);           
        }

    }
    deletar(id: number): void {
    let buscarProduto = this.buscarNoArray(id);

        if(buscarProduto != null) {
            this.listaProdutos.splice(this.listaProdutos.indexOf(buscarProduto), 1);
            console.log(`${colors.fg.green} \nO Produto deletado com sucesso! ${colors.reset}`);
        } else {
            console.log(`${colors.fg.red} \nProduto não encontrad! ${colors.reset}`);           
        }
    }

       public gerarId(): number {
        return ++ this.id;
    }

    public buscarNoArray(id: number): Produto | null {
        for (let produto of this.listaProdutos) {
            if (produto.idProduto === id)
                return produto;
        }
        return null;
    }
    
}
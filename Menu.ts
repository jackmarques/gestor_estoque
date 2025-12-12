import input = require('readline-sync');
import { colors } from './src/util/Colors';
import { ProdutoController } from './src/controler/ProdutoController';
import { ProdutoDigital } from './src/model/ProdutoDigital';

export function main() {

    // Instância da Classe contaController();
    let produtos: ProdutoController = new ProdutoController();

    // Variavéis Auxiliares
    let opcao, precoProduto, qntProduto, id: number;
    let nomeProduto: string;

    let prod1: ProdutoDigital = new ProdutoDigital(produtos.gerarId(), 'Teclado Gamer', 1025, 5);
    produtos.cadastrar(prod1);

    let prod2: ProdutoDigital = new ProdutoDigital(produtos.gerarId(), 'Smartphone Xiaomi', 2360, 10);
    produtos.cadastrar(prod2);

    let prod3: ProdutoDigital = new ProdutoDigital(produtos.gerarId(), 'Smart Tv', 1049, 8);
    produtos.cadastrar(prod3);


    while (true) {

        console.log(colors.bg.black, colors.fg.blue);

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("           Sistema de Controle de Estoque            ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar produto                    ");
        console.log("            2 - Listar produtos                      ");
        console.log("            3 - Editar produto                       ");
        console.log("            4 - Excluir produto                      ");
        console.log("            0 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ",
            colors.reset);

        console.log("Entre com a opção desejada: ");
        opcao = input.questionInt("");

        if (opcao === 0) {
            console.log(colors.fg.greenstrong);
            console.log("\nSistema finalizado!");
            sobre();
            console.log(colors.reset, "");
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\nCADASTRAR NOVO PRODUTO\n");

                console.log('Nome do produto: ');
                nomeProduto = input.question("");

                console.log('Preço: ');
                precoProduto = input.questionInt("");

                console.log('Quantidade: ');
                qntProduto = input.questionInt("");

                const novoProduto = new ProdutoDigital(
                    produtos.gerarId(),
                    nomeProduto,
                    precoProduto,
                    qntProduto
                );

                produtos.cadastrar(novoProduto);
                keyPress();
                break;

            case 2:
                console.log("\nLISTA DE PRODUTOS EM ESTOQUE\n");
                produtos.listarTodos();

                keyPress();
                break;

            case 3:
                console.log("\nATUALIZAR DADOS DO PRODUTO\n");

                console.log("Código do produto: ");
                id = input.questionInt("");

                let produto = produtos.buscarNoArray(id);

                if (produto != null) {

                    console.log("Novo nome do produto: ");
                    produto.nomeProduto = input.question("");

                    console.log("Novo preço: ");
                    produto.precoProduto = input.questionInt("");

                    console.log("Nova quantidade: ");
                    produto.qntProduto = input.questionInt("");

                    produtos.atualizar(produto);

                } else {
                    console.log(`${colors.fg.red}Produto não encontrado!${colors.reset}`);
                }

                keyPress();
                break

            case 4:
                console.log("\nDELETAR PRODUTO\n");
                
                console.log("Digite o id do produto");
                id = input.questionInt("");
                produtos.deletar(id);

                keyPress()
                break;
        }
    }
}

main();

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto desenvolvido por: ");
    console.log("Jacqueline Cardeal - jacquelinecardeal@hotmail.com");
    console.log("https://github.com/jackmarques");
    console.log("*****************************************************");
}

export function keyPress(): void {
    console.log(colors.reset, "");
    console.log("\nPressione enter para continuar...");
    input.prompt();
}
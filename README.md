# Dengofit

Aplicativo estático de treinos em HTML/CSS/JavaScript, versão 1.0.3.

## Publicar no GitHub Pages

1. Crie um repositório chamado dengofit. No GitHub Free, escolha público.
2. Extraia o ZIP de publicação.
3. No repositório, use Add file > Upload files.
4. Envie os ARQUIVOS extraídos diretamente para a raiz do repositório,
   incluindo index.html, .nojekyll e os quatro PNGs. Não envie somente o ZIP
   ou a página que gera o pacote.
5. Confirme o upload com Commit changes.
6. Abra Settings > Pages.
7. Em Source, selecione Deploy from a branch.
8. Escolha main e /(root); clique em Save.
9. Aguarde a publicação e abra o endereço indicado na página Pages.
10. Mantenha Enforce HTTPS ativado.

Exemplo de endereço, para um repositório chamado dengofit:
https://SEU-USUARIO.github.io/dengofit/

index.html apenas encaminha para Dengofit.html; mantenha os dois nomes.
O manifest e o service worker usam caminhos relativos compatíveis com
o subdiretório do repositório.

## Instalar no celular

Android: abra o site no Chrome e use o menu de instalação.
iPhone: Safari > Compartilhar > Adicionar à Tela de Início.

## Dados

Os registros permanecem no navegador de cada dispositivo.
A chave é dengofit.v1 e o formato de backup continua version: 1.
Para transferir registros, use Exportar dados e Importar cópia no perfil.

## Atualizações

Envie novamente os arquivos alterados para o mesmo repositório.
Aumente VERSION em sw.js quando alterar arquivos do app shell.
Feche as abas antigas e reabra o app para ativar o novo cache.

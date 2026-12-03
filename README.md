# Plataforma MAR · Mulheres da Amazônia em Rede

Plataforma das trilhas formativas em vídeo do projeto Mulheres da Amazônia em Rede (Programa Porto Velho, Capital Regenerativa). Site estático, sem instalação e sem etapa de compilação, publicado no GitHub Pages. O registro das aulas assistidas fica numa planilha Google.

## O que tem em cada arquivo

```
index.html              o site inteiro (não precisa editar, exceto o endereço da prévia; ver passo 4)
conteudo.js             trilhas, aulas, links do YouTube, Instagram e endereço da planilha (editar aqui)
manifest.webmanifest    permite instalar o site como aplicativo no celular
sw.js                   complemento da instalação como aplicativo
.nojekyll               faz o GitHub publicar os arquivos como estão
assets/                 logos, ícones e imagem de prévia (não alterar)
apps-script/            código da planilha e modelo da lista de participantes (não é usado pelo site)
```

## 1. Criar a organização e o repositório

1. Entre no GitHub com a conta institucional.
2. No canto superior direito, clique na sua foto > Your organizations > New organization > plano Free. Use um nome curto, que vai aparecer no endereço (ex.: `mulheresemrede`).
3. Dentro da organização, crie um repositório público chamado `plataforma-mar`.
4. Clique em "uploading an existing file", arraste todos os arquivos e pastas deste pacote (inclusive o `.nojekyll`) e confirme em "Commit changes".

Se o seu computador esconder o `.nojekyll`, crie-o pelo GitHub: Add file > Create new file, nome `.nojekyll`, conteúdo vazio.

## 2. Publicar

1. No repositório, abra Settings > Pages.
2. Em "Source" escolha "Deploy from a branch", branch `main`, pasta `/ (root)` e clique em Save.
3. Em alguns minutos o site fica em `https://NOME-DA-ORGANIZACAO.github.io/plataforma-mar/`.

## 3. Ligar a planilha de registros

1. Com a conta Google do projeto, crie uma planilha com a aba **Participantes** e o cabeçalho `id | nome | ativo` (modelo em `apps-script/participantes-modelo.csv`). Uma linha por participante, com o nome completo igual ao da inscrição; em "ativo", `sim`.
2. Na planilha: Extensões > Apps Script. Apague o conteúdo e cole o arquivo `apps-script/Codigo.gs`.
3. Implantar > Nova implantação > tipo "App da Web". Executar como: Eu. Quem pode acessar: Qualquer pessoa. Autorize quando pedir.
4. Copie o endereço que termina em `/exec` e cole em `registro.endpoint` no `conteudo.js` (pelo GitHub: abra o arquivo, clique no lápis, edite e salve em "Commit changes").
5. A aba **Registros** é criada sozinha no primeiro acesso. Cada entrada com nome é uma linha; cada vez que um vídeo é aberto é uma linha, atualizada até o fim.

Ao alterar o `Codigo.gs` no futuro, use Implantar > Gerenciar implantações > editar > Nova versão, para o endereço continuar o mesmo.

## 4. Prévia no WhatsApp

No `index.html`, troque as duas ocorrências de `ENDERECO-DO-SITE` pelo endereço publicado, sem `https://` (ex.: `mulheresemrede.github.io/plataforma-mar`).

## 5. Cadastrar conteúdo (no `conteudo.js`)

**Aula:**
```js
{ titulo: "Nome da aula", youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX", duracao: "8 min",
  descricao: "Texto da aula. Linha em branco separa parágrafos.", desafio: "", proxima: "", material: "" }
```
Campos opcionais: `aviso` (alerta antes do vídeo), `ajuda` (contatos de apoio em destaque), `material` (PDF na pasta `materiais/`).
O vídeo precisa estar Público ou Não listado, com incorporação permitida no YouTube Studio.

**Trilha:** `titulo`, `descricao`, `playlist` (link da playlist) e a lista `aulas`. Trilha sem aulas aparece como "Em breve" e não abre.

**Instagram das participantes:** em `participantes`, até 50 itens, na ordem em que devem aparecer:
```js
{ nome: "Nome ou negócio", instagram: "https://www.instagram.com/p/CODIGO/" }
```
Sem post no Instagram, use uma imagem: `{ nome: "...", imagem: "midias/arquivo.jpg" }`.
`instagram.perfil` recebe o link do perfil do projeto (aparece o botão "Seguir").

## Como o registro funciona

- Ao abrir uma trilha, a participante digita o nome completo; ele é conferido na aba Participantes (maiúsculas, acentos e espaços extras não importam).
- A aula conta como assistida quando a soma de tudo o que ela viu daquele vídeo, em uma ou mais aberturas, chega a 90% e inclui o final.
- Cada linha registra: participante, trilha, aula, início e última atualização, segundos e trechos assistidos, porcentagem nesta abertura e somando aberturas, se chegou ao fim, pausas, saltos, velocidade máxima, linha do tempo, tempo na página, data e hora do aparelho e da planilha, fuso, aparelho, navegador, tela, conexão e localização (só se ela autorizar).
- Se ela assistir pelo link direto do YouTube, a aula não é registrada.

## Testar sem a planilha

Deixe `endpoint` vazio e coloque nomes em `demoNomes` (ex.: `["Maria Teste"]`). Aparece o botão "Simular vídeo". Nesse modo nada é enviado; tudo fica no navegador. Volte `demoNomes` para `[]` antes de divulgar.

## Entrega ao final do projeto (contrato, cláusula 3.4)

Adicione a pessoa indicada pelo Grupo Titular dos Ativos como Owner da organização no GitHub (People > Invite member > Owner) e como editora da planilha e do Apps Script na conta Google.

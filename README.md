<div align="center">

<img src="juntae-social29.jpg" width="800" alt="Juntaê">

**14 minijogos para celular • Um celular • Juntos • À distância**

[![Jogar agora](https://img.shields.io/badge/▶_JOGAR_AGORA-ffca22?style=for-the-badge&labelColor=133474)](https://juntaeplay.github.io/) [![Regras](https://img.shields.io/badge/Manual_de_regras-1659ce?style=for-the-badge)](https://juntaeplay.github.io/documentos/manual.pdf)

</div>

## Escolha como jogar

Passe um celular entre os amigos ou crie uma sala para cada pessoa usar o próprio aparelho. Para jogar de longe, escolha **À distância**. Para mostrar a partida em outra tela, abra **Configurações → Modo TV**.

## Qual vai ser o primeiro?

| Jogo | Como funciona |
|---|---|
| Verdade ou Desafio | Escolha o nível e responda ou cumpra um desafio. |
| Quem Sou Eu? | Segure o celular na testa e tente reconhecer o personagem. |
| Impostor | Dê pistas sem entregar a palavra e vote em quem está disfarçando. |
| 5 Segundos | Diga três exemplos antes de acabar o tempo. |
| Mímica | Faça sua equipe acertar sem usar a voz. |
| Stop / Adedonha | Preencha as categorias com a letra sorteada. |
| Bomba Relógio | Responda e passe a vez antes da explosão. |
| Roleta Russa de Cartas | Vire uma carta e torça para escapar da bomba. |
| Memória Insana | Repita as cores na ordem certa. |
| Cronômetro Cego | Pare a contagem o mais perto possível do alvo. |
| Palavra Relâmpago | Encontre uma palavra nova na categoria da vez. |
| Desenho Maluco | Transforme a palavra em desenho para o grupo adivinhar. |
| Batalha de Emojis | Decifre os emojis antes que o tempo acabe. |
| Quiz da Amizade | Leia cada frase, vote e descubra quem escreveu. |

## Desenvolvimento

- `assets/` reúne artes, fontes e efeitos. A imagem social permanece na raiz para preservar os compartilhamentos.
- `css/` contém os estilos. `js/app.js` inicia o jogo. Os módulos ficam em `js/minigames`, `js/online`, `js/perfil`, `js/configuracoes` e `js/vendor`.
- `documentos/` guarda o manual e `testes/` reúne as verificações.

Com Node.js 22 e Python 3, execute na raiz:

```sh
python3 testes/verificar.py
node testes/check-juntae.cjs
python3 -m http.server 8080 --bind 127.0.0.1
```

Abra http://127.0.0.1:8080. Use um projeto Supabase de teste para experimentar salas. A configuração pública aponta para o serviço oficial.

Crie uma branch `feature/nome` a partir de `develop`. Para correções urgentes, use `hotfix/nome` a partir de `main`. Revise a proposta, confira os testes e valide no celular antes de publicar em `main`. Incorpore as correções também em `develop`. Nunca envie senhas, chaves privadas ou dados de jogadores.

[Histórico de versões](CHANGELOG.md) · [Código e alterações](https://github.com/juntaeplay/juntaeplay.github.io/commits/main/)

# Luz Viva — medidor de agitação com laser

Aplicativo web para uso escolar que mede a movimentação de amostras (fermento, esmalte secando, água com leite etc.) a partir de vídeos de um laser verde gravados com o celular, usando a técnica de biospeckle (speckle dinâmico).

## Como usar

Abra o site no navegador do celular (Chrome ou Safari). Meça primeiro uma **referência** (algo parado) e depois as amostras, de um destes jeitos:

- **Medir com a câmera (ao vivo):** o app abre a câmera traseira, tenta travar brilho, foco e cor (quando o celular permite) e mostra quatro medidores antes da medida: luz, branco demais, pontinhos e "tudo firme?". Quando o celular permite, aparecem controles de brilho e zoom.
- **Escolher da galeria:** para vídeos já gravados com o app da câmera.

No fim da aba de resultados, **Gerar relatório** abre uma página separada (`relatorio.html`) onde o grupo escreve identificação, pergunta, hipótese e conclusão; o app completa com a tabela, os gráficos, os palpites e a qualidade das gravações. O relatório sai em PDF para baixar, imprimir ou compartilhar (WhatsApp, e-mail).

Tudo é calculado no próprio aparelho: nenhum vídeo é enviado para a internet. Depois de aberto uma vez com internet, o site fica guardado e **funciona sem rede**. Em aparelhos mais simples, o app usa uma área menor e lê o vídeo mais devagar.

## O que o app calcula

- **Nota de movimentação (0–100):** classificada em zero (< 5), pouca (5–15), média (15–45) e alta (≥ 45) movimentação (limites provisórios); média do método de Fujii, |Iₖ − Iₖ₊₁| / (Iₖ + Iₖ₊₁), sobre a área marcada.
- **Mapa de movimentação:** o mesmo cálculo, pixel a pixel.
- **Imagens para baixar:** resultado, mapa, fita do tempo, gráfico no vídeo, evolução nos minutos e comparação, com o nome da amostra.
- **Fita do tempo (THSP), momento de inércia e média das diferenças absolutas:** na seção "Para o professor".

## Bibliotecas

- [jsPDF](https://github.com/parallax/jsPDF) 2.5.2 (licença MIT), em `vendor/`, para gerar o PDF do relatório.

## Referências

- Fujii, H. et al. *Evaluation of blood flow by laser speckle image sensing. Part 1*. Applied Optics 26(24), 5321–5325 (1987). DOI 10.1364/AO.26.005321
- Zdunek, A. et al. *The biospeckle method for the investigation of agricultural crops: A review*. Optics and Lasers in Engineering 52, 276–285 (2014). DOI 10.1016/j.optlaseng.2013.06.017
- Braga, R. A. et al. *Dynamic laser speckle analyzed considering inhomogeneities in the biological sample*. J. Biomed. Opt. 22(4), 045010 (2017).

Versão beta. Produto educacional em desenvolvimento no Mestrado Nacional Profissional em Ensino de Física (MNPEF/PROFIS).

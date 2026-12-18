# Solana Nesting (programa de escritorio)

Nesting de chapas, pedido de piezas y registro de cortes para el pantógrafo. Funciona **sin internet**.

## Cómo se instala (una sola vez)
1. Entrá a la pestaña **Releases** de este repositorio y bajá `Solana Nesting Setup X.Y.Z.exe` de la última versión.
2. Ejecutalo. Windows puede avisar “protegió su PC” (el programa no está firmado): **Más información → Ejecutar de todas formas**.
3. Se crea el acceso directo **Solana Nesting** en el escritorio.

## Dónde quedan los datos
`Documentos\Solana Nesting\registro.json` (con copia `.bak`). Las actualizaciones **nunca** lo tocan.
Para llevarlo a otra PC: copiá ese archivo a la misma carpeta de la otra PC.

## Actualizaciones
Cada vez que se abre el programa con internet, busca una versión nueva. Si hay, la baja y pregunta
“Reiniciar y actualizar”: se instala reemplazando los archivos viejos. Sin internet sigue usando la versión instalada.

## Para quien mantiene el código
- `app/index.html` es todo el programa. Cada push a `main` compila el instalador de Windows en GitHub Actions
  y lo publica como una versión nueva (1.0.N) en Releases.
- `scripts/prepare.js` copia pdf.js y pdf-lib a `app/lib` y saca los enlaces a internet del HTML.

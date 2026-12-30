# Fotos para la web de Cabra Austral

Mientras no subas una foto, la web muestra un recuadro con la indicación de qué va ahí.
Cuando subas el archivo **con el nombre exacto** a la carpeta indicada, aparece solo en la próxima publicación.
No hace falta tocar el código.

## Antes de sacar

- **Luz:** natural, de ventana, de costado. Sin flash. Mejor a media mañana.
- **Celular:** cámara normal (1x), no la gran angular, salvo la fachada.
- **Proporción:** configurá la cámara en la proporción indicada o recortá después. Siempre derechas, con el horizonte recto.
- **Exportar:** JPG, lado largo de 2400 px, calidad 80 (cada foto debería pesar menos de 1 MB). La web las optimiza igual.
- **Nombres:** en minúscula, sin espacios ni tildes, tal cual figuran abajo. Sirven .jpg, .png o .webp.

## Lista

### Carpeta `public/fotos/`

| Archivo | Proporción | Qué sacar | Estado |
|---|---|---|---|
| `portada-vertical.jpg` | vertical | El salón con la barra (celular). | ✅ |
| `portada-horizontal.jpg` | 3:2 horizontal | El salón, con el celular acostado (computadora). | ✅ provisoria: conviene una toma horizontal real |
| `cafe-servido.jpg` | 4:5 vertical | Promos: algo servido con café. | ✅ |
| `fachada.jpg` | 3:2 horizontal | El frente del local con el cartel, de día, desde la vereda de enfrente. | falta |
| `menu-1.jpg` … `menu-6.jpg` | 4:5 vertical | Cinta de fotos del menú: comida. | ✅ |
| `menu-7.jpg` | 4:5 vertical | Alfajores cortados al medio, que se vea el relleno. | falta |
| `menu-8.jpg` | 4:5 vertical | Un licuado o frapuccino en vaso, con luz de ventana. | falta |
| `local-1.jpg` | 4:5 vertical | Momentos: la barra con alguien preparando un café. | falta |
| `local-2.jpg` | 4:5 vertical | Momentos: manos armando medialunas o alfajores. | falta |
| `local-3.jpg` | 4:5 vertical | Momentos: gente conversando en una mesa (de espaldas o de costado). | falta |
| `local-4.jpg` | 4:5 vertical | Momentos: el estante de mates bajo el arco de ladrillo. | falta |
| `local-5.jpg` | 4:5 vertical | Momentos: leche sirviéndose en la taza, de cerca. | falta |
| `local-6.jpg` | 4:5 vertical | Momentos: la vereda o la calle frente al local. | falta |

Los pies de foto se cambian en `src/data/menu-fotos.ts` (cinta del menú) y `src/data/momentos.ts` (Momentos).
La sección Momentos aparece sola en cuanto subas al menos una foto `local-…`.

### Carpeta `public/fotos/sur-mates/` (mates, bombillas y accesorios de Sur Mates)

La página `/sur-mates` muestra **lo que está a la venta en el POS** (categorías Mate y Bombillas, con stock). Mientras una pieza no tenga foto, se ve el mate del sello sobre un color de la marca.

Una foto por pieza, **4:5 vertical**, sobre fondo celeste o crema liso, con la misma luz y a la misma distancia, para que la grilla se vea pareja. El nombre del archivo es el nombre del producto en el POS, en minúscula, sin tildes y con guiones:

| Producto en el POS | Archivo |
|---|---|
| Torpedo cuero avejentado | `torpedo-cuero-avejentado.jpg` |
| Imperial cuero avejentado virola cincelada alpaca | `imperial-cuero-avejentado-virola-cincelada-alpaca.jpg` |
| Torpedo joyero cuero liso o croco | `torpedo-joyero-cuero-liso-o-croco.jpg` |
| Bolso estilo tote bags | `bolso-estilo-tote-bags.jpg` |
| Imperial con base | `imperial-con-base.jpg` |
| Mate sol de mayo | `mate-sol-de-mayo.jpg` |
| Mate yuyero | `mate-yuyero.jpg` |
| Peluche de mate | `peluche-de-mate.jpg` |
| Torpedo con base | `torpedo-con-base.jpg` |
| Yerbera grabada | `yerbera-grabada.jpg` |
| Miel de abejas | `miel-de-abejas.jpg` |
| Camionero dia de la madre | `camionero-dia-de-la-madre.jpg` |
| Canasta premium | `canasta-premium.jpg` |
| Imperial calabaza | `imperial-calabaza.jpg` |
| Mate galleta | `mate-galleta.jpg` |
| Mate mariposas algarrobo | `mate-mariposas-algarrobo.jpg` |
| Mate sol de mayo y grabado de algarrobo | `mate-sol-de-mayo-y-grabado-de-algarrobo.jpg` |
| Porta mate de cuero | `porta-mate-de-cuero.jpg` |
| Ranchero de algarrobo | `ranchero-de-algarrobo.jpg` |
| Torpedo cincelado en LACRE | `torpedo-cincelado-en-lacre.jpg` |
| Torpedo cuero croco | `torpedo-cuero-croco.jpg` |
| Yerberos | `yerberos.jpg` |
| Bombillon alpaca y bronce | `bombillon-alpaca-y-bronce.jpg` |
| Pico de loro espiralada | `pico-de-loro-espiralada.jpg` |
| Pico de loro cincelada | `pico-de-loro-cincelada.jpg` |
| Bombilla de acero inox | `bombilla-de-acero-inox.jpg` |
| PDL pico de bronce | `pdl-pico-de-bronce.jpg` |

Si cargás un producto nuevo en el POS, su foto se llama igual: «Mate imperial de algarrobo» → `mate-imperial-de-algarrobo.jpg`. Si le cambiás el nombre en el POS, cambiale también el nombre a la foto.

### Carpeta `public/fotos/misty-mugs/` (tazas de Misty Mugs)

Igual que los mates: una foto 4:5 vertical por taza, con el nombre de la taza en el POS en minúscula, sin tildes y con guiones. «Taza esfera Gato siamés» → `taza-esfera-gato-siames.jpg`.

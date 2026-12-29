type CutoutPin = {
  name: string;
  x: number;
  y: number;
  similarProductId?: string;
};

export type CutoutLook = {
  slug: string;
  title: string;
  description: string;
  width: number;
  height: number;
  pins: CutoutPin[];
  // Layout coordinates in a 400-unit wide studio photograph.
  studio?: {
    left: number;
    top: number;
    photoHeight: number;
    outline: string;
    contacts: [x: number, y: number, radius: number][];
  };
};

export const cutoutLooks: Record<"Men" | "Women", CutoutLook[]> = {
  Men: [
    {
      slug: "cutout-men-1", title: "Lean Back", width: 161, height: 394,
      description: "A black hoodie layered over a white tee with khaki cargos.",
      studio: {
        left: 115, top: 96, photoHeight: 600,
        contacts: [[193, 488, 22], [231, 443, 14]],
        outline: `M210 109Q218 94 242 97Q264 102 258 127L254 130L254 149L257 155
          Q282 169 272 181L260 195L244 225L239 230L229 232L217 242L210 251L205 278L201 283
          L205 291Q215 294 202 320L192 332L189 329L194 324L185 323L181 313L176 318L175 329
          L185 339L208 376L217 382L218 388L225 388L227 394L249 399Q250 408 237 438L228 442
          L225 440Q227 451 206 481Q197 493 180 486Q174 478 184 470L176 468L171 456L149 435
          L124 391L118 367L119 356L116 355L125 316L136 282L134 282L144 254Q129 246 147 234
          Q132 216 162 210L175 189L190 167Q184 113 194 116L211 114Z
          M173 393L188 415L201 425L209 437L218 438L222 429L211 431L191 415Z`,
      },
      pins: [
        { name: "Black hoodie", x: 59, y: 31, similarProductId: "heavy-hoodie" },
        { name: "Khaki cargo trousers", x: 26, y: 68, similarProductId: "stone-cargo" },
      ],
    },
    {
      slug: "cutout-men-2", title: "Blue Sky", width: 386, height: 517,
      description: "A white hoodie with sky blue jeans and two-tone sneakers.",
      studio: {
        left: 5, top: 68, photoHeight: 600,
        contacts: [[147, 583, 25], [212, 551, 23]],
        outline: `M187 104Q185 70 212 69Q238 68 240 101L244 108L241 122L243 134Q257 142 257 152
          Q296 177 293 201L303 235L322 253L348 266L364 258L373 249L375 252L369 265L376 275
          L390 280L389 283L376 282L378 289L370 294L359 295L355 291L349 291L345 286L324 288
          L292 277L266 253L258 286L254 303L260 323L263 353L257 373L258 408L249 441L233 492
          L223 498L217 513L226 534Q227 556 201 549L195 542L190 514L186 515L189 488L195 486
          L191 477L200 468L207 429L199 411L192 361L184 396L178 462L178 485L171 490L177 494
          L178 500L174 504L180 549L166 558Q153 591 131 580Q127 572 141 545L143 517L133 507
          L137 499Q124 490 129 445L123 442L127 365L125 349L129 328L126 325L138 308L141 286
          L134 277L135 252L143 214L110 241L75 252L73 256L51 258L44 264L39 266L43 273L36 273
          L29 269L24 271L20 265L24 251L7 256L8 252L33 237L27 224L32 224L49 232L52 227L65 228
          L86 213L100 208L127 164Q143 143 167 139L186 113Z`,
      },
      pins: [
        { name: "White pullover hoodie", x: 51, y: 29, similarProductId: "heavy-hoodie" },
        { name: "Sky blue jeans", x: 57, y: 64, similarProductId: "washed-straight-jean" },
        { name: "Blue and white sneakers", x: 37, y: 96, similarProductId: "court-sneaker" },
      ],
    },
    {
      slug: "double-denim", title: "Double Denim", width: 341, height: 916,
      description: "A blue denim jacket and matching wide jeans with a shirt and tie.",
      pins: [
        { name: "Blue denim jacket", x: 34, y: 30, similarProductId: "denim-set" },
        { name: "Wide-leg blue jeans", x: 64, y: 66, similarProductId: "washed-straight-jean" },
      ],
    },
    {
      slug: "white-tee", title: "Weekend Uniform", width: 311, height: 1011,
      description: "A white T-shirt, faded blue jeans and a cap.",
      pins: [
        { name: "White crewneck tee", x: 48, y: 29, similarProductId: "heavy-jersey-tee" },
        { name: "Faded blue jeans", x: 62, y: 67, similarProductId: "washed-straight-jean" },
      ],
    },
    {
      slug: "track-day", title: "Track Day", width: 321, height: 991,
      description: "A striped sports shirt with loose grey trousers and white sneakers.",
      pins: [
        { name: "Striped football jersey", x: 48, y: 28 },
        { name: "Wide grey trousers", x: 63, y: 65, similarProductId: "straight-trouser" },
        { name: "White sneakers", x: 65, y: 95, similarProductId: "court-sneaker" },
      ],
    },
    {
      slug: "charcoal-layers", title: "After Class", width: 399, height: 1230,
      description: "A charcoal crewneck over a white collar with washed black jeans.",
      pins: [
        { name: "Charcoal crewneck", x: 49, y: 29, similarProductId: "loopback-sweatshirt" },
        { name: "Washed black jeans", x: 67, y: 65, similarProductId: "washed-black-jean" },
      ],
    },
  ],
  Women: [
    {
      slug: "cutout-women-1", title: "Earth Tones", width: 166, height: 552,
      description: "A sand crop top with camouflage cargo trousers.",
      studio: {
        left: 129, top: 36, photoHeight: 710, contacts: [[191, 586, 14]],
        outline: `M201 43L209 36L220 45L215 60L220 76L208 81L201 84L188 105L206 133
          Q217 81 251 102Q261 108 264 151L277 202L294 216L278 211L280 223L270 211L273 229
          L263 217L258 240L254 218L257 248Q238 227 245 200L231 223L219 244L210 249L204 266
          L212 291Q220 320 196 363L185 408L191 432L189 445L196 483L202 492L197 497L205 500
          L210 493Q217 493 214 512Q220 515 198 578Q191 596 185 582L179 561L175 561L157 529
          Q136 521 137 469L139 467L136 449L131 448L130 395L133 386L136 385L135 350L139 312
          L144 308L143 281L149 269L154 264Q169 232 167 215Q167 197 197 178Q173 148 165 105
          L165 98L180 77L193 55L207 44Z`,
      },
      pins: [
        { name: "Sand crop top", x: 43, y: 32 },
        { name: "Camouflage cargos", x: 26, y: 62, similarProductId: "stone-cargo" },
      ],
    },
    {
      slug: "cutout-women-2", title: "Red Shift", width: 132, height: 399,
      description: "A white T-shirt with bright red trousers and grey trainers.",
      studio: {
        left: 112, top: 90, photoHeight: 533,
        contacts: [[188, 476, 17], [232, 486, 15]],
        outline: `M159 154Q163 90 184 91Q212 85 212 163L221 172L232 204L228 205L236 255
          L242 316L239 327L227 334L231 327L235 322L234 307L232 323L228 324L233 295L229 281
          L229 300L210 374L228 441L226 445Q239 444 240 464Q249 480 228 487L222 479L218 449
          L212 450L201 428L191 433L190 439L198 462Q199 480 181 475L175 451L177 440L181 436
          L179 430L184 384L154 310L138 283Q112 240 114 229L125 194L136 165Z
          M142 196L128 233L146 275L153 277L149 264L148 211Z
          M215 207L214 228L220 247L228 273L223 245L218 225Z`,
      },
      pins: [
        { name: "White crewneck tee", x: 50, y: 30, similarProductId: "core-tee" },
        { name: "Red trousers", x: 63, y: 57 },
        { name: "Grey trainers", x: 58, y: 93, similarProductId: "court-sneaker" },
      ],
    },
    {
      slug: "graphic-denim", title: "Off Duty", width: 377, height: 1027,
      description: "A white graphic top with faded baggy jeans and white sneakers.",
      pins: [
        { name: "Cropped graphic top", x: 56, y: 25, similarProductId: "boxy-graphic-tee-w" },
        { name: "Faded baggy jeans", x: 36, y: 64, similarProductId: "indigo-straight-jean" },
      ],
    },
    {
      slug: "grey-studio", title: "Studio Grey", width: 388, height: 1209,
      description: "A grey knit vest with wide pleated charcoal trousers.",
      pins: [
        { name: "Grey knit vest", x: 58, y: 28 },
        { name: "Pleated charcoal trousers", x: 67, y: 65, similarProductId: "straight-trouser" },
      ],
    },
    {
      slug: "black-layers", title: "City Layers", width: 321, height: 1156,
      description: "A black zip hoodie over a white tee and black wide-leg pants.",
      pins: [
        { name: "Black zip hoodie", x: 20, y: 26, similarProductId: "zip-hoodie" },
        { name: "Black trousers", x: 62, y: 68, similarProductId: "straight-trouser" },
      ],
    },
    {
      slug: "pink-shirt", title: "Club Tie", width: 434, height: 1250,
      description: "A pink shirt and striped tie with brown cargo trousers.",
      pins: [
        { name: "Pink striped shirt", x: 66, y: 28, similarProductId: "poplin-camp-shirt" },
        { name: "Brown cargo trousers", x: 65, y: 66, similarProductId: "stone-cargo" },
      ],
    },
    {
      slug: "bermuda-shorts", title: "Long Weekend", width: 502, height: 1250,
      description: "A white blouse and black tie with long dark shorts and a shoulder bag.",
      pins: [
        { name: "White tie-front blouse", x: 65, y: 29, similarProductId: "poplin-camp-shirt" },
        { name: "Olive shoulder bag", x: 15, y: 47, similarProductId: "night-bag" },
        { name: "Long denim shorts", x: 63, y: 60 },
      ],
    },
  ],
};

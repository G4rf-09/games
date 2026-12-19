const PRODUCTOS_BASE = [
  { id: "lanzaguisantes", nombre: "Peluche Lanzaguisantes", categoria: "Juguetes", plataforma: "Exclusivo", precio: 9999, stock: 1, imagen: "img/peluche-lanzaguisantes.png", descripcion: "Pieza única de colección. El único Lanzaguisantes de peluche de la tienda.", nuevo: true, protegido: true },

  { id: "switch-2", nombre: "Nintendo Switch 2", categoria: "Consolas", plataforma: "Nintendo", precio: 4200, stock: 5, imagen: "img/switch-2.png", descripcion: "La nueva consola de Nintendo con pantalla de 7,9 pulgadas y Joy-Con 2 magnéticos.", nuevo: true },
  { id: "switch-oled", nombre: "Nintendo Switch OLED", categoria: "Consolas", plataforma: "Nintendo", precio: 3100, stock: 6, imagen: "img/switch-oled.png", descripcion: "Pantalla OLED de 7 pulgadas, base con puerto LAN y 64 GB de almacenamiento." },
  { id: "switch-lite", nombre: "Nintendo Switch Lite", categoria: "Consolas", plataforma: "Nintendo", precio: 1750, stock: 8, imagen: "img/switch-lite.png", descripcion: "Versión portátil, compacta y ligera de Nintendo Switch." },
  { id: "new-3ds-xl", nombre: "New Nintendo 3DS XL", categoria: "Consolas", plataforma: "Nintendo", precio: 1600, stock: 3, imagen: "img/new-3ds-xl.png", descripcion: "Consola portátil con efecto 3D sin lentes y pantalla grande." },
  { id: "ps5", nombre: "PlayStation 5", categoria: "Consolas", plataforma: "PlayStation", precio: 4500, stock: 4, imagen: "img/ps5.png", descripcion: "Consola de Sony con SSD ultrarrápido y control DualSense incluido.", nuevo: true },
  { id: "ps4", nombre: "PlayStation 4", categoria: "Consolas", plataforma: "PlayStation", precio: 2400, stock: 5, imagen: "img/ps4.png", descripcion: "Consola de Sony con control DualShock 4 incluido." },
  { id: "ps-vita", nombre: "PlayStation Vita", categoria: "Consolas", plataforma: "PlayStation", precio: 1300, stock: 2, imagen: "img/ps-vita.png", descripcion: "Consola portátil con pantalla táctil y panel trasero." },
  { id: "psp-3000", nombre: "PSP 3000", categoria: "Consolas", plataforma: "PlayStation", precio: 750, stock: 3, imagen: "img/psp-3000.png", descripcion: "Clásica consola portátil de Sony con juegos en UMD." },

  { id: "joycon-2", nombre: "Joy-Con 2 (par)", categoria: "Controles", plataforma: "Nintendo", precio: 650, stock: 6, imagen: "img/joycon-2.png", descripcion: "Controles para Nintendo Switch 2 con conexión magnética y función de mouse.", nuevo: true },
  { id: "joycon", nombre: "Joy-Con (par)", categoria: "Controles", plataforma: "Nintendo", precio: 560, stock: 7, imagen: "img/joycon.png", descripcion: "Par de controles Joy-Con para Nintendo Switch." },
  { id: "pro-controller", nombre: "Control Pro de Nintendo Switch", categoria: "Controles", plataforma: "Nintendo", precio: 520, stock: 5, imagen: "img/pro-controller.png", descripcion: "Control inalámbrico con vibración HD, giroscopio y NFC para amiibo." },
  { id: "gamecube-smash", nombre: "Control GameCube edición Smash", categoria: "Controles", plataforma: "Nintendo", precio: 380, stock: 4, imagen: "img/gamecube-smash.png", descripcion: "Control clásico de GameCube, ideal para Super Smash Bros. Ultimate." },
  { id: "dualsense", nombre: "Control DualSense", categoria: "Controles", plataforma: "PlayStation", precio: 550, stock: 8, imagen: "img/dualsense.png", descripcion: "Control de PS5 con retroalimentación háptica y gatillos adaptativos.", nuevo: true },
  { id: "dualshock-4", nombre: "Control DualShock 4", categoria: "Controles", plataforma: "PlayStation", precio: 380, stock: 6, imagen: "img/dualshock-4.png", descripcion: "Control inalámbrico de PS4 con panel táctil y barra de luz." },
  { id: "wii-remote", nombre: "Wii Remote", categoria: "Controles", plataforma: "Nintendo", precio: 220, stock: 4, imagen: "img/wii-remote.png", descripcion: "Control de movimiento de Wii y Wii U." },

  { id: "grip-joycon", nombre: "Grip de carga para Joy-Con", categoria: "Accesorios", plataforma: "Nintendo", precio: 210, stock: 5, imagen: "img/grip-joycon.png", descripcion: "Une tus Joy-Con en un solo control y cárgalos mientras juegas." },
  { id: "wii-wheel", nombre: "Volante Wii Wheel", categoria: "Accesorios", plataforma: "Nintendo", precio: 90, stock: 6, imagen: "img/wii-wheel.png", descripcion: "Volante para el Wii Remote, perfecto para juegos de carreras." },
  { id: "ps-vr", nombre: "PlayStation VR", categoria: "Accesorios", plataforma: "PlayStation", precio: 1800, stock: 2, imagen: "img/ps-vr.png", descripcion: "Casco de realidad virtual para PlayStation 4." },
  { id: "ps4-camara", nombre: "Cámara PlayStation", categoria: "Accesorios", plataforma: "PlayStation", precio: 350, stock: 3, imagen: "img/ps4-camara.png", descripcion: "Cámara para PS4, necesaria para usar PlayStation VR." },
  { id: "ps-move", nombre: "Control PlayStation Move", categoria: "Accesorios", plataforma: "PlayStation", precio: 200, stock: 3, imagen: "img/ps-move.png", descripcion: "Control de movimiento para PlayStation VR y juegos compatibles." },

  { id: "game-watch", nombre: "Game & Watch: Mario Bros.", categoria: "Juguetes", plataforma: "Nintendo", precio: 450, stock: 3, imagen: "img/game-watch.png", descripcion: "Clásica maquinita de doble pantalla de Nintendo." },

  { id: "mario-kart-world", nombre: "Mario Kart World", categoria: "Videojuegos", plataforma: "Nintendo", precio: 560, stock: 6, imagen: "img/mario-kart-world.svg", descripcion: "Juego físico para Nintendo Switch 2.", nuevo: true },
  { id: "donkey-kong-bananza", nombre: "Donkey Kong Bananza", categoria: "Videojuegos", plataforma: "Nintendo", precio: 490, stock: 4, imagen: "img/donkey-kong-bananza.svg", descripcion: "Juego físico para Nintendo Switch 2.", nuevo: true },
  { id: "zelda-totk", nombre: "The Legend of Zelda: Tears of the Kingdom", categoria: "Videojuegos", plataforma: "Nintendo", precio: 480, stock: 3, imagen: "img/zelda-totk.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "smash-ultimate", nombre: "Super Smash Bros. Ultimate", categoria: "Videojuegos", plataforma: "Nintendo", precio: 450, stock: 5, imagen: "img/smash-ultimate.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "mario-wonder", nombre: "Super Mario Bros. Wonder", categoria: "Videojuegos", plataforma: "Nintendo", precio: 420, stock: 4, imagen: "img/mario-wonder.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "animal-crossing", nombre: "Animal Crossing: New Horizons", categoria: "Videojuegos", plataforma: "Nintendo", precio: 400, stock: 3, imagen: "img/animal-crossing.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "pokemon-escarlata", nombre: "Pokémon Escarlata", categoria: "Videojuegos", plataforma: "Nintendo", precio: 430, stock: 5, imagen: "img/pokemon-escarlata.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "mario-kart-8", nombre: "Mario Kart 8 Deluxe", categoria: "Videojuegos", plataforma: "Nintendo", precio: 420, stock: 7, imagen: "img/mario-kart-8.svg", descripcion: "Juego físico para Nintendo Switch." },
  { id: "god-of-war-ragnarok", nombre: "God of War Ragnarök", categoria: "Videojuegos", plataforma: "PlayStation", precio: 420, stock: 4, imagen: "img/god-of-war-ragnarok.svg", descripcion: "Juego físico para PlayStation 5." },
  { id: "spider-man-2", nombre: "Marvel's Spider-Man 2", categoria: "Videojuegos", plataforma: "PlayStation", precio: 450, stock: 5, imagen: "img/spider-man-2.svg", descripcion: "Juego físico para PlayStation 5." },
  { id: "astro-bot", nombre: "Astro Bot", categoria: "Videojuegos", plataforma: "PlayStation", precio: 380, stock: 6, imagen: "img/astro-bot.svg", descripcion: "Juego físico para PlayStation 5.", nuevo: true },
  { id: "gran-turismo-7", nombre: "Gran Turismo 7", categoria: "Videojuegos", plataforma: "PlayStation", precio: 400, stock: 3, imagen: "img/gran-turismo-7.svg", descripcion: "Juego físico para PlayStation 5." },
  { id: "last-of-us-2", nombre: "The Last of Us Part II", categoria: "Videojuegos", plataforma: "PlayStation", precio: 220, stock: 2, imagen: "img/last-of-us-2.svg", descripcion: "Juego físico para PlayStation 4." }
];

const AMIIBOS = [
  { id: "0000000000000002", precio: 160 },
  { id: "0100000000040002", precio: 170 },
  { id: "1919000000090002", precio: 170 },
  { id: "1f000000000a0002", precio: 160 },
  { id: "05c0000000060002", precio: 160 },
  { id: "0003000000020002", precio: 160 },
  { id: "0008000000030002", precio: 160 },
  { id: "0580000000050002", precio: 150 },
  { id: "0800010003820002", precio: 150 },
  { id: "0181000100440502", precio: 170 }
];

const CATEGORIAS = ["Consolas", "Videojuegos", "Controles", "Accesorios", "Juguetes", "Amiibos"];

const ICONOS = {
  Consolas: "bi-nintendo-switch",
  Videojuegos: "bi-disc",
  Controles: "bi-controller",
  Accesorios: "bi-headset-vr",
  Juguetes: "bi-balloon-heart",
  Amiibos: "bi-person-bounding-box"
};

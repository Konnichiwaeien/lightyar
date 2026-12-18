// The artboard is 100 × 54. x is measured from the left, y from the bottom.
// Every object has its own source, position, depth (array order) and motion.
export const photoScenes = {
  kapral: "Капрал",
  garden: "Джин и Мира",
  autumn: "Сильвия",
  friends: "На полянке",
  kitten: "Котёнок",
};
export const paperScenes = {
  flight: "Самолётик",
  hide: "Кот в конверте",
  sleep: "Тихий час",
  letter: "Почтальон",
  play: "Догонялки",
};
export const footers = { ...photoScenes, ...paperScenes };
export type Scene = keyof typeof footers;
export type Motion = "rise" | "peek" | "pawLeft" | "pawRight" | "seal" | "sprout" | "send" | "route" | "friends" | "step" | "grow" | "bend" | "cloud" | "leaves" |
  "fly" | "bounce" | "pounce" | "flutter" | "shine" | "post" | "watch" | "sleep" | "roll";
export type Piece = {
  name: string;
  src: string;
  x: number;
  y: number;
  w: number;
  motion?: Motion;
  mask?: string;
};
function layer(name: string, file: string, x: number, y: number, w: number, motion?: Motion): Piece {
  const src = file.startsWith("/") ? file : "/reports/studio/" + (file.includes(".") ? file : file + ".webp");
  return { name, src, x, y, w, motion };
}
const portrait = (name: string, file: string, x: number, y: number, w: number, motion: Motion): Piece => ({
  ...layer(name, "/reports/portraits/" + file + ".jpg", x, y, w, motion),
  mask: "/reports/portraits/" + file + ".svg",
});
const paper = (name: string, file: string, x: number, y: number, w: number, motion: Motion) =>
  layer(name, "/footer/paper/" + file + ".webp", x, y, w, motion);
// The same transparent cutout is masked differently in front of and behind the fold.
const kitten = (name: string, motion: "peek" | "pawLeft" | "pawRight") =>
  paper(name, "hide", 25, 20.25, 50, motion);
const sun = (x: number, y: number, w: number) => layer("Солнце", "sunrise", x, y, w, "rise");
const clouds = (x: number, y: number, w: number) => layer(x < 50 ? "Облако слева" : "Облако справа", "cloud.svg", x, y, w, "cloud");
const flowers = (x: number, y: number, w: number) => layer(x < 50 ? "Ромашки слева" : "Ромашки справа", "garden", x, y, w, "bend");
const meadow = (x = 2, y = 1, w = 96) => layer("Лужайка", "/footer/paper/meadow.svg", x, y, w);
const toy = (x: number, y: number, w: number, motion: Motion) =>
  layer("Мяч", "/reports/portraits/toy.svg", x, y, w, motion);
const butterfly = (x: number, y: number, w: number) => layer("Бабочка", "/footer/paper/moth.svg", x, y, w, "flutter");
const star = (x: number, y: number, w: number) => layer(x < 50 ? "Левая звезда" : x < 80 ? "Средняя звезда" : "Правая звезда", "/footer/paper/star.svg", x, y, w, "shine");

export const scenes: Record<Scene, Piece[]> = {
  kapral: [
    sun(61, 20, 31), clouds(6, 37, 22), meadow(),
    layer("Будка", "house", 6, 8, 29, "grow"),
    layer("Капрал", "/pets/cutout-kapral-hd.webp", 26, 4, 48, "watch"),
    layer("Миска", "bowl", 61, 4, 24, "step"),
    flowers(10, 3, 21), butterfly(28, 31, 7),
  ],
  garden: [
    clouds(52, 33, 24), meadow(),
    layer("Липа", "lime", 3, 10, 38, "grow"),
    layer("Калитка", "gate", 49, 10, 42, "grow"),
    layer("Мира", "/pets/cutout-mira-complete.webp", 14, 4, 41, "step"),
    layer("Джин", "/reports/pets/dzhin.webp", 48, 4, 35, "watch"),
    flowers(75, 4, 20), butterfly(38, 42, 7),
  ],
  autumn: [
    sun(16, 23, 27), meadow(),
    layer("Клён", "bush", 55, 9, 40, "grow"),
    layer("Почтовый ящик", "postbox", 10, 5, 23, "grow"),
    layer("Сильвия", "/pets/cutout-silviya-hd.webp", 26, 3, 48, "watch"),
    layer("Листья", "fallen", 62, 3, 28, "bend"),
    layer("Письмо", "sealed", 27, 4, 17, "post"),
    layer("Листопад", "maples", 78, 40, 11, "leaves"),
  ],
  friends: [
    sun(47, 22, 32), clouds(7, 41, 22),
    portrait("Рыжий пёс", "smile", 7, 7, 32, "watch"),
    portrait("Белый пёс", "sunny", 53, 6, 44, "friends"),
    portrait("Чёрно-белый пёс", "panda", 28, 5, 42, "watch"),
    layer("Трава", "/footer/paper/grass.svg", 3, 0, 94),
    flowers(4, 3, 20), flowers(76, 4, 21), toy(51, 2, 11, "roll"),
  ],
  kitten: [
    sun(67, 19, 26), clouds(6, 37, 24), meadow(9, 1, 84),
    layer("Цветы", "garden", 53, 8, 35, "grow"),
    portrait("Котёнок", "kitten", 23, -2, 36, "watch"),
    layer("Трава", "/footer/paper/grass.svg", 10, 2, 72),
    flowers(5, 4, 24), toy(33, 2, 12, "roll"), butterfly(54, 37, 8),
  ],
  flight: [
    clouds(5, 33, 25), clouds(68, 23, 22),
    layer("След", "plane-trail.svg", 29, 21, 48),
    layer("Бумажный самолёт", "origami", 70, 33, 22, "fly"),
    layer("Камни", "path", 8, 2, 70), paper("Рыжий кот", "flight", 18, 4, 41, "watch"),
    flowers(61, 1, 26),
  ],
  hide: [
    layer("Оливковая веточка", "/footer/paper/sprig.svg", 4, 5, 23, "sprout"),
    layer("След самолёта", "/footer/paper/mail-route.svg", 71, 20, 21, "route"),
    layer("Самолётик", "origami", 86, 32, 12, "send"),
    star(20, 38, 4), star(26, 34, 2.5), star(71, 44, 3.5),
    layer("Конверт", "/footer/paper/back.svg", 18, 2, 64),
    kitten("Котёнок", "peek"),
    layer("Лицевая сторона", "/footer/paper/flap.svg", 18, 2, 64),
    kitten("Левая лапа", "pawLeft"), kitten("Правая лапа", "pawRight"),
    layer("Печать", "/footer/paper/seal.svg", 43.5, 8, 13, "seal"),
  ],
  sleep: [
    layer("Небо", "/footer/paper/night.svg", 7, 3, 86),
    layer("Месяц", "/footer/paper/moon.svg", 18, 24, 24, "rise"),
    star(42, 40, 5), star(62, 34, 6), star(80, 24, 4),
    clouds(4, 10, 38), clouds(60, 10, 37),
    paper("Сонные друзья", "sleep", 21, 0, 58, "sleep"),
  ],
  letter: [
    clouds(48, 39, 20), meadow(),
    layer("Дом", "cottage", 60, 8, 35, "grow"),
    layer("Ящик", "postbox", 8, 6, 25, "grow"),
    paper("Пёс с письмом", "letter", 28, 3, 41, "step"),
    flowers(68, 3, 22), layer("Сердечко", "/footer/paper/heart.svg", 13, 43, 7, "shine"),
  ],
  play: [
    sun(4, 31, 22), clouds(49, 40, 27), meadow(),
    layer("Дерево", "lime", 75, 9, 22, "grow"),
    paper("Щенок", "play", 16, 10, 54, "pounce"),
    flowers(4, 4, 22), toy(73, 4, 14, "bounce"),
  ],
};

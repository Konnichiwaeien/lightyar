import { PuppyIcon, HighFiveIcon, PeekKittenIcon, WagIcon, CatNapIcon, SupperIcon } from "./brand";

export const helpOptions = [
  { id: "puppy", label: "Мокрый нос", name: "PuppyIcon", Icon: PuppyIcon },
  { id: "highfive", label: "Дай пять", name: "HighFiveIcon", Icon: HighFiveIcon },
  { id: "peekkitten", label: "Кто там?", name: "PeekKittenIcon", Icon: PeekKittenIcon },
  { id: "wag", label: "Виляет хвостом", name: "WagIcon", Icon: WagIcon },
  { id: "catnap", label: "Мурлыка", name: "CatNapIcon", Icon: CatNapIcon },
  { id: "supper", label: "Вкусняшка", name: "SupperIcon", Icon: SupperIcon },
] as const;

import { Model, Param } from "./ModelEditor";

export const params: Param[] = [
  { id: 1, name: "Назначение", type: "string"},
  { id: 2, name: "Длина", type: "string" },
  { id: 3, name: "Сезон", type: "string" }
];
  
export const model: Model = {
  paramsValue: [
    { paramId: 1, value: "повседневное" },
    { paramId: 2, value: "макси" },
    { paramId: 3, value: "лето" },
  ]
};
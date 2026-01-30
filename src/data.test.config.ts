import { Model, Param } from "./ModelEditor";

export const params: Param[] = [
  { id: 1, name: "Наименование", type: "string"},
  { id: 2, name: "Материал", type: "string" },
  { id: 3, name: "Ценовая категория", type: "string" }
];
  
export const model: Model = {
  paramsValue: [
    { paramId: 1, value: "nintendo switch 2" },
    { paramId: 2, value: "пластик" },
    { paramId: 3, value: "600-700$$" },
  ]
};
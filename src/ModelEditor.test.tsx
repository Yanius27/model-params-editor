import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ModelEditor, ModelEditorRef } from "./ModelEditor";
import { model, params } from "./data.test.config";

const ref = createRef<ModelEditorRef>();

describe("ModelEditor", () => {
  it("Все нужные поля из params отображаются", () => {
    render(<ModelEditor params={params} model={model} />);
    expect(screen.getAllByTestId("string-input")).toHaveLength(3);
  });

  it("paramValues из модели корректно инициализируются", () => {
    render(<ModelEditor params={params} model={model} />);
    
    const inputs = screen.getAllByTestId("string-input") as HTMLInputElement[];

    expect(inputs[0].value).toBe(model.paramsValue[0].value);
    expect(inputs[1].value).toBe(model.paramsValue[1].value);
    expect(inputs[2].value).toBe(model.paramsValue[2].value);
  });

  it("После изменений в полях формы меняется state и getModel() возвращает новое значение", () => {
    render(<ModelEditor ref={ref} params={params} model={model} />);

    const inputs = screen.getAllByTestId("string-input") as HTMLInputElement[];

    const initialValue = inputs[0].value;

    fireEvent.change(inputs[0], {
      target: { value: "Steam Deck" }
    })

    const result = ref.current!.getModel();

    expect(initialValue).not.toBe(result.paramsValue[0].value);
    expect(result).toEqual({
      paramsValue: [
        { paramId: 1, value: "Steam Deck" },
        { paramId: 2, value: "пластик" },
        { paramId: 3, value: "600-700$$" },
      ]
    });
  })
});
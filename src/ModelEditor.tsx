import { forwardRef, useImperativeHandle, useMemo, useState } from "react";

// Типы и интерфейсы

export type ParamType = 'string';

export interface Param {
  id: number;
  name: string;
  type: ParamType;
}

interface ParamValue {
  paramId: number;
  value: string;
}

export interface Model {
  paramsValue: ParamValue[];
}

interface ModelEditorProps {
  params: Param[];
  model: Model;
}

export interface ModelEditorRef {
  getModel: () => Model;
}


interface FieldProps {
  value: string;
  onChange: (value: string) => void;
} 

interface ParamFieldProps {
  param: Param;
  value: string;
  onChange: (value: string) => void;
};


// Компонент поля

const StringField: React.FC<FieldProps> = ({ value, onChange }) => (
  <input
    data-testid="string-input"
    type="text"
    value={value}
    style={{ width: "60%" }}
    onChange={(e) => onChange(e.target.value)}
  />
);

// Набор полей на случай, если надо будет добавить ещё какое-то, кроме текстового

const fieldRenderers: Record<ParamType, React.FC<FieldProps>> = {
  string: StringField
};

// Обертка для поля

const ParamField: React.FC<ParamFieldProps> = ({
  param,
  value, 
  onChange    
}) => {
  const Field = fieldRenderers[param.type];

  return (
    <label style={{ display: "flex", marginBottom: "12px" }}>
      <div style={{ flexGrow: 1, textAlign: "center" }}>{param.name}</div>
      <Field value={value} onChange={onChange} />
    </label>
  );
};

// Основной компонент

export const ModelEditor = forwardRef<ModelEditorRef, ModelEditorProps>(
  ({ params, model }, ref) => {
    const initialValues = useMemo(() => {
      const map: Record<number, string> = {};
      model.paramsValue.forEach((p: ParamValue) => {
        map[p.paramId] = p.value;
      });
      return map;
    }, [model]);

    const [values, setValues] = useState<Record<number, string>>(initialValues);

    useImperativeHandle(ref, () => ({
      getModel() {
        return {
          paramsValue: params.map((p) => ({
            paramId: p.id,
            value: values[p.id] ?? "",
          }))
        };
      }
    }));

    return (
      <div style={{ width: "100%" }}>
        <div style={{ width: "400px", marginLeft: "auto", marginRight: "auto" }}>
          {params.map((param) => (
            <ParamField
              key={param.id}
              param={param}
              value={values[param.id] ?? ""}
              onChange={(value) => 
                setValues((prev) => ({
                  ...prev,
                  [param.id]: value
                }))    
              }
            />
          ))}
        </div>
      </div>
    );
  }
);
import React, { createRef } from 'react'
import ReactDOM from 'react-dom/client'

import { Model, ModelEditor, ModelEditorRef, Param } from './ModelEditor';

import './index.css'
import { model, params } from './data.config';

const ref = createRef<ModelEditorRef>();

const handleClick = () => {
  console.log(ref.current?.getModel());
};

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ModelEditor ref={ref} params={params} model={model} />
    <button style={{ marginTop: "20px" }} onClick={handleClick}>
      Вывести параметры товара
    </button>
  </React.StrictMode>,
)

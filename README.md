# Model Editor Test Task

## Установка

```bash
npm install
```

## Запуск проекта

```bash
npm run dev
```

## Запуск тестов

```bash
npm run test
```

## Проверяемые кейсы
- Отображение полей по params
- Инициализация значений из model.paramValues
- Корректная работа getModel() после изменений


![alt text](./public/image.png)

```text
 ✓ src/ModelEditor.test.tsx (3 tests) 36ms
   ✓ ModelEditor (3)
     ✓ Все нужные поля из params отображаются 24ms
     ✓ paramValues из модели корректно инициализируются 4ms
     ✓ После изменений в полях формы меняется state и getModel() возвращает новое значение 7ms
```
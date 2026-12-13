const defaultPlan = {
  1: {
    1: [
      { name: "Жим лежа", sets: "4x6", weight: "65 кг", type: "push", done: false },
      { name: "Жим с паузой", sets: "4x6", weight: "62.5 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x3", weight: "", type: "pull", done: false },
      { name: "Махи гантелей", sets: "3x10", weight: "8 кг", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "2x10", weight: "30 кг", type: "pull", done: false },
      { name: "Пронатор", sets: "3x8", weight: "7.5 кг", type: "arms", done: false },
      { name: "Планка", sets: "", weight: "", type: "core", done: false }
    ],
    2: [
      { name: "Наклоны «Доброе утро» сидя", sets: "2x12", weight: "", type: "legs", done: false },
      { name: "Ягодичный мост", sets: "3x12", weight: "20 кг", type: "legs", done: false },
      { name: "Тяга гантели в упоре скамьи", sets: "3x8", weight: "12.5 кг", type: "pull", done: false },
      { name: "Брусья", sets: "3x4", weight: "", type: "push", done: false },
      { name: "Молотки гантелями", sets: "3x8", weight: "12.5 кг", type: "biceps", done: false },
      { name: "Подъем на бицепс на ремне", sets: "2x12", weight: "8 кг", type: "biceps", done: false },
      { name: "Вис", sets: "", weight: "", type: "core", done: false }
    ],
    3: [
      { name: "Жим лежа", sets: "5x4", weight: "70 кг", type: "push", done: false },
      { name: "Жим узким", sets: "3x12", weight: "45 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "2x4", weight: "", type: "pull", done: false },
      { name: "Разводка гантелей в стороны", sets: "", weight: "", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "3x8", weight: "35 кг", type: "pull", done: false },
      { name: "Молотки", sets: "2x6", weight: "15 кг", type: "biceps", done: false },
      { name: "Махи гантелей", sets: "3x18", weight: "5 кг", type: "delts", done: false }
    ]
  },
  2: {
    1: [
      { name: "Жим лежа", sets: "4x5", weight: "67.5 кг", type: "push", done: false },
      { name: "Жим с паузой", sets: "3x4", weight: "65 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x4", weight: "", type: "pull", done: false },
      { name: "Махи гантелей", sets: "3x11", weight: "8 кг", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "2x11", weight: "30 кг", type: "pull", done: false },
      { name: "Пронатор", sets: "3x9", weight: "7.5 кг", type: "arms", done: false },
      { name: "Планка", sets: "", weight: "", type: "core", done: false }
    ],
    2: [
      { name: "Наклоны «Доброе утро» сидя", sets: "2x12", weight: "", type: "legs", done: false },
      { name: "Ягодичный мост", sets: "3x13", weight: "20 кг", type: "legs", done: false },
      { name: "Тяга гантели в упоре скамьи", sets: "3x9", weight: "12.5 кг", type: "pull", done: false },
      { name: "Брусья", sets: "3x6", weight: "", type: "push", done: false },
      { name: "Молотки гантелями", sets: "3x9", weight: "12.5 кг", type: "biceps", done: false },
      { name: "Подъем на бицепс на ремне", sets: "2x14", weight: "8 кг", type: "biceps", done: false },
      { name: "Вис", sets: "", weight: "", type: "core", done: false }
    ],
    3: [
      { name: "Жим лежа", sets: "5x3", weight: "72.5 кг", type: "push", done: false },
      { name: "Жим узким", sets: "3x12", weight: "50 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "2x6", weight: "", type: "pull", done: false },
      { name: "Разводка гантелей в стороны", sets: "", weight: "", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "4x8", weight: "35 кг", type: "pull", done: false },
      { name: "Молотки", sets: "2x5", weight: "15 кг", type: "biceps", done: false },
      { name: "Махи гантелей", sets: "3x20", weight: "5 кг", type: "delts", done: false }
    ]
  },
  3: {
    1: [
      { name: "Жим лежа", sets: "5x4", weight: "70 кг", type: "push", done: false },
      { name: "Жим с паузой", sets: "3x3", weight: "67.5 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x6", weight: "", type: "pull", done: false },
      { name: "Махи гантелей", sets: "3x12", weight: "8 кг", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "3x12", weight: "30 кг", type: "pull", done: false },
      { name: "Пронатор", sets: "3x10", weight: "7.5 кг", type: "arms", done: false },
      { name: "Планка", sets: "", weight: "", type: "core", done: false }
    ],
    2: [
      { name: "Наклоны «Доброе утро» сидя", sets: "2x12", weight: "", type: "legs", done: false },
      { name: "Ягодичный мост", sets: "3x14", weight: "20 кг", type: "legs", done: false },
      { name: "Тяга гантели в упоре скамьи", sets: "3x10", weight: "12.5 кг", type: "pull", done: false },
      { name: "Брусья", sets: "2x10", weight: "", type: "push", done: false },
      { name: "Молотки гантелями", sets: "3x10", weight: "12.5 кг", type: "biceps", done: false },
      { name: "Подъем на бицепс на ремне", sets: "2x16", weight: "8 кг", type: "biceps", done: false },
      { name: "Вис", sets: "", weight: "", type: "core", done: false }
    ],
    3: [
      { name: "Жим лежа", sets: "6x2", weight: "75 кг", type: "push", done: false },
      { name: "Жим узким", sets: "2x12", weight: "50 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x4", weight: "", type: "pull", done: false },
      { name: "Разводка гантелей в стороны", sets: "", weight: "", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "4x8", weight: "35 кг", type: "pull", done: false },
      { name: "Молотки", sets: "2x4", weight: "15 кг", type: "biceps", done: false },
      { name: "Махи гантелей", sets: "2x12", weight: "7.5 кг", type: "delts", done: false }
    ]
  },
  4: {
    1: [
      { name: "Жим лежа", sets: "6x3", weight: "75 кг", type: "push", done: false },
      { name: "Жим с паузой", sets: "2x3", weight: "70 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x8", weight: "", type: "pull", done: false },
      { name: "Махи гантелей", sets: "3x13", weight: "8 кг", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "3x12", weight: "32.5 кг", type: "pull", done: false },
      { name: "Пронатор", sets: "3x11", weight: "7.5 кг", type: "arms", done: false },
      { name: "Планка", sets: "", weight: "", type: "core", done: false }
    ],
    2: [
      { name: "Наклоны «Доброе утро» сидя", sets: "2x12", weight: "", type: "legs", done: false },
      { name: "Ягодичный мост", sets: "3x16", weight: "20 кг", type: "legs", done: false },
      { name: "Тяга гантели в упоре скамьи", sets: "2x8", weight: "15 кг", type: "pull", done: false },
      { name: "Брусья", sets: "2x12", weight: "", type: "push", done: false },
      { name: "Молотки гантелями", sets: "2x8", weight: "15 кг", type: "biceps", done: false },
      { name: "Подъем на бицепс на ремне", sets: "2x18", weight: "8 кг", type: "biceps", done: false },
      { name: "Вис", sets: "", weight: "", type: "core", done: false }
    ],
    3: [
      { name: "Жим лежа", sets: "6x1", weight: "80 кг", type: "push", done: false },
      { name: "Жим узким", sets: "2x8", weight: "55 кг", type: "push", done: false },
      { name: "Подтягивания с резинкой", sets: "3x6", weight: "", type: "pull", done: false },
      { name: "Разводка гантелей в стороны", sets: "", weight: "", type: "delts", done: false },
      { name: "Тяга штанги в наклоне", sets: "3x8", weight: "37.5 кг", type: "pull", done: false },
      { name: "Молотки", sets: "2x6", weight: "16.25 кг", type: "biceps", done: false },
      { name: "Махи гантелей", sets: "1x10", weight: "7.5 кг", type: "delts", done: false }
    ]
  }
};

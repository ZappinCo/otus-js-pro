import { ref, reactive, watch } from "vue";

export function getCurrentDate() { return new Date().toISOString().slice(0, 10); }
export function useExpenseForm(onSubmit) {

  const money = ref("");
  const category = ref("");
  const description = ref("");
  const date = ref(getCurrentDate());

  const error = ref("");
  const hasError = ref(true);

  watch(
    [money, category, description, date],
    () => {
      error.value = ""
      if (!money.value) {
        error.value = "Укажите сумму";
        hasError.value = true;
        return;
      }
      else if (money.value < 0) {
        error.value = "Сумма не должна быть отрицательной";
        hasError.value = true;
        return;
      }
      else if (!category.value) {
        error.value = "Укажите категорию";
        hasError.value = true;
        return;
      }
      else if (!description.value) {
        error.value = "Добавьте описание";
        hasError.value = true;
        return;
      }
      else if (!date.value) {
        error.value = "Укажите дату";
        hasError.value = true;
        return;
      }
      hasError.value = false;
    },
    { deep: false, immediate: true }
  )

  function reset() {
    money.value = "";
    category.value = "";
    description.value = "";
    date.value = getCurrentDate();
  }

  function handleSubmit() {
    if (hasError.value){
      return;
    }

    onSubmit({
      money: money.value,
      category: category.value,
      description: description.value,
      date: date.value,
    });
    reset();
  };


  return reactive({ money, date, category, description, error, hasError, handleSubmit })
}
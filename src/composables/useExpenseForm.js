import { ref, reactive } from "vue";

export function getCurrentDate() { return new Date().toISOString().slice(0, 10); }
export function useExpenseForm(onSubmit) {

  const money = ref("");
  const category = ref("");
  const description = ref("");
  const date = ref(getCurrentDate());

  function reset() {
    money.value = "";
    category.value = "";
    description.value = "";
    date.value = getCurrentDate();
  }

  function handleSubmit() {
    console.log("handleSubmit", money.value, category.value, description.value)
    if (!money.value || !category.value || !description.value) return;

    onSubmit({
      money: money.value,
      category: category.value,
      description: description.value,
      date: date.value,
    });
    reset();

  };

  return reactive({ money, date, category, description, handleSubmit })
}
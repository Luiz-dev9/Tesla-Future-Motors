import { useState } from "react";

type FormValues = {
  nome: string;
  email: string;
  pagamento: string;
};

export function useForm(initialValues: FormValues) {
  const [values, setValues] = useState<FormValues>(initialValues);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setValues(initialValues);
  }

  return {
    values,
    handleChange,
    resetForm,
  };
}

export function loginDto(formValues) {
  return {
    email: formValues.email.trim().toLowerCase(),
    password: formValues.password,
  };
}

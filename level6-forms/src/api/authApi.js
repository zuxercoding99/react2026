export function loginRequest(dto) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (dto.email === "admin@test.com" && dto.password === "123456") {
        resolve({
          token: "fake-jwt-token",
          user: { email: dto.email },
        });
      } else {
        reject(new Error("Credenciales incorrectas"));
      }
    }, 1000);
  });
}

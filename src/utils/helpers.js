//* Girdi: Ali Okhan
//* Çıktı: @aliokhan

export const getUserName = (name) => {
  return "@" + name.trim().toLowerCase().replaceAll(" ", "_");
};

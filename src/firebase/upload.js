import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { storage } from "./index";
import { v4 } from "uuid";

//* parametre olarak aldığı dosyayı firebase storage'a yükledikten sonra resmin url'ini döndürür
const upload = async (file) => {
  //* dosya yoksa veya resim değilse fonksiyonu durdur
  if (!file) return null;

  //* dosya formatını kontrol et
  if (!file.type.startsWith("image")) {
    throw new Error("Medya tipi desteklenmiyor");
  }

  //* dosya boyutu 3mb üstünde ise yükleme izni verme
  if (file.size > 3000000) {
    throw new Error("Medya içeriği sınırı aşıyor");
  }

  //* resmin yükleneceği kodumun referansını al
  const imageRef = ref(storage, v4() + file.name);

  //* resmi storage'a yükle
  await uploadBytes(imageRef, file);

  //* kaydedilen fotoğrafın url'ini al
  const url = await getDownloadURL(imageRef);

  return url;
};

export default upload;

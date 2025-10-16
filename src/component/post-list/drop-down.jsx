import { FaEdit, FaTrash } from "react-icons/fa";
import { auth, db } from "../../firebase";
import { deleteDoc, doc } from "firebase/firestore";
import { toast } from "react-toastify";
import { useRef, useState } from "react";
import EditModal from "../modal/edit-modal";

const DropDown = ({ tweet }) => {
  const [isOpen, setIsOpen] = useState(false);

  const checkboxRef = useRef();

  //* tweet'i gönderen kişi ile şuan oturumu açık olan kullanıcı aynı mı?
  const isOwn = tweet.user.id === auth.currentUser.uid;

  //* Sil butonuna tıklandığında
  const handleDelete = () => {
    //* kullanıcının onayını al
    if (!confirm("Silmek istediginizden emin misiniz?")) return;

    //* silinecek dökümanın referansını al
    const docRef = doc(db, "tweets", tweet.id);

    //* dökümanı kaldır
    deleteDoc(docRef)
      .then(() => toast.success("Tweetiniz silindi."))
      .catch(() => toast.error("Bir sorun oluştu."));

    //* dropdown'ı kapat
    checkboxRef.current.checked = false;
  };

  return (
    isOwn && (
      <>
        <label className="popup">
          <input type="checkbox" ref={checkboxRef} />
          <div className="burger" tabindex="0">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <nav className="popup-window">
            <legend>Eylemler</legend>
            <ul>
              <li>
                <button type="button" onClick={() => setIsOpen(true)}>
                  <FaEdit />
                  <span>Düzenle</span>
                </button>
              </li>
              <hr />
              <li>
                <button type="button" onClick={handleDelete}>
                  <FaTrash className="text-red-500" />
                  <span>Sil</span>
                </button>
              </li>
            </ul>
          </nav>
        </label>

        <EditModal
          isOpen={isOpen}
          tweet={tweet}
          close={() => {
            setIsOpen(false);
            checkboxRef.current.checked = false;
          }}
        />
      </>
    )
  );
};

export default DropDown;

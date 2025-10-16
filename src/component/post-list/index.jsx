import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import Loader from "../loader";
import Post from "./post";

const PostList = () => {
  const [tweets, setTweets] = useState(null);

  useEffect(() => {
    //* kolleksiyonun referansını al
    const collectionRef = collection(db, "tweets");

    //* sorgu alanı
    const q = query(collectionRef, orderBy("createdAt", "desc"));

    //* kolleksiyona abone ol
    const unsub = onSnapshot(q, (snapshot) => {
      //* belgelerin geçici olarak tutulduğu dizi
      const temp = [];

      //* belgelerin verilerine erişip geçici diziye aktar
      snapshot.docs.forEach((doc) => {
        temp.push({ id: doc.id, ...doc.data() });
      });

      //* belgeler dizisini state'e aktar
      setTweets(temp);
    });

    //* component ekrandan ayrılınca aboneliği sonlandır.
    return () => unsub();
  }, []);

  return !tweets ? (
    <Loader designs={"my-40"} />
  ) : (
    tweets.map((tweet, key) => <Post key={key} tweet={tweet} />)
  );
};

export default PostList;

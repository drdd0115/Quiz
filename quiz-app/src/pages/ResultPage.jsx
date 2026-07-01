import { Link, useLocation, useNavigate } from "react-router-dom"
import { ROUTES } from "../const";
import Result from "../Components/Result/Result";
import Loading from "../Components/Loading/Loading";
import { useEffect,  useState } from "react";

export default function ResultPage() {
  const [active, setActive] = useState(false);
  const location = useLocation();
  const maxQuizLen = location.state?.maxQuizLen
  const correctNumLen = location.state?.correctNumLen
  const navigation = useNavigate();

  useEffect(() => {
    if (!maxQuizLen || !correctNumLen) navigation(ROUTES.HOME);
    setTimeout(() => setActive(true), 2000);
  }, [correctNumLen, maxQuizLen, navigation]);

  return (
      <>
        <Loading active={active} />
        <h1>Result</h1>
        <Result maxQuizLen={maxQuizLen} correctNumLen={correctNumLen} />
        <br />
        <Link to={ROUTES.QUIZ}>もう一度チャレンジ</Link>
        <br />
        <Link to={ROUTES.HOME}>ホームに戻る</Link>
      </>
  )
}

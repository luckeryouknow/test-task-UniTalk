import './App.css'
import {useOperators} from "./api/hooks/useOperators.ts";
import {useOperatorAddons} from "./api/hooks";
import WorkersTable from "./components/WorkersTable/WorkersTable.tsx";
import {useEffect} from "react";
import {useDispatch} from "react-redux";
import {setAddons} from "./store/slices/operatorsAddonsSlice.ts";
import {setOperators} from "./store/slices/operatorsSlice.ts";

function App() {
  const { data: operators } = useOperators()
  const { data: operatorsAddons } = useOperatorAddons()
  const dispatch = useDispatch()

  useEffect(() => {
    if (operatorsAddons) {
      dispatch(setAddons(operatorsAddons))
    }

    if (operators) {
      dispatch(setOperators(operators))
    }

  }, [dispatch, operators, operatorsAddons])

  return (
    <>
      <h1>Оператори</h1>
      <WorkersTable />
    </>
  )
}

export default App

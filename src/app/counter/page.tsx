
import { CounterProvider } from "../../contex/CounterContex"
import CounterDisplay from "../../components/CounterDisplay";
import CounterButtons from "../../components/CounterButtons";

export default function CounterPage() {
    return(
        <CounterProvider>
            <div>
                <CounterDisplay/>
                <CounterButtons/>
            </div>
        </CounterProvider>
    )
}
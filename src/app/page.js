"use client";
import { useWidgets } from "../context/WidgetsContext";
import { widgetRegistry } from "../lib/widgetRegistry";

export default function Home() {
  const {widgets, setWidgets} = useWidgets();

  const newWidget ={ 
    type: "nav-chart",
    config: {portfolioId: "C"},
    id: crypto.randomUUID()
  }
  


  return(
    <div>
        <h1>Widgets</h1>
        <ul>
            {widgets.map((test, index) => {
              const Component = widgetRegistry[test.type]
              return (
                <li key={test.id}>
                  <Component config={test.config} />
                </li>
              )
            })}
        </ul> 
        <button onClick={() => setWidgets([...widgets, newWidget])}>Add widget</button>
    </div>
  )
}

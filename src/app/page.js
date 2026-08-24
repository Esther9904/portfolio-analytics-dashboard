"use client";
import { useState } from "react";
import { useWidgets } from "../context/WidgetsContext";
import { widgetRegistry } from "../lib/widgetRegistry";
import WidgetCard from "../components/WidgetCard";

export default function Home() {
  const {widgets, setWidgets} = useWidgets();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("nav-chart");
  const [selectedPortfolio, setSelectedPortfolio] = useState("A");

  function removeWidget(idToRemove) {
    setWidgets(widgets.filter((widget) => widget.id !== idToRemove));
  }
  


  return(
    <div>
        <h1>Widgets</h1>
        <div className="flex flex-wrap gap-4">
            {widgets.map((test) => {
              const Component = widgetRegistry[test.type]
              return (
                <div key={test.id}>
                  <WidgetCard>
                    <Component config={test.config} />
                    <button onClick={() => removeWidget(test.id)}>Remove</button>
                  </WidgetCard>
                </div>
              )
            })}
        </div> 
        <button onClick={() => setModalOpen(true)}>Add widget</button>
        {modalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <div className="bg-white p-6 rounded shadow-lg">

              <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                <option value="nav-chart">NAV Chart</option>
                <option value="var-gauge">VaR Gauge</option>
              </select>

              <select value={selectedPortfolio} onChange={(e) => setSelectedPortfolio(e.target.value)}>
                <option value="A">Portfolio A</option>
                <option value="B">Portfolio B</option>
              </select>
              <button onClick={() => {
                const widgetOptions = {
                  type: selectedType,
                  config: {portfolioId: selectedPortfolio},
                  id: crypto.randomUUID()
                }
                setWidgets([...widgets, widgetOptions])
                setModalOpen(false)
              }}>Add</button>
            </div>
          </div>
        )}
    </div>
  )
}

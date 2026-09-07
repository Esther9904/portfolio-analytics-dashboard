"use client";
import { useState, useEffect } from "react";
import FocusTrap from "focus-trap-react";
import { useWidgets } from "../context/WidgetsContext";
import { useTheme } from "../context/ThemeContext";
import { widgetRegistry } from "../lib/widgetRegistry";
import WidgetCard from "../components/WidgetCard";
import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy, arrayMove } from "@dnd-kit/sortable";
import SortableWidget from "../components/SortableWidget";

export default function Home() {
  const {widgets, setWidgets} = useWidgets();
  const {theme, setTheme} = useTheme();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("nav-chart");
  const [selectedPortfolio, setSelectedPortfolio] = useState("A");

  function removeWidget(idToRemove) {
    setWidgets(widgets.filter((widget) => widget.id !== idToRemove));
  }

  function handleDragEnd(event) {
    const { active, over } = event;

    if (!over) return;
    const fromIndex = widgets.findIndex((widget) => widget.id === active.id);
    const toIndex = widgets.findIndex((widget) => widget.id === over.id)

    const reorder = arrayMove(widgets, fromIndex, toIndex)
    setWidgets(reorder)
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if(e.key === "Escape") {
        setModalOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [modalOpen]);
  
  

  return(
    <div className="min-h-screen bg-gray-50">
        <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Widgets</h1>
          <button className={theme.primaryButton} onClick={() => setModalOpen(true)}>Add widget</button>
        </header>
        <div className="px-6">
          {widgets.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              <p className="text-lg font-medium mb-2">No widgets Yet</p>
              <p className="mb-4">Add your first widget to get started.</p>
              <button className={theme.primaryButton} onClick={() => setModalOpen(true)}>Add widget</button>
            </div>
          ) : (
            <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
              <SortableContext items={widgets.map((w) => w.id)} strategy={rectSortingStrategy}>
                <div className="flex flex-wrap gap-4">
                  {widgets.map((widget) => (
                    <SortableWidget key={widget.id} widget={widget} onRemove={removeWidget} />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          )}
        </div>
         
        
        {modalOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
            <FocusTrap>
              <div className="bg-white p-6 rounded shadow-lg">
                <h2 className={theme.heading}>Add New Widget</h2>

                <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">Select Type</label>
                <select id="type" className="border border-gray-300 rounded px-3 py-2 w-full mb-3" value={selectedType} onChange={(e) => setSelectedType(e.target.value)}>
                  <option value="nav-chart">NAV Chart</option>
                  <option value="var-gauge">VaR Gauge</option>
                  <option value="drawdown-chart">Drawdown Chart</option>
                  <option value="correlation-matrix">Correlation Matrix</option>
                  <option value="brinson-attribution">Brinson Attribution</option>
                </select>

                {selectedType !== "correlation-matrix" && selectedType !== "brinson-attribution" && (
                  <div>
                    <label htmlFor="portfolio" className="block text-sm font-medium text-gray-700 mb-1">Select Portfolio</label>
                    <select id="portfolio" className="border border-gray-300 rounded px-3 py-2 w-full mb-3" value={selectedPortfolio} onChange={(e) => setSelectedPortfolio(e.target.value)}>
                      <option value="A">Portfolio A</option>
                      <option value="B">Portfolio B</option>
                    </select>
                  </div>
                )}
                <button className={theme.primaryButton} onClick={() => {
                  const widgetOptions = {
                    type: selectedType,
                    config: {portfolioId: selectedPortfolio},
                    id: crypto.randomUUID()
                  }
                  setWidgets([...widgets, widgetOptions])
                  setModalOpen(false)
                }}>Add</button>
              </div>
            </FocusTrap>
          </div>
        )}
    </div>
  )
}

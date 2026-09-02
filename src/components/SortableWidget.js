"use client";
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities";
import WidgetCard from "./WidgetCard";
import { widgetRegistry } from "../lib/widgetRegistry";

export default function SortableWidget({ widget, onRemove }) {
    const {attributes, listeners, setNodeRef, transform, transition} = useSortable({ id: widget.id});

    const style = {
        transform: CSS.Transform.toString(transform),
        transition
    }

    const Component = widgetRegistry[widget.type];
    return(
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <WidgetCard>
                <Component config={widget.config} />
                <button
                 className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 mt-2"
                 onPointerDown={(e) => e.stopPropagation()}
                 onClick={() => onRemove(widget.id)} 
                >
                    Remove
                </button>
            </WidgetCard>
        </div>
    );
}
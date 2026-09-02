import SortableWidget from "./SortableWidget";
import { ThemeProvider } from "../context/ThemeContext";
import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";

export default {
    component: SortableWidget,
    decorators: [
        (Story) => (
            <ThemeProvider>
                <DndContext>
                    <SortableContext items={["1"]}>
                        <Story />
                    </SortableContext>
                </DndContext>
            </ThemeProvider>
        ),
    ]
};

export const Default = {
    args: {
        widget: { id: "1", type: "nav-chart", config: {portfolioId: "A"}},
        onRemove: () => {}
    }
}